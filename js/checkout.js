/**
 * Furniture Hub — Checkout Simulation Controller
 * Renders order summary, validates customer & delivery details, and simulates order placement.
 */

function initCheckoutPage() {
  const layoutEl = document.getElementById('checkoutLayout');
  const emptyEl = document.getElementById('checkoutEmptyState');
  const confirmEl = document.getElementById('orderConfirmationView');
  const itemsListEl = document.getElementById('checkoutItemsSummary');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const shippingEl = document.getElementById('checkoutShipping');
  const totalEl = document.getElementById('checkoutTotal');
  const form = document.getElementById('checkoutForm');

  if (!layoutEl || !form) return;

  const cart = FHStore.getCart().filter((item) => Boolean(getProductById(item.id)));

  if (cart.length === 0) {
    layoutEl.hidden = true;
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  layoutEl.hidden = false;
  if (emptyEl) emptyEl.hidden = true;

  let subtotal = 0;
  if (itemsListEl) {
    itemsListEl.innerHTML = '';
    cart.forEach((item) => {
      const product = getProductById(item.id);
      const lineTotal = product.price * item.quantity;
      subtotal += lineTotal;

      const row = document.createElement('div');
      row.className = 'summary-row';
      row.style.alignItems = 'center';
      row.style.borderBottom = '1px solid var(--border-subtle)';
      row.style.paddingBlock = '12px';
      row.innerHTML = `
        <div>
          <strong style="color:var(--text-main); display:block;">${product.name} × ${item.quantity}</strong>
          <span style="font-size:0.82rem;">${item.color}</span>
        </div>
        <strong style="color:var(--text-main);">${formatCurrency(lineTotal)}</strong>
      `;
      itemsListEl.appendChild(row);
    });
  }

  const shipping = subtotal >= 1000 ? 0 : 75;
  const total = subtotal + shipping;

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Complimentary' : formatCurrency(shipping);
  if (totalEl) totalEl.textContent = formatCurrency(total);

  function setFieldError(id, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById(`${id}Error`);
    if (input) input.classList.toggle('invalid', Boolean(msg));
    if (err) err.textContent = msg;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('chkName').value.trim();
    const email = document.getElementById('chkEmail').value.trim();
    const phone = document.getElementById('chkPhone').value.trim();
    const address = document.getElementById('chkAddress').value.trim();
    const city = document.getElementById('chkCity').value.trim();
    const state = document.getElementById('chkState').value.trim();
    const zip = document.getElementById('chkZip').value.trim();

    let valid = true;

    if (fullName.length < 2) {
      setFieldError('chkName', 'Full name is required.');
      valid = false;
    } else setFieldError('chkName', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('chkEmail', 'Enter a valid email address.');
      valid = false;
    } else setFieldError('chkEmail', '');

    if (phone.replace(/\D/g, '').length < 7) {
      setFieldError('chkPhone', 'Enter a valid phone number.');
      valid = false;
    } else setFieldError('chkPhone', '');

    if (address.length < 5) {
      setFieldError('chkAddress', 'Enter a valid street address.');
      valid = false;
    } else setFieldError('chkAddress', '');

    if (city.length < 2) {
      setFieldError('chkCity', 'City is required.');
      valid = false;
    } else setFieldError('chkCity', '');

    if (state.length < 2) {
      setFieldError('chkState', 'State or region is required.');
      valid = false;
    } else setFieldError('chkState', '');

    if (zip.length < 3) {
      setFieldError('chkZip', 'Postal code is required.');
      valid = false;
    } else setFieldError('chkZip', '');

    if (!valid) return;

    const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value || 'Simulated Card';
    const orderNumber = 'FH-' + Math.floor(100000 + Math.random() * 900000);

    FHStore.clearCart();
    layoutEl.hidden = true;

    if (confirmEl) {
      confirmEl.hidden = false;
      confirmEl.innerHTML = `
        <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
        <span class="section-eyebrow">Order Confirmed (Frontend Simulation)</span>
        <h2 style="margin-bottom:12px;">Thank you, ${fullName}!</h2>
        <p style="margin-bottom:20px;">
          Your Furniture Hub order <strong>${orderNumber}</strong> for <strong>${formatCurrency(total)}</strong> (${paymentMethod}) has been placed.
        </p>
        <p style="font-size:0.92rem; margin-bottom:28px;">
          Estimated white-glove delivery to <strong>${address}, ${city}, ${state} ${zip}</strong>. A confirmation summary has been simulated for <strong>${email}</strong>.
        </p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
          <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
          <a href="index.html" class="btn btn-outline">Return Home</a>
        </div>
      `;
    }

    FHUI.showToast(`Order ${orderNumber} placed!`);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.getAttribute('data-page') === 'checkout') {
    initCheckoutPage();
  }
});
