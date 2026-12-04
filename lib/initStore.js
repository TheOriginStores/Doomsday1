// The original page script. Called once the markup is mounted; returns a cleanup function.
export default function initStore() {
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, type, handler, options) => {
    if (!target) {
      console.warn(`Missing element for a "${type}" event`, new Error().stack);
      return;
    }
    target.addEventListener(type, handler, { ...options, signal });
  };
  const IMGS = { front: '/images/front.jpg', back: '/images/back.jpg', close: '/images/close.jpg', sdet: '/images/sleeve-detail.jpg', side: '/images/side.jpg', cs: '/images/coming-soon.jpg' };
  document.querySelectorAll('img[data-img]').forEach(i => { i.src = IMGS[i.dataset.img]; });

  // ---- DROPS: Drop 1 is live. Drops 2-5 stay locked (Coming Soon photo, not clickable). ----
  const PRODUCTS = {
  'f4-first-steps': {
    id: 'f4-first-steps',
    title: 'Fantastic 4: First Steps',
    category: 'Oversized T-Shirts',
    originalPrice: 1299,
    price: 799,
    img: IMGS.front,
    slide: 0
  },
};

  const state = {
    slide: 0,
    totalSlides: 5,
    wishlist: new Set(),
    cart: [],
    selectedSizes: {
      'f4-first-steps': 'M',
    },
    drawerMode: 'cart',
  };

  // Toast notification
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg, type) {
    toastEl.textContent = msg;
    toastEl.className = 'toast show' + (type ? ' ' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // Scroll progress bar
  const scrollBar = document.getElementById('scrollProgress');
  listen(window, 'scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(8, (window.scrollY / docH) * 100)) : 12;
    scrollBar.style.width = pct + '%';
  }, { passive: true });

  // Filter pills & Live Search
  const filterPills = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('.product-card');
  const searchInput = document.getElementById('searchInput');
  let activeFilter = 'all';

  // Ignore case, spaces and punctuation, so "tshirt", "t shirt" and "T-Shirt" all match
  const normalize = text => text.toLowerCase().replace(/[^a-z0-9\s]/g, '');

  function applyFilters() {
    const words = normalize(searchInput.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    productCards.forEach(card => {
      const faction = card.dataset.faction;
      const tEl = card.querySelector('.card-title'), sEl = card.querySelector('.card-sub');
      const text = normalize(`${tEl ? tEl.textContent : ''} ${sEl ? sEl.textContent : ''}`);
      const matchFaction = activeFilter === 'all' || faction === activeFilter;
      const matchQuery = !words.length || words.every(w => text.includes(w));
      const show = matchFaction && matchQuery;
      card.classList.toggle('hidden-card', !show);
      if (show) matches++;
    });
    document.getElementById('searchEmpty').hidden = !words.length || matches > 0;
  }

  // Bring the results into view, just below the sticky header
  function showResults() {
    if (!searchInput.value.trim()) return;
    const header = document.querySelector('.site-header');
    const top = document.getElementById('models-grid').getBoundingClientRect().top + window.scrollY - header.offsetHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  filterPills.forEach(btn => {
    listen(btn, 'click', () => {
      filterPills.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  listen(searchInput, 'input', () => { applyFilters(); showResults(); });
  listen(searchInput, 'keydown', e => { if (e.key === 'Enter') showResults(); });
  listen(document.querySelector('.search-icon'), 'click', showResults);


  listen(document.getElementById('accountBtn'), 'click', () => openDrawer('orders'));

  // Stacked deck (swipe / drag / arrows / dots)
  const track = document.getElementById('carouselTrack');
  const viewport = document.getElementById('carouselViewport');
  const dots = document.querySelectorAll('.dot-btn');
  const slideCounter = document.getElementById('slideCounter');
  const slides = Array.from(track.children);
  let busy = false;

  function layout() {
    const n = slides.length;
    slides.forEach((s, i) => {
      const d = (i - state.slide + n) % n;
      s.dataset.d = d <= 2 ? String(d) : 'far';
    });
    slides.forEach(s => { s.style.minHeight = ''; });
    const maxH = Math.max(...slides.map(s => s.offsetHeight));
    slides.forEach(s => { s.style.minHeight = maxH + 'px'; });
    track.style.height = maxH + 'px';
    dots.forEach((d, idx) => d.classList.toggle('active', idx === state.slide));
    slideCounter.textContent = `0${state.slide + 1} / 0${state.totalSlides}`;
  }
  function updateCarousel() { layout(); }

  function goToSlide(idx, dir) {
    const n = slides.length;
    idx = (idx + n) % n;
    if (busy || idx === state.slide) return;
    busy = true;
    if (dir === undefined) dir = idx > state.slide ? 1 : -1;
    if (dir > 0) {
      const leaving = slides[state.slide];
      leaving.classList.add('out');
      state.slide = idx; layout();
      setTimeout(() => {
        leaving.classList.add('nt'); leaving.classList.remove('out');
        void leaving.offsetWidth; leaving.classList.remove('nt'); busy = false;
      }, 560);
    } else {
      const inc = slides[idx];
      inc.classList.add('nt', 'out'); void inc.offsetWidth; inc.classList.remove('nt');
      state.slide = idx; layout();
      inc.classList.remove('out');
      setTimeout(() => { busy = false; }, 560);
    }
  }

  listen(document.getElementById('prevSlideBtn'), 'click', () => goToSlide(state.slide - 1, -1));
  listen(document.getElementById('nextSlideBtn'), 'click', () => goToSlide(state.slide + 1, 1));
  dots.forEach(d => listen(d, 'click', () => goToSlide(Number(d.dataset.dot))));
  listen(window, 'resize', layout);
  listen(window, 'load', layout);

  // Drag / touch swipe on the front card
  let dragStartX = 0, isDragging = false, dragDelta = 0;
  listen(viewport, 'pointerdown', e => {
    if (busy || e.target.closest('button')) return;
    isDragging = true; dragStartX = e.clientX; dragDelta = 0;
    slides[state.slide].classList.add('nt');
    viewport.setPointerCapture(e.pointerId);
  });
  listen(viewport, 'pointermove', e => {
    if (!isDragging) return;
    dragDelta = e.clientX - dragStartX;
    slides[state.slide].style.transform = `translate3d(${dragDelta}px,0,0) rotateY(${dragDelta / -12}deg)`;
  });
  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    const cur = slides[state.slide];
    cur.classList.remove('nt');
    cur.style.transform = '';
    if (dragDelta < -70) goToSlide(state.slide + 1, 1);
    else if (dragDelta > 70) goToSlide(state.slide - 1, -1);
  }
  listen(viewport, 'pointerup', endDrag);
  listen(viewport, 'pointercancel', endDrag);

  // Jump to spotlight from model cards
  document.querySelectorAll('[data-jump-slide]').forEach(btn => {
    listen(btn, 'click', () => {
      const idx = Number(btn.dataset.jumpSlide);
      goToSlide(idx);
      document.getElementById('spotlight-carousel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Size selector inside spotlight
  document.querySelectorAll('.size-row').forEach(row => {
    const pid = row.dataset.sizeGroup;
    row.querySelectorAll('.size-btn:not(:disabled)').forEach(btn => {
      listen(btn, 'click', () => {
        row.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.selectedSizes[pid] = btn.textContent.trim();
      });
    });
  });

  // Wishlist toggling
  function syncWishlistUI() {
    const wishBadge = document.getElementById('wishBadge');
    wishBadge.textContent = state.wishlist.size;
    wishBadge.classList.toggle('hidden', state.wishlist.size === 0);
    document.getElementById('openWishlistBtn').style.color = state.wishlist.size ? '#9df28c' : '';

    document.querySelectorAll('[data-wish]').forEach(btn => {
      const id = btn.dataset.wish;
      const active = state.wishlist.has(id);
      btn.classList.toggle('wished', active);
      const span = btn.querySelector('span');
      if (span) span.textContent = active ? 'Wishlisted' : 'Add to wishlist';
    });
  }

  document.querySelectorAll('[data-wish]').forEach(btn => {
    listen(btn, 'click', () => {
      const id = btn.dataset.wish;
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast('Product Removed from your Wishlist', 'toast-wish');
      } else {
        state.wishlist.add(id);
        showToast('Product Added to your Wishlist', 'toast-wish');
      }
      syncWishlistUI();
      if (drawerPanel.classList.contains('open') && state.drawerMode === 'wishlist') renderDrawer();
    });
  });

  // Cart management
  function addToCart(id, size = state.selectedSizes[id] || 'M') {
    const existing = state.cart.find(item => item.id === id && item.size === size);
    if (existing) existing.qty += 1;
    else state.cart.push({ id, size, qty: 1 });
    syncCartUI();
    showToast(`Added ${PRODUCTS[id].title} (Size ${size}) to bag`);
  }

  function syncCartUI() {
    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById('cartBadge');
    badge.textContent = totalQty;
    badge.classList.toggle('hidden', totalQty === 0);
  }

  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    listen(btn, 'click', () => addToCart(btn.dataset.quickAdd));
  });
  document.querySelectorAll('[data-add-spotlight]').forEach(btn => {
    listen(btn, 'click', () => addToCart(btn.dataset.addSpotlight));
  });

  // Lookbook Hotspots
  document.querySelectorAll('[data-hotspot]').forEach(btn => {
    listen(btn, 'click', e => {
      e.stopPropagation();
      const targetId = btn.dataset.hotspot;
      document.querySelectorAll('.hotspot-popover').forEach(p => {
        p.classList.toggle('open', p.id === targetId && !p.classList.contains('open'));
      });
    });
  });
  document.querySelectorAll('[data-close-pop]').forEach(btn => {
    listen(btn, 'click', e => {
      e.stopPropagation();
      btn.closest('.hotspot-popover').classList.remove('open');
    });
  });
  listen(document, 'click', e => {
    if (!e.target.closest('.hotspot-popover') && !e.target.closest('[data-hotspot]')) {
      document.querySelectorAll('.hotspot-popover').forEach(p => p.classList.remove('open'));
    }
  });

  // Drawer (Cart & Wishlist)
  const drawerPanel = document.getElementById('drawerPanel');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerBody = document.getElementById('drawerBody');
  const drawerFoot = document.getElementById('drawerFoot');
  const drawerTotal = document.getElementById('drawerTotal');

  function openDrawer(mode) {
    state.drawerMode = mode;
    renderDrawer();
    drawerPanel.classList.add('open');
    drawerBackdrop.classList.add('open');
  }

  function closeDrawer() {
    drawerPanel.classList.remove('open');
    drawerBackdrop.classList.remove('open');
  }

  const ORDER_STEPS = ['Order Placed', 'Verified', 'Payment Received', 'Dispatched', 'Delivered'];
  function getOrders() { try { return JSON.parse(localStorage.getItem('origin_orders') || '[]'); } catch (e) { return []; } }
  function saveOrder(o) { try { const a = getOrders(); a.unshift(o); localStorage.setItem('origin_orders', JSON.stringify(a)); } catch (e) {} }

  function renderDrawer() {
    if (state.drawerMode === 'orders') {
      drawerTitle.textContent = 'My Orders';
      drawerFoot.style.display = 'none';
      const orders = getOrders();
      drawerBody.innerHTML = orders.length ? orders.map(o => {
        const at = Math.max(0, ORDER_STEPS.indexOf(o.status));
        return `<div class="ord">
          <div class="ord-top"><span>${o.id}</span><span class="ord-badge">${o.status}</span></div>
          <div style="color:#9cb0a1;font-size:11px">${new Date(o.date).toLocaleString('en-IN')}</div>
          <div class="ord-items">${o.items.map(i => `${i.title} · Size ${i.size} × ${i.qty}`).join('<br>')}</div>
          <div style="font-weight:700">Total ₹ ${o.total.toLocaleString('en-IN')}</div>
          <div class="ord-steps">${ORDER_STEPS.map((s, k) => `<div class="ord-step ${k <= at ? 'done' : ''}"><i></i>${s}</div>`).join('')}</div>
        </div>`;
      }).join('') : '<p style="color:#9cb0a1; font-size:14px; padding:24px 0;">No orders yet. Orders you place on WhatsApp will appear here with their status.</p>';
      return;
    }
    if (state.drawerMode === 'cart') {
      drawerTitle.textContent = 'Your Bag';
      drawerFoot.style.display = 'block';
      if (state.cart.length === 0) {
        drawerBody.innerHTML = '<p style="color:#9cb0a1; font-size:14px; padding:24px 0;">Your bag is empty. Add a Doomsday drop tee to preview checkout.</p>';
        drawerTotal.textContent = '₹ 0';
        return;
      }
      let total = 0;
      drawerBody.innerHTML = state.cart.map((item, idx) => {
        const p = PRODUCTS[item.id];
        total += p.price * item.qty;
        return `
          <div class="drawer-item">
            <img src="${p.img}" alt="${p.title}" />
            <div class="drawer-item-info">
              <div class="drawer-item-title">${p.title}</div>
              <div class="drawer-item-sub">Size <select class="bag-size" onchange="changeSize(${idx}, this.value)">${['S','M','L','XL','XXL','XXXL'].map(s => `<option ${s === item.size ? 'selected' : ''}>${s}</option>`).join('')}</select> · ₹ ${p.price}</div>
              <div class="qty-ctrl">
                <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
                <span style="font-size:13px;font-weight:700;">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
              </div>
            </div>
            <button style="color:#9cb0a1;font-size:12px;" onclick="removeCartItem(${idx})">Remove</button>
          </div>`;
      }).join('');
      drawerTotal.textContent = `₹ ${total.toLocaleString('en-IN')}`;
    } else {
      drawerTitle.textContent = 'Saved Wishlist';
      drawerFoot.style.display = 'none';
      if (state.wishlist.size === 0) {
        drawerBody.innerHTML = '<p style="color:#9cb0a1; font-size:14px; padding:24px 0;">No items saved yet. Tap the heart icon on any t-shirt model.</p>';
        return;
      }
      drawerBody.innerHTML = [...state.wishlist].map(id => {
        const p = PRODUCTS[id];
        return `
          <div class="drawer-item">
            <img src="${p.img}" alt="${p.title}" />
            <div class="drawer-item-info">
              <div class="drawer-item-title">${p.title}</div>
<div class="pdp-price">
  <span class="pdp-original-price">₹ ${p.originalPrice}</span>
  <span class="pdp-sale-price">₹ ${p.price}</span>
</div>
              <button class="mini-action-btn primary" onclick="addToCart('${id}')">Move to Bag</button>
            </div>
          </div>`;
      }).join('');
    }
  }

  window.changeSize = (idx, size) => {
    const item = state.cart[idx];
    const other = state.cart.find((c, i) => i !== idx && c.id === item.id && c.size === size);
    if (other) { other.qty += item.qty; state.cart.splice(idx, 1); } else { item.size = size; }
    syncCartUI();
    renderDrawer();
  };
  window.updateQty = (idx, delta) => {
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    syncCartUI();
    renderDrawer();
  };
  window.removeCartItem = idx => {
    state.cart.splice(idx, 1);
    syncCartUI();
    renderDrawer();
  };

  listen(document.getElementById('openCartBtn'), 'click', () => openDrawer('cart'));
  listen(document.getElementById('openWishlistBtn'), 'click', () => openDrawer('wishlist'));
  listen(document.getElementById('closeDrawerBtn'), 'click', closeDrawer);
  listen(drawerBackdrop, 'click', closeDrawer);
  // Product page (opens when a product card is clicked)
  const pdp = document.getElementById('pdp');
  const pdpFade = document.getElementById('pdpFade');
  function closePDP() {
    if (!pdp.classList.contains('open')) return;
    pdpFade.style.transition = 'opacity .25s ease'; pdpFade.style.opacity = '1';
    setTimeout(() => {
      pdp.classList.remove('open'); document.body.style.overflow = '';
      pdpFade.style.transition = 'opacity .4s ease'; pdpFade.style.opacity = '0';
    }, 260);
  }
  // Optional: real multi-angle photos per product, e.g. GALLERY['doom-god-emperor'] = ['front.jpg','back.jpg','side.jpg','detail.jpg'];
  const GALLERY = { 'f4-first-steps': [IMGS.front, IMGS.back, IMGS.close, IMGS.sdet, IMGS.side] };
  function pdpTiles(id, p, art) {
    if (GALLERY[id] && GALLERY[id].length) return GALLERY[id].map(src => `<div class="pdp-tile"><img src="${src}" alt="${p.title}"></div>`).join('');
    const z = (s, o) => `<div class="pdp-tile z" style="--s:${s};--o:${o}"><img src="${p.img}" alt="${p.title}"></div>`;
    return `<div class="pdp-tile"><img src="${p.img}" alt="${p.title}"></div>` + z(2.1, '50% 40%') + z(1.6, '50% 18%') + z(1.9, '50% 88%') + `<div class="pdp-tile wide">${art}</div>`;
  }
  function openPDP(id) {
  const p = PRODUCTS[id];
  const slide = document.querySelector(`.spotlight-slide[data-product-id="${id}"]`);
  const artEl = slide ? slide.querySelector('.origin-artwork') : null;
  const art = artEl ? artEl.innerHTML : '';
  const story = slide && slide.querySelector('.origin-copy') ? slide.querySelector('.origin-copy').textContent : '';
  const sizes = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
    const cur = state.selectedSizes[id] || 'M';
    const all = Object.keys(PRODUCTS), others = all.filter(k => k !== id);
    document.getElementById('pdpBody').innerHTML = `
      <div class="pdp-crumb"><a id="pdpHome">Home</a> / ${p.category} / ${p.title}</div>
      <div class="pdp-grid">
        <div class="pdp-imgs">${pdpTiles(id, p, art)}</div>
        <div class="pdp-info">
          <h1>${p.title}</h1>
          <div class="pdp-cat">${p.category}</div>
<div class="pdp-price">
  <span class="pdp-original-price">₹ ${p.originalPrice}</span>
  <span class="pdp-sale-price">₹ ${p.price}</span>
</div>
<div class="pdp-tax">Price incl. of all taxes</div>
          <div class="pdp-h">Shop by Variant/Look</div>
          <div class="pdp-vars">${all.map(k => `<button class="pdp-var ${k === id ? 'on' : ''}" data-o="${k}" aria-label="${PRODUCTS[k].title}"><img src="${PRODUCTS[k].img}" alt=""></button>`).join('')}</div>
          <div class="pdp-h">Please select a size.</div>
          <div class="pdp-sizes" id="pdpSizes">${sizes.map(s => `<button class="${s === cur ? 'sel' : ''}" ${s === 'XXS' ? 'disabled' : ''}>${s}</button>`).join('')}</div>
          <div class="pdp-qty">Quantity <select id="pdpQty">${[1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}">${String(n).padStart(2, '0')}</option>`).join('')}</select></div>
          <div class="pdp-btns">
            <button class="pdp-add" id="pdpAdd">ADD TO CART</button>
            <button class="pdp-wish" id="pdpWish">WISHLIST ♡</button>
          </div>
          <button class="pdp-checkout" id="pdpCheckout">CHECKOUT →</button>
          <details class="pdp-acc" open><summary>Product Details</summary><div>Oversized Fit<br>100% Cotton
Premium Fabric
Machine Wash

Country of Origin: India (and proud)</div></details>
          <details class="pdp-acc"><summary>Product Description</summary><div>${story}</div></details>
        </div>
      </div>
      ${others.length ? `<div class="pdp-others"><h2>Others Also Bought</h2><div class="pdp-og">${others.map(k => `<div class="pdp-oc" data-o="${k}"><img src="${PRODUCTS[k].img}" alt=""><div class="n">${PRODUCTS[k].title}</div><span>${PRODUCTS[k].category}</span><b>₹ ${PRODUCTS[k].price}</b></div>`).join('')}</div></div>` : ''}`;
    pdp.querySelectorAll('#pdpSizes button').forEach(b => listen(b, 'click', () => {
      if (b.disabled) return;
      pdp.querySelectorAll('#pdpSizes button').forEach(x => x.classList.toggle('sel', x === b));
      state.selectedSizes[id] = b.textContent.trim();
    }));
    const qtyVal = () => Number(document.getElementById('pdpQty').value);
    listen(document.getElementById('pdpAdd'), 'click', () => {
      for (let k = 0; k < qtyVal(); k++) addToCart(id, state.selectedSizes[id] || 'M');
    });
    listen(document.getElementById('pdpCheckout'), 'click', () => {
      openCheckout([{ id, size: state.selectedSizes[id] || 'M', qty: qtyVal() }], false);
    });
    const wishBtn = document.getElementById('pdpWish');
    const paintWish = () => { const on = state.wishlist.has(id); wishBtn.classList.toggle('on', on); wishBtn.textContent = on ? 'WISHLISTED ♥' : 'WISHLIST ♡'; };
    listen(wishBtn, 'click', () => {
      if (state.wishlist.has(id)) { state.wishlist.delete(id); showToast('Product Removed from your Wishlist', 'toast-wish'); }
      else { state.wishlist.add(id); showToast('Product Added to your Wishlist', 'toast-wish'); }
      syncWishlistUI(); paintWish();
    });
    pdp.querySelectorAll('[data-o]').forEach(c => listen(c, 'click', () => openPDP(c.dataset.o)));
    listen(document.getElementById('pdpHome'), 'click', closePDP);
    paintWish();
    pdp.scrollTop = 0;
    const wasOpen = pdp.classList.contains('open');
    if (!wasOpen) { pdpFade.style.transition = 'none'; pdpFade.style.opacity = '1'; }
    pdp.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (!wasOpen) { void pdpFade.offsetWidth; pdpFade.style.transition = 'opacity .55s ease'; pdpFade.style.opacity = '0'; }
  }
  listen(document.getElementById('pdpClose'), 'click', closePDP);
  listen(document.getElementById('pdpWishBtn'), 'click', () => openDrawer('wishlist'));
  listen(document.getElementById('pdpBagBtn'), 'click', () => openDrawer('cart'));
  listen(document, 'keydown', e => { if (e.key === 'Escape' && pdp.classList.contains('open')) closePDP(); });
    document.querySelectorAll('.product-card:not(.locked)').forEach(c => listen(c, 'click', e => {
    if (e.target.closest('.card-wish-btn, .mini-action-btn')) return;
    if (!c.dataset.id || !PRODUCTS[c.dataset.id]) return;
    openPDP(c.dataset.id);
  }));
   
  // Live status updates from the admin page (same browser/site)
  listen(window, 'storage', e => {
    if (e.key === 'origin_orders' && drawerPanel.classList.contains('open') && state.drawerMode === 'orders') renderDrawer();
  });

  // WhatsApp checkout flow
  const WHATSAPP_NUMBER = "918550851330";
  const coModal = document.getElementById('coModal');
  const coForm = document.getElementById('coForm');
  const money = n => '₹' + n.toLocaleString('en-IN');
  let coItems = [], coFromCart = true;
  const itemsTotal = items => items.reduce((s, i) => s + PRODUCTS[i.id].price * i.qty, 0);

  function openCheckout(items, fromCart) {
    coItems = items; coFromCart = fromCart;
    document.getElementById('coOrder').innerHTML =
      coItems.map(i => `<div class="co-item"><img src="${PRODUCTS[i.id].img}" alt=""><div><b>${PRODUCTS[i.id].title}</b><span>Size ${i.size} · Qty ${i.qty}</span></div><em>${money(PRODUCTS[i.id].price * i.qty)}</em></div>`).join('') +
      `<div class="co-total"><span>Total</span><span>${money(itemsTotal(coItems))}</span></div>`;
    document.getElementById('coBox').classList.remove('done');
    coModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeCheckout() {
    coModal.classList.remove('active');
    document.body.style.overflow = pdp.classList.contains('open') ? 'hidden' : '';
  }
  listen(document.getElementById('coClose'), 'click', closeCheckout);
  listen(document.getElementById('coContinue'), 'click', closeCheckout);
  listen(document.getElementById('coViewOrders'), 'click', () => { closeCheckout(); closePDP(); openDrawer('orders'); });
  listen(coModal, 'click', e => { if (e.target === coModal) closeCheckout(); });

  listen(document.getElementById('checkoutBtn'), 'click', () => {
    if (state.cart.length === 0) return showToast('Add an item to your bag first!');
    closeDrawer();
    openCheckout(state.cart.map(i => ({ ...i })), true);
  });

  listen(coForm, 'submit', e => {
    e.preventDefault();
    const name = document.getElementById('coName').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const email = document.getElementById('coEmail').value.trim();
    const pincode = document.getElementById('coPin').value.trim();
    const address = document.getElementById('coAddr').value.trim();
    if (!/^\d{6}$/.test(pincode)) { alert('Please enter a valid 6-digit pincode.'); return; }
    const orderId = 'DD-' + Math.floor(1000 + Math.random() * 9000);
    const total = itemsTotal(coItems);
    const items = coItems.map(i => `${PRODUCTS[i.id].title}\nSize: ${i.size}\nQuantity: ${i.qty}\nPrice: ${money(PRODUCTS[i.id].price)} × ${i.qty}`).join('\n\n');
    const message =
`🔥 *DOOMSDAY DROP — NEW ORDER*
Order ID: ${orderId}

PRODUCT
${items}

CUSTOMER
Name: ${name}
WhatsApp: ${phone}
Email: ${email}

DELIVERY ADDRESS
${address}
Pincode: ${pincode}

*TOTAL: ${money(total)}*

Please confirm my order and share the payment instructions.

— The Origin`;
    saveOrder({ id: orderId, date: Date.now(), status: ORDER_STEPS[0], total, name, phone, email,
      items: coItems.map(i => ({ title: PRODUCTS[i.id].title, size: i.size, qty: i.qty })) });
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank');
    if (coFromCart) { state.cart = []; syncCartUI(); }
    document.getElementById('coOid').textContent = orderId;
    document.getElementById('coBox').classList.add('done');
  });

  // Inline onclick="..." attributes in the drawer need this on window
  window.addToCart = addToCart;

  // Re-measure the card deck once images and fonts have loaded
  track.querySelectorAll('img').forEach(i => listen(i, 'load', layout));
  document.fonts.ready.then(() => { if (!signal.aborted) layout(); });

  updateCarousel(false);


  return () => {
    controller.abort();
    clearTimeout(toastTimer);
    document.body.style.overflow = '';
    delete window.addToCart;
    delete window.changeSize;
    delete window.updateQty;
    delete window.removeCartItem;
  };
}
