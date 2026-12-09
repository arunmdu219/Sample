/**
 * Furniture Hub — Wishlist Page Controller
 * Displays saved favourites from LocalStorage with Add to Cart and Remove actions.
 */

function renderWishlistPage() {
  const grid = document.getElementById('wishlistGrid');
  const emptyEl = document.getElementById('wishlistEmptyState');
  const countEl = document.getElementById('wishlistCountLabel');
  if (!grid) return;

  const ids = FHStore.getWishlist();
  const savedProducts = ids.map((id) => getProductById(id)).filter(Boolean);

  if (countEl) {
    countEl.textContent = `${savedProducts.length} saved piece${savedProducts.length === 1 ? '' : 's'}`;
  }

  grid.innerHTML = '';

  if (savedProducts.length === 0) {
    grid.hidden = true;
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  grid.hidden = false;
  if (emptyEl) emptyEl.hidden = true;

  savedProducts.forEach((product) => {
    const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-card__media">
        <a href="${detailUrl}">
          <img src="${product.image}" alt="${product.name}">
        </a>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${product.category}</span>
        <h3 class="product-card__title"><a href="${detailUrl}">${product.name}</a></h3>
        <div class="product-card__price-row">
          <span class="product-price">${formatCurrency(product.price)}</span>
          ${product.oldPrice ? `<span class="product-price--old">${formatCurrency(product.oldPrice)}</span>` : ''}
        </div>
        <div class="product-card__actions" style="flex-direction:column;">
          <button type="button" class="btn btn-primary btn-sm btn-block" data-wish-add>
            <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Add to Cart
          </button>
          <button type="button" class="btn btn-outline btn-sm btn-block" data-wish-remove>
            <i class="fa-solid fa-xmark" aria-hidden="true"></i> Remove from Wishlist
          </button>
        </div>
      </div>
    `;

    card.querySelector('[data-wish-add]').addEventListener('click', () => {
      FHStore.addToCart(product.id, 1);
    });

    card.querySelector('[data-wish-remove]').addEventListener('click', () => {
      FHStore.toggleWishlist(product.id);
      renderWishlistPage();
    });

    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.getAttribute('data-page') === 'wishlist') {
    renderWishlistPage();
  }
});
