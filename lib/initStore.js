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
  const trackEvent = (name, params) => { try { window.dataLayer = window.dataLayer || []; (function () { window.dataLayer.push(arguments); })('event', name, params); } catch (e) {} };
  const IMGS = { front: '/images/front.jpg', back: '/images/back.jpg', close: '/images/close.jpg', sdet: '/images/sleeve-detail.jpg', side: '/images/side.jpg', cs: '/images/coming-soon.jpg',
    // Drop 2: X-Men oversized tee
    xtFront: '/images/xmen-tee-front.jpg', xtBack: '/images/xmen-tee-back.jpg', xtChest: '/images/xmen-tee-chest.jpg', xtSide: '/images/xmen-tee-side.jpg', xtShoulder: '/images/xmen-tee-shoulder.jpg',
    // Drop 2: X-Men quarter-zip jacket
    xjFront: '/images/xmen-jacket-front.png', xjBack: '/images/xmen-jacket-back.png', xjChest: '/images/xmen-jacket-chest.png', xjSide: '/images/xmen-jacket-side.jpg', xjShoulder: '/images/xmen-jacket-shoulder.png',
    // Drop 3: Spider-Man hoodie
    shFront: '/images/spidey-hoodie-front.jpg', shSide: '/images/spidey-hoodie-side.jpg', shBack: '/images/spidey-hoodie-back.jpg', shChest: '/images/spidey-hoodie-chest.jpg', shShoulder: '/images/spidey-hoodie-shoulder.jpg',
    // Drop 4: Loki oversized tee
    ltFront: '/images/loki-tee-front.jpg', ltSide: '/images/loki-tee-side.jpg', ltBack: '/images/loki-tee-back.jpg', ltChest: '/images/loki-tee-chest.jpg', ltShoulder: '/images/loki-tee-shoulder.jpg',
    // Drop 5: Doctor Doom oversized tee
    dtFront: '/images/doom-tee-front.jpg', dtSide: '/images/doom-tee-side.jpg', dtBack: '/images/doom-tee-back.jpg', dtChest: '/images/doom-tee-chest.jpg', dtShoulder: '/images/doom-tee-shoulder.png' };
  document.querySelectorAll('img[data-img]').forEach(i => { i.src = IMGS[i.dataset.img]; });

  // If an X-Men / Spider-Man / Loki photo is saved as .jpg / .png / .jpeg / .webp (different from what's written here), try the other extensions automatically
  const IMG_EXTS = ['jpg', 'png', 'jpeg', 'webp'];
  listen(document, 'error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    const src = img.getAttribute('src') || '';
    const m = src.match(/^(\/images\/(?:xmen|spidey|loki|doom)-[^.?#]+)\.(\w+)$/);
    if (!m) return;
    const tried = (img.dataset.tried || '').split(',').filter(Boolean);
    tried.push(m[2].toLowerCase());
    const next = IMG_EXTS.find(x => !tried.includes(x));
    if (!next) return;
    img.dataset.tried = tried.join(',');
    img.src = m[1] + '.' + next;
  }, { capture: true });

  // ---- DROPS: Drops 1 to 5 are live. ----
  const PRODUCTS = {
    'f4-first-steps': {
      id: 'f4-first-steps',
      title: 'Fantastic 4: First Steps',
      category: 'Oversized T-Shirts',
      originalPrice: 1299,
      price: 799,
      img: IMGS.front,
      slide: 0,
      colorName: 'Royal Blue',
      colorHex: '#2f4fcf'
    },
    'xmen-tee': {
      id: 'xmen-tee',
      title: 'X-Men: Cyclops Oversized Tee',
      category: 'Oversized T-Shirts',
      originalPrice: 1299,
      price: 799,
      img: IMGS.xtFront,
      slide: 1,
      colorName: 'Navy Blue',
      colorHex: '#1f2f6b'
    },
    'xmen-jacket': {
      id: 'xmen-jacket',
      title: 'X-Men: Cyclops Quarter-Zip Jacket',
      category: 'Quarter-Zip Jackets',
      originalPrice: 1499,
      price: 1099,
      img: IMGS.xjFront,
      slide: 2,
      colorName: 'Dark Navy Blue',
      colorHex: '#0c1430',
      details: 'Quarter-Zip Fit<br>Premium Fleece<br>Ribbed Collar &amp; Cuffs<br>Machine Wash<br><br>Country of Origin: India (and proud)'
    },
    // Drop 3 (PLACEHOLDER name / price / details: confirm before launch)
    'spidey-hoodie': {
      id: 'spidey-hoodie',
      title: 'Spider-Man: Torn Suit Hoodie',
      category: 'Hoodies',
      originalPrice: 1799,
      price: 1099,
      img: IMGS.shFront,
      slide: 3,
      colorName: 'Black',
      colorHex: '#111111',
      details: 'Regular Fit<br>Premium Fleece<br>Kangaroo Pocket &amp; Ribbed Cuffs<br>Machine Wash<br><br>Country of Origin: India (and proud)'
    },
    // Drop 4 (PLACEHOLDER price / colour name: confirm before launch)
    'loki-tee': {
      id: 'loki-tee',
      title: 'Loki: God of Mischief Oversized Tee',
      category: 'Oversized T-Shirts',
      originalPrice: 1299,
      price: 799,
      img: IMGS.ltFront,
      slide: 4,
      colorName: 'Forest Green',
      colorHex: '#1f5a2a'
    },
    // Drop 5 (PLACEHOLDER price: confirm before launch)
    'doom-tee': {
      id: 'doom-tee',
      title: 'Doctor Doom Oversized Tee',
      category: 'Oversized T-Shirts',
      originalPrice: 1299,
      price: 799,
      img: IMGS.dtFront,
      slide: 5,
      colorName: 'Black',
      colorHex: '#111111'
    },
  };

  const state = {
    slide: 0,
    totalSlides: 6,
    wishlist: new Set(),
    cart: [],
    selectedSizes: {
      'f4-first-steps': 'M',
      'xmen-tee': 'M',
      'xmen-jacket': 'M',
      'spidey-hoodie': 'M',
      'loki-tee': 'M',
      'doom-tee': 'M',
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
    slideCounter.textContent = `0${state.slide + 1} / 0${slides.length}`;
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

    // Product-page top bar badge
    const pdpWishBadge = document.getElementById('pdpWishBadge');
    if (pdpWishBadge) {
      pdpWishBadge.textContent = state.wishlist.size;
      pdpWishBadge.classList.toggle('hidden', state.wishlist.size === 0);
    }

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
    trackEvent('add_to_cart', { item_id: id, item_name: PRODUCTS[id].title, value: PRODUCTS[id].price, currency: 'INR' });
    showToast(`Added ${PRODUCTS[id].title} (Size ${size}) to bag`);
  }

  function syncCartUI() {
    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById('cartBadge');
    badge.textContent = totalQty;
    badge.classList.toggle('hidden', totalQty === 0);

    // Product-page top bar badge
    const pdpCartBadge = document.getElementById('pdpCartBadge');
    if (pdpCartBadge) {
      pdpCartBadge.textContent = totalQty;
      pdpCartBadge.classList.toggle('hidden', totalQty === 0);
    }
  }

  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    listen(btn, 'click', () => addToCart(btn.dataset.quickAdd));
  });
  document.querySelectorAll('[data-add-spotlight]').forEach(btn => {
    listen(btn, 'click', () => addToCart(btn.dataset.addSpotlight));
  });

  // Lookbook Hotspots
  // Put the popup right next to the + that was clicked
  let activeHotspot = null;
  function placePopover(btn) {
    const pop = document.getElementById(btn.dataset.hotspot);
    if (!pop || !pop.classList.contains('open')) { activeHotspot = null; return; }
    activeHotspot = btn;
    const r = btn.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight, m = 12;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(m, Math.min(left, window.innerWidth - w - m));
    let top = r.bottom + 10;
    if (top + h > window.innerHeight - m) top = Math.max(m, r.top - h - 10);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }
  listen(window, 'scroll', () => { if (activeHotspot) placePopover(activeHotspot); }, { passive: true });
  listen(window, 'resize', () => { if (activeHotspot) placePopover(activeHotspot); });
  document.querySelectorAll('[data-hotspot]').forEach(btn => {
    listen(btn, 'click', e => {
      e.stopPropagation();
      const targetId = btn.dataset.hotspot;
      document.querySelectorAll('.hotspot-popover').forEach(p => {
        p.classList.toggle('open', p.id === targetId && !p.classList.contains('open'));
      });
      placePopover(btn);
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
  const GALLERY = {
    'f4-first-steps': [IMGS.front, IMGS.back, IMGS.close, IMGS.sdet, IMGS.side],
    'xmen-tee': [IMGS.xtFront, IMGS.xtSide, IMGS.xtBack, IMGS.xtChest, IMGS.xtShoulder],
    'xmen-jacket': [IMGS.xjFront, IMGS.xjSide, IMGS.xjBack, IMGS.xjChest, IMGS.xjShoulder],
    'spidey-hoodie': [IMGS.shFront, IMGS.shSide, IMGS.shBack, IMGS.shChest, IMGS.shShoulder],
    'loki-tee': [IMGS.ltFront, IMGS.ltSide, IMGS.ltBack, IMGS.ltChest, IMGS.ltShoulder],
    'doom-tee': [IMGS.dtFront, IMGS.dtSide, IMGS.dtBack, IMGS.dtChest, IMGS.dtShoulder]
  };
  function pdpTiles(id, p, art) {
    // onerror removes a tile whose photo is missing, so one absent file can't leave a broken box
    if (GALLERY[id] && GALLERY[id].length) return GALLERY[id].map(src => `<div class="pdp-tile"><img src="${src}" alt="${p.title}" onerror="var t=this.closest('.pdp-tile');if(t)t.remove()"></div>`).join('');
    const z = (s, o) => `<div class="pdp-tile z" style="--s:${s};--o:${o}"><img src="${p.img}" alt="${p.title}"></div>`;
    return `<div class="pdp-tile"><img src="${p.img}" alt="${p.title}"></div>` + z(2.1, '50% 40%') + z(1.6, '50% 18%') + z(1.9, '50% 88%') + (art ? `<div class="pdp-tile wide">${art}</div>` : '');
  }
  function openPDP(id) {
    const p = PRODUCTS[id];
    trackEvent('view_item', { item_id: id, item_name: p.title, value: p.price, currency: 'INR' });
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
          <div class="pdp-colour"><span>Colour:</span><span class="pdp-dot" style="--sw:${p.colorHex}"></span><b>${p.colorName}</b></div>
          <div class="pdp-h">Please select a size.</div>
          <div class="pdp-sizes" id="pdpSizes">${sizes.map(s => `<button class="${s === cur ? 'sel' : ''}" ${s === 'XXS' ? 'disabled' : ''}>${s}</button>`).join('')}</div>
          <div class="pdp-qty">Quantity <select id="pdpQty">${[1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}">${String(n).padStart(2, '0')}</option>`).join('')}</select></div>
          <div class="pdp-btns">
            <button class="pdp-add" id="pdpAdd">ADD TO CART</button>
            <button class="pdp-wish" id="pdpWish">WISHLIST ♡</button>
          </div>
          <button class="pdp-checkout" id="pdpCheckout">CHECKOUT →</button>
          <details class="pdp-acc" open><summary>Product Details</summary><div>${p.details || 'Oversized Fit<br>100% Cotton<br>Premium Fabric<br>Machine Wash<br><br>Country of Origin: India (and proud)'}</div></details>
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
    pdp.querySelectorAll('[data-o]').forEach(c => listen(c, 'click', () => {
      try { openPDP(c.dataset.o); } catch (err) { console.error('openPDP failed for', c.dataset.o, err); }
    }));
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

  // ---- Image lightbox: click a product photo to view it full screen, zoom & pan ----
  const lbStyle = document.createElement('style');
  lbStyle.textContent = `
    .lb{position:fixed;inset:0;z-index:2147483000;background:rgba(5,8,6,.95);display:none;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .2s ease;user-select:none;-webkit-user-select:none}
    .lb.open{display:flex}.lb.show{opacity:1}
    .lb-stage{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:default}
    .lb-stage.zoomed{cursor:grab}.lb-stage.panning{cursor:grabbing}
    .lb-img{max-width:92vw;max-height:84vh;object-fit:contain;transform-origin:center center;will-change:transform;pointer-events:auto;-webkit-user-drag:none}
    .lb-x,.lb-nav,.lb-bar button{background:rgba(255,255,255,.12);color:#fff;border:0;cursor:pointer;backdrop-filter:blur(6px)}
    .lb-x:hover,.lb-nav:hover,.lb-bar button:hover{background:rgba(255,255,255,.25)}
    .lb-x{position:absolute;top:14px;right:14px;z-index:3;width:44px;height:44px;border-radius:50%;font-size:20px}
    .lb-nav{position:absolute;top:50%;z-index:3;width:46px;height:46px;margin-top:-23px;border-radius:50%;font-size:28px;line-height:1}
    .lb-prev{left:14px}.lb-next{right:14px}
    .lb-bar{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);z-index:3;display:flex;align-items:center;gap:8px;color:#fff;font-size:13px}
    .lb-bar button{height:38px;min-width:38px;padding:0 12px;border-radius:19px;font-size:16px}
    .lb-pct{min-width:48px;text-align:center}
    .lb-count{position:absolute;top:24px;left:50%;transform:translateX(-50%);z-index:3;color:#cfe0d3;font-size:13px;letter-spacing:.1em}
    .lb.single .lb-nav,.lb.single .lb-count{display:none}
    @media(max-width:640px){.lb-nav{display:none}.lb-img{max-width:100vw;max-height:80vh}}`;
  document.head.appendChild(lbStyle);

  // Footer, popup, badges, spotlight card, buttons and hover-swap styles
  const footStyle = document.createElement('style');
  footStyle.textContent = `@media(max-width:768px){
    footer, .site-footer{text-align:center!important}
    footer :is(div,p,span,a,img), .site-footer :is(div,p,span,a,img){text-align:center!important}
    footer, footer > div, footer > div > div, .site-footer, .site-footer > div, .site-footer > div > div{flex-direction:column!important;align-items:center!important;justify-content:center!important;grid-template-columns:1fr!important;justify-items:center!important}
    footer img, .site-footer img{margin-left:auto!important;margin-right:auto!important}
    .footer-inner,.footer-brand,.footer-meta{flex-direction:column!important;align-items:center!important;text-align:center!important;margin-left:0!important;margin-right:0!important;width:100%}
  }
  /* Lookbook quick-shop popup: show it as a centred card instead of being squeezed inside the narrow panel */
  .hotspot-popover{position:fixed!important;right:auto!important;bottom:auto!important;transform:none!important;margin:0!important;width:min(340px,calc(100vw - 32px))!important;max-width:none!important;box-sizing:border-box!important;padding:16px!important;background:#0b120d!important;border:1px solid rgba(157,242,140,.35)!important;border-radius:16px!important;box-shadow:0 20px 60px rgba(0,0,0,.7)!important;z-index:2147482000!important}
  .hotspot-popover .pop-head{display:flex!important;align-items:center;gap:12px;margin-bottom:14px}
  .hotspot-popover .pop-head > div{min-width:0;flex:1}
  .hotspot-popover .pop-thumb{width:64px!important;height:80px!important;flex:none;object-fit:cover;border-radius:8px}
  .hotspot-popover .pop-title{white-space:normal!important;word-break:normal;overflow-wrap:break-word}
  .hotspot-popover .pop-actions{display:flex!important;gap:10px}
  .hotspot-popover .pop-actions button{flex:1}

  /* ===== Product page top-bar badges ===== */
  #pdpWishBtn,#pdpBagBtn{position:relative}
  .pdp-badge{position:absolute;top:-6px;right:-8px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#e11d2e;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;line-height:1;pointer-events:none}
  .pdp-badge.hidden{display:none}

  /* ===== Product page colour (selected product only) ===== */
  .pdp-colour{display:flex;align-items:center;gap:8px;margin:14px 0 4px;font-size:14px;color:#555}
  .pdp-colour b{color:#111;font-weight:600}
  .pdp-dot{width:18px;height:18px;border-radius:50%;background:var(--sw);border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.3);flex:none}

  /* ===== Spotlight card: soft dark template, Doomsday green accent ===== */
  .spotlight-slide{--ac:#9df28c;--ac-rgb:157,242,140}

  .spotlight-slide:not(.locked){padding:28px!important;border-radius:26px!important;border:1px solid rgba(255,255,255,.09)!important;background:radial-gradient(90% 70% at 100% 0%,rgba(var(--ac-rgb),.13),transparent 60%),linear-gradient(165deg,#151b1e,#0b1012)!important;box-shadow:0 24px 60px rgba(0,0,0,.45);overflow:hidden!important}

  .spotlight-slide .spotlight-header{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:16px;margin-bottom:24px!important}
  .spotlight-slide .spotlight-title{font-size:clamp(22px,2.8vw,32px)!important;line-height:1.1!important;font-weight:650!important;letter-spacing:-.01em;margin:0 0 12px!important;color:#f3f6f4!important}
  .spotlight-slide .spotlight-price{display:flex!important;align-items:center;gap:10px}
  .spotlight-slide .selling-price{order:1;color:var(--ac)!important;background:rgba(var(--ac-rgb),.12);border:1px solid rgba(var(--ac-rgb),.35);font-weight:700;font-size:15px;padding:3px 12px;border-radius:999px}
  .spotlight-slide .original-price{order:2;color:#7b8a83!important;text-decoration:line-through;font-size:13px}

  .spotlight-body{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,.95fr)!important;gap:30px!important;align-items:stretch!important}
  .spotlight-body > *{min-width:0!important}

  .spotlight-photo{order:2;position:relative!important;width:100%!important;height:auto!important;aspect-ratio:4/5!important;overflow:hidden!important;border-radius:20px!important;background:#e9ecea;box-shadow:0 18px 40px rgba(0,0,0,.5)}
  .spotlight-photo > img:not(.hover-alt){position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover!important;object-position:center top!important;display:block;transition:transform .7s ease}
  .spotlight-photo:hover > img:not(.hover-alt){transform:scale(1.04)}
  .spotlight-photo .fabric-tag{position:absolute!important;left:14px!important;bottom:14px!important;z-index:3}

  .spotlight-details{order:1;display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:22px}
  .origin-label{display:flex!important;align-items:center;gap:10px;color:var(--ac)!important;font-size:11px!important;font-weight:700!important;letter-spacing:.16em;text-transform:uppercase;margin-bottom:14px!important}
  .origin-label::before{content:"";width:22px;height:2px;border-radius:2px;background:var(--ac)}
  .origin-artwork{width:100%!important;aspect-ratio:2.2/1!important;overflow:hidden!important;border-radius:14px!important;border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 28px rgba(0,0,0,.4)}
  .origin-artwork > img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;display:block;transition:transform .7s ease}
  .origin-artwork:hover > img{transform:scale(1.05)}
  .origin-copy{margin:18px 0 0!important;font-size:13.5px!important;line-height:1.75!important;color:#b6c3bc!important}

  /* ===== Sizes and buttons (Doomsday green) ===== */
  .size-row{display:flex!important;flex-wrap:wrap;gap:8px!important;margin-bottom:16px!important}
  .size-btn{min-width:48px;height:42px;padding:0 14px;background:rgba(157,242,140,.05)!important;color:#d9efd8!important;border:1px solid rgba(157,242,140,.28)!important;border-radius:12px!important;font-weight:600;transition:all .2s ease}
  .size-btn:hover{border-color:#9df28c!important;background:rgba(157,242,140,.12)!important}
  .size-btn.selected{background:#9df28c!important;color:#06130a!important;border-color:#9df28c!important;box-shadow:0 0 0 3px rgba(157,242,140,.18)}

  .cta-stack{display:flex!important;flex-direction:row!important;gap:12px!important;align-items:stretch!important}
  .cta-stack .btn-add-cart{flex:1.6 1 0!important;width:auto!important;min-height:50px!important;height:50px!important;background:linear-gradient(135deg,#a8f59a,#4fcf6a)!important;color:#06130a!important;border:0!important;border-radius:14px!important;font-size:14px!important;font-weight:800!important;letter-spacing:.06em;text-transform:uppercase;transition:transform .2s ease,box-shadow .2s ease}
  .cta-stack .btn-add-cart:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(157,242,140,.35)}
  .cta-stack .btn-add-wish{flex:1 1 0!important;width:auto!important;min-height:50px!important;height:50px!important;display:flex!important;align-items:center;justify-content:center;gap:8px;background:transparent!important;color:#9df28c!important;border:1.5px solid rgba(157,242,140,.5)!important;border-radius:14px!important;font-weight:700;transition:all .2s ease}
  .cta-stack .btn-add-wish:hover{background:rgba(157,242,140,.1)!important}
  .cta-stack .btn-add-wish.wished{background:rgba(157,242,140,.16)!important;border-color:#9df28c!important}

  /* ===== Hover photo swap (product grid + spotlight) ===== */
  .card-media{position:relative}
  .hover-alt{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;opacity:0;transform:scale(1.05);transition:opacity .5s ease,transform .8s ease;pointer-events:none;z-index:1}
  .product-card:hover .hover-alt,.spotlight-photo:hover .hover-alt{opacity:1;transform:scale(1)}
  .card-media .fabric-tag,.card-media .card-wish-btn,.card-media .card-hover-actions,.card-media .fit-tag{z-index:3}
  .product-card:not(.locked){transition:transform .35s ease,box-shadow .35s ease}
  .product-card:not(.locked):hover{transform:translateY(-6px);box-shadow:0 22px 44px rgba(0,0,0,.5)}

  @media(max-width:768px){
    .spotlight-body{grid-template-columns:1fr!important}
    .spotlight-photo{order:0}
    .spotlight-details{order:1}
    .cta-stack{flex-direction:column!important}
  }`;
  document.head.appendChild(footStyle);

  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = `<button class="lb-x" aria-label="Close">✕</button>
    <div class="lb-count"></div>
    <button class="lb-nav lb-prev" aria-label="Previous">‹</button>
    <div class="lb-stage"><img class="lb-img" alt="" draggable="false"></div>
    <button class="lb-nav lb-next" aria-label="Next">›</button>
    <div class="lb-bar"><button data-z="out" aria-label="Zoom out">−</button><span class="lb-pct">100%</span><button data-z="in" aria-label="Zoom in">+</button><button data-z="reset">Reset</button></div>`;
  document.body.appendChild(lb);

  const lbStage = lb.querySelector('.lb-stage');
  const lbImg = lb.querySelector('.lb-img');
  const lbPct = lb.querySelector('.lb-pct');
  const lbCount = lb.querySelector('.lb-count');
  const LB_MIN = 1, LB_MAX = 6;
  let lbSrcs = [], lbIdx = 0, lbScale = 1, lbX = 0, lbY = 0;
  const lbPtrs = new Map();
  let lbPinch = 0, lbStartX = 0, lbMoved = false, lbSwipeX = 0;

  function lbApply() {
    if (lbScale <= 1) { lbX = 0; lbY = 0; }
    else {
      const r = lbImg.getBoundingClientRect();
      const baseW = r.width / lbScale, baseH = r.height / lbScale;
      const maxX = Math.max(0, (baseW * lbScale - window.innerWidth) / 2 + 80);
      const maxY = Math.max(0, (baseH * lbScale - window.innerHeight) / 2 + 80);
      lbX = Math.max(-maxX, Math.min(maxX, lbX));
      lbY = Math.max(-maxY, Math.min(maxY, lbY));
    }
    lbImg.style.transform = `translate(${lbX}px,${lbY}px) scale(${lbScale})`;
    lbStage.classList.toggle('zoomed', lbScale > 1);
    lbPct.textContent = Math.round(lbScale * 100) + '%';
  }
  // Zoom keeping the point (cx, cy) steady under the cursor / fingers
  function lbZoomTo(next, cx, cy) {
    next = Math.max(LB_MIN, Math.min(LB_MAX, next));
    const rect = lbStage.getBoundingClientRect();
    const px = (cx === undefined ? rect.left + rect.width / 2 : cx) - (rect.left + rect.width / 2);
    const py = (cy === undefined ? rect.top + rect.height / 2 : cy) - (rect.top + rect.height / 2);
    const k = next / lbScale;
    lbX = px - (px - lbX) * k;
    lbY = py - (py - lbY) * k;
    lbScale = next;
    lbApply();
  }
  function lbShow(i) {
    const n = lbSrcs.length;
    lbIdx = (i + n) % n;
    lbImg.src = lbSrcs[lbIdx];
    lbCount.textContent = `${lbIdx + 1} / ${n}`;
    lbScale = 1; lbX = 0; lbY = 0; lbApply();
  }
  function lbOpen(srcs, i) {
    lbSrcs = srcs;
    lb.classList.toggle('single', srcs.length < 2);
    lb.classList.add('open');
    lbShow(i);
    requestAnimationFrame(() => lb.classList.add('show'));
    document.body.style.overflow = 'hidden';
  }
  function lbClose() {
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('show', 'open');
    lbPtrs.clear();
    document.body.style.overflow = pdp.classList.contains('open') ? 'hidden' : '';
  }

  // Open from the product page photos
  listen(pdp, 'click', e => {
    const tile = e.target.closest('.pdp-imgs .pdp-tile');
    if (!tile || !tile.querySelector('img')) return;
    const tiles = [...pdp.querySelectorAll('.pdp-imgs .pdp-tile')].filter(t => t.querySelector('img'));
    lbOpen(tiles.map(t => t.querySelector('img').currentSrc || t.querySelector('img').src), Math.max(0, tiles.indexOf(tile)));
  });

  listen(lb.querySelector('.lb-x'), 'click', lbClose);
  listen(lb.querySelector('.lb-prev'), 'click', () => lbShow(lbIdx - 1));
  listen(lb.querySelector('.lb-next'), 'click', () => lbShow(lbIdx + 1));
  lb.querySelectorAll('[data-z]').forEach(b => listen(b, 'click', () => {
    const z = b.dataset.z;
    if (z === 'in') lbZoomTo(lbScale * 1.5);
    else if (z === 'out') lbZoomTo(lbScale / 1.5);
    else { lbScale = 1; lbApply(); }
  }));
  // Click empty space around the photo to close
  listen(lbStage, 'click', e => { if (e.target === lbStage && !lbMoved) lbClose(); });
  // Mouse wheel / trackpad pinch zoom
  listen(lbStage, 'wheel', e => {
    e.preventDefault();
    lbZoomTo(lbScale * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX, e.clientY);
  }, { passive: false });
  // Double-click / double-tap: toggle zoom
  listen(lbImg, 'dblclick', e => { lbZoomTo(lbScale > 1 ? 1 : 2.5, e.clientX, e.clientY); });
  // Drag to pan, pinch to zoom, swipe to change photo
  listen(lbStage, 'pointerdown', e => {
    lbPtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lbStage.setPointerCapture(e.pointerId);
    lbMoved = false; lbSwipeX = 0;
    if (lbPtrs.size === 2) { const [a, b] = [...lbPtrs.values()]; lbPinch = Math.hypot(a.x - b.x, a.y - b.y); }
    lbStage.classList.toggle('panning', lbScale > 1);
  });
  listen(lbStage, 'pointermove', e => {
    const p = lbPtrs.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 2) lbMoved = true;
    if (lbPtrs.size === 2) {
      const [a, b] = [...lbPtrs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (lbPinch) lbZoomTo(lbScale * (d / lbPinch), (a.x + b.x) / 2, (a.y + b.y) / 2);
      lbPinch = d;
    } else if (lbScale > 1) {
      lbX += dx; lbY += dy; lbApply();
    } else {
      lbSwipeX += dx;
    }
  });
  function lbPointerEnd(e) {
    if (!lbPtrs.has(e.pointerId)) return;
    lbPtrs.delete(e.pointerId);
    lbPinch = 0;
    lbStage.classList.remove('panning');
    if (lbPtrs.size === 0 && lbScale <= 1 && lbSrcs.length > 1) {
      if (lbSwipeX < -60) lbShow(lbIdx + 1);
      else if (lbSwipeX > 60) lbShow(lbIdx - 1);
    }
    lbSwipeX = 0;
    if (lbScale < 1.02) { lbScale = 1; lbApply(); }
    setTimeout(() => { lbMoved = false; }, 0);
  }
  listen(lbStage, 'pointerup', lbPointerEnd);
  listen(lbStage, 'pointercancel', lbPointerEnd);
  listen(window, 'resize', () => { if (lb.classList.contains('open')) lbApply(); });

  listen(document, 'keydown', e => {
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') lbClose();
      else if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
      else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
      else if (e.key === '+' || e.key === '=') lbZoomTo(lbScale * 1.5);
      else if (e.key === '-') lbZoomTo(lbScale / 1.5);
      else if (e.key === '0') { lbScale = 1; lbApply(); }
      return;
    }
    if (e.key === 'Escape' && pdp.classList.contains('open')) closePDP();
  });

  // Open the product page when a product card is clicked (errors are logged so a failure is never silent)
  document.querySelectorAll('.product-card:not(.locked)').forEach(c => listen(c, 'click', e => {
    if (e.target.closest('.card-wish-btn, .mini-action-btn')) return;
    const id = c.dataset.id;
    if (!id || !PRODUCTS[id]) { console.error('No product found for card', id); return; }
    try { openPDP(id); } catch (err) { console.error('openPDP failed for', id, err); }
  }));

  // ---- Hover photo swap: a second photo fades in when you hover a product ----
  const HOVER_ALT = {
    'f4-first-steps': IMGS.close,
    'xmen-tee': IMGS.xtChest,
    'xmen-jacket': IMGS.xjSide,
    'spidey-hoodie': IMGS.shChest,
    'loki-tee': IMGS.ltChest,
    'doom-tee': IMGS.dtChest
  };
  function addHoverSwap(box, id) {
    if (!box || !HOVER_ALT[id] || box.querySelector('.hover-alt')) return;
    const alt = document.createElement('img');
    alt.className = 'hover-alt';
    alt.src = HOVER_ALT[id];
    alt.alt = '';
    alt.draggable = false;
    alt.onerror = () => alt.remove();
    box.appendChild(alt);
  }
  document.querySelectorAll('.product-card[data-id] .card-media').forEach(m => addHoverSwap(m, m.closest('.product-card').dataset.id));
  document.querySelectorAll('.spotlight-slide[data-product-id] .spotlight-photo').forEach(m => addHoverSwap(m, m.closest('.spotlight-slide').dataset.productId));

/*__LB__*/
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
    trackEvent('begin_checkout', { value: itemsTotal(items), currency: 'INR' });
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
    trackEvent('whatsapp_order', { transaction_id: orderId, value: total, currency: 'INR' });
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
    lb.remove();
    lbStyle.remove();
    footStyle.remove();
    document.body.style.overflow = '';
    delete window.addToCart;
    delete window.changeSize;
    delete window.updateQty;
    delete window.removeCartItem;
  };
}