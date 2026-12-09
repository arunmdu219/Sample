/**
 * Furniture Hub — Shopping Cart Page Controller
 * Renders LocalStorage cart items, quantity controls, removal, and order totals.
 */

function calculateCartTotals(cartItems) {
  const subtotal = cartItems.reduce((sum, item) => {
    const product = getProductById(item.id);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);

  const shipping = subtotal === 0 ? 0 : subtotal >= 1000 ? 0 : 75;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

function renderCartPage() {
  const listEl = document.getElementById('cartItemsList');
  const emptyEl = document.getElementById('cartEmptyState');
  const layoutEl = document.getElementById('cartContentLayout');
  const subtotalEl = document.getElementById('cartSubtotal');
  const shippingEl = document.getElementById('cartShipping');
  const totalEl = document.getElementById('cartTotal');
  const countEl = document.getElementById('cartItemCountText');

  if (!listEl || !layoutEl) return;

  const cart = FHStore.getCart();
  const validItems = cart.filter((item) => Boolean(getProductById(item.id)));

  if (validItems.length === 0) {
    layoutEl.hidden = true;
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  layoutEl.hidden = false;
  if (emptyEl) emptyEl.hidden = true;

  listEl.innerHTML = '';
  let totalQty = 0;

  validItems.forEach((item) => {
    const product = getProductById(item.id);
    totalQty += item.quantity;
    const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;

    const row = document.createElement('article');
    row.className = 'cart-item';
    row.innerHTML = `
      <a href="${detailUrl}">
        <img class="cart-item__img" src="${product.image}" alt="${product.name}">
      </a>
      <div class="cart-item__meta">
        <span class="product-card__category">${product.category}</span>
        <h3><a href="${detailUrl}">${product.name}</a></h3>
        <p style="font-size:0.88rem;">Finish: ${item.color}</p>
        <p style="font-size:0.95rem; font-weight:600; color:var(--text-main); margin-top:4px;">${formatCurrency(product.price)} each</p>
      </div>
      <div class="cart-item__actions">
        <div class="qty-selector" aria-label="Quantity for ${product.name}">
          <button type="button" class="qty-btn" data-qty-dec aria-label="Decrease quantity">
            <i class="fa-solid fa-minus" aria-hidden="true"></i>
          </button>
          <span class="qty-value">${item.quantity}</span>
          <button type="button" class="qty-btn" data-qty-inc aria-label="Increase quantity">
            <i class="fa-solid fa-plus" aria-hidden="true"></i>
          </button>
        </div>
        <strong style="font-size:1.08rem;">${formatCurrency(product.price * item.quantity)}</strong>
        <button type="button" class="btn btn-outline btn-sm" data-remove-item>
          <i class="fa-solid fa-trash-can" aria-hidden="true"></i> Remove
        </button>
      </div>
    `;

    row.querySelector('[data-qty-dec]').addEventListener('click', () => {
      FHStore.updateCartQuantity(item.id, item.color, -1);
      renderCartPage();
    });

    row.querySelector('[data-qty-inc]').addEventListener('click', () => {
      FHStore.updateCartQuantity(item.id, item.color, 1);
      renderCartPage();
    });

    row.querySelector('[data-remove-item]').addEventListener('click', () => {
      FHStore.removeFromCart(item.id, item.color);
      FHUI.showToast(`Removed "${product.name}" from cart.`);
      renderCartPage();
    });

    listEl.appendChild(row);
  });

  const { subtotal, shipping, total } = calculateCartTotals(validItems);
  if (countEl) countEl.textContent = `${totalQty} item${totalQty === 1 ? '' : 's'} in your bag`;
  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Complimentary' : formatCurrency(shipping);
  if (totalEl) totalEl.textContent = formatCurrency(total);
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.getAttribute('data-page') === 'cart') {
    renderCartPage();
  }
});
