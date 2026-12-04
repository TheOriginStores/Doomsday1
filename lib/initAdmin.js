// The original admin page script. Returns a cleanup function.
export default function initAdmin() {
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, type, handler) => target.addEventListener(type, handler, { signal });

  const KEY = 'origin_orders';
  const STEPS = ['Order Placed', 'Verified', 'Payment Received', 'Dispatched', 'Delivered'];
  const list = document.getElementById('list');
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };

  function render() {
    const orders = read();
    list.innerHTML = orders.length ? orders.map(o => `
      <div class="ord" data-id="${o.id}">
        <div class="top"><span>${o.id}</span><span class="badge">${o.status}</span></div>
        <div class="meta">${new Date(o.date).toLocaleString('en-IN')}<br>${o.name} · ${o.phone} · ${o.email}</div>
        <div class="items">${o.items.map(i => `${i.title} · Size ${i.size} × ${i.qty}`).join('<br>')}</div>
        <div style="font-weight:700">Total ₹ ${o.total.toLocaleString('en-IN')}</div>
        <div class="row">
          <select>${STEPS.map(s => `<option ${s === o.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
          <button>Update</button><span class="ok"></span>
        </div>
      </div>`).join('') : '<div class="empty">No orders yet.</div>';
  }

  listen(list, 'click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const card = btn.closest('.ord');
    const status = card.querySelector('select').value;
    const orders = read();
    const o = orders.find(x => x.id === card.dataset.id);
    if (!o) return;
    o.status = status;
    localStorage.setItem(KEY, JSON.stringify(orders));
    // Email / SMS to the customer (o.email, o.phone) would be triggered here once a backend is connected.
    render();
    const again = list.querySelector(`.ord[data-id="${o.id}"] .ok`);
    if (again) again.textContent = 'Updated ✓';
  });

  listen(window, 'storage', e => { if (e.key === KEY) render(); });
  render();

  return () => controller.abort();
}
