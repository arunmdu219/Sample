/**
 * Furniture Hub — Core State, Shared UI & Page Controllers
 * Handles LocalStorage persistence, navigation, reusable cards, and interactive views.
 */

const STORAGE_KEYS = {
  CART: 'fh_cart',
  CART_COUNT: 'fh_cart_count',
  WISHLIST: 'fh_wishlist',
  SELECTED_PRODUCT: 'fh_selected_product',
  SELECTED_PRODUCTS: 'fh_selected_products'
};

const FHStore = {
  readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors cleanly
    }
  },

  getCart() {
    return this.readJson(STORAGE_KEYS.CART, []);
  },

  saveCart(cart) {
    this.writeJson(STORAGE_KEYS.CART, cart);
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem(STORAGE_KEYS.CART_COUNT, String(totalQty));
    this.syncSelectedProductsFromCart(cart);
    FHUI.updateNavBadges();
  },

  syncSelectedProductsFromCart(cart) {
    const selectedIds = cart.map((item) => item.id);
    this.writeJson(STORAGE_KEYS.SELECTED_PRODUCTS, selectedIds);
  },

  getCartCount() {
    const stored = localStorage.getItem(STORAGE_KEYS.CART_COUNT);
    if (stored !== null && !Number.isNaN(Number(stored))) {
      return Number(stored);
    }
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  },

  addToCart(productId, quantity = 1, color = null) {
    const product = getProductById(productId);
    if (!product) return false;

    const chosenColor = color || product.colors[0].name;
    const cart = this.getCart();
    const existing = cart.find((item) => item.id === productId && item.color === chosenColor);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ id: productId, quantity, color: chosenColor });
    }

    this.saveCart(cart);
    FHUI.showToast(`Added "${product.name}" to your cart.`);
    return true;
  },

  updateCartQuantity(productId, color, delta) {
    const cart = this.getCart();
    const item = cart.find((entry) => entry.id === productId && entry.color === color);
    if (!item) return;

    item.quantity += delta;
    const nextCart = item.quantity <= 0
      ? cart.filter((entry) => !(entry.id === productId && entry.color === color))
      : cart;

    this.saveCart(nextCart);
  },

  removeFromCart(productId, color) {
    const nextCart = this.getCart().filter(
      (entry) => !(entry.id === productId && entry.color === color)
    );
    this.saveCart(nextCart);
  },

  clearCart() {
    this.saveCart([]);
  },

  getWishlist() {
    return this.readJson(STORAGE_KEYS.WISHLIST, []);
  },

  isInWishlist(productId) {
    return this.getWishlist().includes(productId);
  },

  toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return false;

    const wishlist = this.getWishlist();
    const exists = wishlist.includes(productId);
    const updated = exists
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];

    this.writeJson(STORAGE_KEYS.WISHLIST, updated);
    FHUI.updateNavBadges();
    FHUI.syncWishlistButtons();
    FHUI.showToast(
      exists
        ? `Removed "${product.name}" from wishlist.`
        : `Saved "${product.name}" to wishlist.`
    );
    return !exists;
  },

  setSelectedProduct(productId) {
    localStorage.setItem(STORAGE_KEYS.SELECTED_PRODUCT, productId);
  },

  getSelectedProduct() {
    return localStorage.getItem(STORAGE_KEYS.SELECTED_PRODUCT);
  }
};

const FHUI = {
  init() {
    this.setupMobileMenu();
    this.highlightActiveNav();
    this.updateNavBadges();
    this.ensureToastContainer();
    this.setupRevealAnimations();
  },

  setupMobileMenu() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    if (!toggleBtn || !mobileNav) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  },

  highlightActiveNav() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .mobile-nav-list a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === currentFile) {
        link.classList.add('active');
      }
    });
  },

  updateNavBadges() {
    const cartCount = FHStore.getCartCount();
    const wishCount = FHStore.getWishlist().length;

    document.querySelectorAll('[data-cart-badge]').forEach((el) => {
      el.textContent = cartCount;
      el.setAttribute('data-count', String(cartCount));
    });

    document.querySelectorAll('[data-wishlist-badge]').forEach((el) => {
      el.textContent = wishCount;
      el.setAttribute('data-count', String(wishCount));
    });
  },

  ensureToastContainer() {
    if (!document.getElementById('toastContainer')) {
      const container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
  },

  showToast(message) {
    this.ensureToastContainer();
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-check-circle" aria-hidden="true"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2600);
  },

  syncWishlistButtons() {
    document.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-btn');
      const active = FHStore.isInWishlist(id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.innerHTML = active
        ? '<i class="fa-solid fa-heart" aria-hidden="true"></i>'
        : '<i class="fa-regular fa-heart" aria-hidden="true"></i>';
    });
  },

  createProductCard(product) {
    const wished = FHStore.isInWishlist(product.id);
    const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;
    const badgeHtml = product.badge
      ? `<span class="product-badge">${product.badge}</span>`
      : '';
    const oldPriceHtml = product.oldPrice
      ? `<span class="product-price--old">${formatCurrency(product.oldPrice)}</span>`
      : '';

    const card = document.createElement('article');
    card.className = 'product-card reveal';
    card.innerHTML = `
      <div class="product-card__media">
        <a href="${detailUrl}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        ${badgeHtml}
        <button type="button" class="wishlist-toggle-btn ${wished ? 'active' : ''}" data-wishlist-btn="${product.id}" aria-label="Save ${product.name} to wishlist" aria-pressed="${wished}">
          <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i>
        </button>
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${product.category}</span>
        <h3 class="product-card__title"><a href="${detailUrl}">${product.name}</a></h3>
        <div class="product-card__price-row">
          <span class="product-price">${formatCurrency(product.price)}</span>
          ${oldPriceHtml}
        </div>
        <div class="product-card__actions">
          <button type="button" class="btn btn-primary btn-sm btn-block" data-add-cart="${product.id}">
            <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Add to Cart
          </button>
          <a href="${detailUrl}" class="btn btn-outline btn-sm" aria-label="Details for ${product.name}">View</a>
        </div>
      </div>
    `;

    card.querySelector('[data-add-cart]').addEventListener('click', () => {
      FHStore.addToCart(product.id, 1);
    });

    card.querySelector('[data-wishlist-btn]').addEventListener('click', () => {
      FHStore.toggleWishlist(product.id);
    });

    return card;
  },

  createCategoryCard(cat, showExtended = false) {
    const count = PRODUCTS.filter((p) => p.category === cat.id).length;
    const shopUrl = `shop.html?category=${encodeURIComponent(cat.id)}`;
    const card = document.createElement('article');
    card.className = 'category-card reveal';
    card.innerHTML = `
      <a href="${shopUrl}" class="category-card__media">
        <img src="${cat.image}" alt="${cat.name} furniture collection" loading="lazy">
      </a>
      <div class="category-card__body">
        <span class="category-card__meta">${count} Curated Pieces</span>
        <h3 class="category-card__title">${cat.name}</h3>
        <p>${showExtended ? cat.description : cat.tagline}</p>
        ${showExtended ? `<p style="font-size:0.84rem; margin-top:4px;"><strong>Materials:</strong> ${cat.materials}</p>` : ''}
        <a href="${shopUrl}" class="category-card__link">
          Explore Collection <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    `;
    return card;
  },

  setupRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
  }
};

/* ==========================================================================
   Page Initializers
   ========================================================================== */

function initHomePage() {
  const catGrid = document.getElementById('homeCategoriesGrid');
  if (catGrid) {
    CATEGORIES.forEach((cat) => catGrid.appendChild(FHUI.createCategoryCard(cat, false)));
  }

  const bestGrid = document.getElementById('bestSellersGrid');
  if (bestGrid) {
    PRODUCTS.filter((p) => p.bestSeller).slice(0, 4).forEach((prod) => {
      bestGrid.appendChild(FHUI.createProductCard(prod));
    });
  }

  const newGrid = document.getElementById('newArrivalsGrid');
  if (newGrid) {
    PRODUCTS.filter((p) => p.newArrival).slice(0, 4).forEach((prod) => {
      newGrid.appendChild(FHUI.createProductCard(prod));
    });
  }

  const testGrid = document.getElementById('testimonialsGrid');
  if (testGrid) {
    TESTIMONIALS.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'testimonial-card reveal';
      card.innerHTML = `
        <div class="stars" aria-label="5 out of 5 stars">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </div>
        <p class="testimonial-quote">"${item.quote}"</p>
        <div class="testimonial-author">
          <strong>${item.name}</strong>
          <span>${item.location} · ${item.product}</span>
        </div>
      `;
      testGrid.appendChild(card);
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMsg = document.getElementById('newsletterFeedback');
  if (newsletterForm && newsletterEmail && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        newsletterMsg.textContent = 'Please enter a valid email address.';
        newsletterMsg.style.color = 'var(--danger)';
        return;
      }
      newsletterMsg.textContent = 'Thank you for subscribing! Check your inbox for 10% off your first order.';
      newsletterMsg.style.color = 'var(--success)';
      newsletterForm.reset();
    });
  }

  FHUI.setupRevealAnimations();
}

function initCategoriesPage() {
  const grid = document.getElementById('allCategoriesGrid');
  if (!grid) return;
  CATEGORIES.forEach((cat) => grid.appendChild(FHUI.createCategoryCard(cat, true)));
  FHUI.setupRevealAnimations();
}

function initShopPage() {
  const grid = document.getElementById('shopProductsGrid');
  const searchInput = document.getElementById('shopSearchInput');
  const sortSelect = document.getElementById('shopSortSelect');
  const chipsContainer = document.getElementById('categoryChips');
  const resultsCountEl = document.getElementById('shopResultsCount');
  const emptyState = document.getElementById('shopEmptyState');
  const resetBtn = document.getElementById('resetShopFiltersBtn');
  if (!grid || !chipsContainer) return;

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'All';
  let searchQuery = params.get('search') || '';
  let sortMode = 'featured';

  if (searchInput && searchQuery) {
    searchInput.value = searchQuery;
  }

  const allCategories = ['All', ...CATEGORIES.map((c) => c.id)];
  if (!allCategories.includes(activeCategory)) activeCategory = 'All';

  function renderChips() {
    chipsContainer.innerHTML = '';
    allCategories.forEach((catName) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-chip ${catName === activeCategory ? 'active' : ''}`;
      btn.textContent = catName === 'All' ? 'All Furniture' : catName;
      btn.addEventListener('click', () => {
        activeCategory = catName;
        renderChips();
        renderProducts();
      });
      chipsContainer.appendChild(btn);
    });
  }

  function renderProducts() {
    const query = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.material.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortMode === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortMode === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    grid.innerHTML = '';
    if (resultsCountEl) {
      resultsCountEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} pieces`;
    }

    if (list.length === 0) {
      if (emptyState) emptyState.hidden = false;
      grid.hidden = true;
    } else {
      if (emptyState) emptyState.hidden = true;
      grid.hidden = false;
      list.forEach((prod) => grid.appendChild(FHUI.createProductCard(prod)));
      FHUI.setupRevealAnimations();
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderProducts();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = 'All';
      searchQuery = '';
      sortMode = 'featured';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      renderChips();
      renderProducts();
    });
  }

  renderChips();
  renderProducts();
}

function initProductDetailsPage() {
  const container = document.getElementById('productDetailRoot');
  const relatedGrid = document.getElementById('relatedProductsGrid');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id') || FHStore.getSelectedProduct() || PRODUCTS[0].id;
  const product = getProductById(requestedId) || PRODUCTS[0];

  FHStore.setSelectedProduct(product.id);
  document.title = `${product.name} | Furniture Hub`;

  const breadcrumbName = document.getElementById('breadcrumbProductName');
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  let selectedColor = product.colors[0].name;
  let quantity = 1;
  const wished = FHStore.isInWishlist(product.id);

  container.innerHTML = `
    <div class="product-gallery">
      <div class="product-gallery__main">
        <img id="detailMainImage" src="${product.gallery[0]}" alt="${product.name}">
      </div>
      <div class="product-gallery__thumbs" id="detailThumbs">
        ${product.gallery
          .map(
            (imgSrc, idx) => `
          <button type="button" class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-thumb-src="${imgSrc}" aria-label="View angle ${idx + 1}">
            <img src="${imgSrc}" alt="${product.name} angle ${idx + 1}">
          </button>`
          )
          .join('')}
      </div>
    </div>

    <div class="product-info-panel">
      <span class="section-eyebrow">${product.category} · SKU ${product.sku}</span>
      <h1>${product.name}</h1>
      <div style="display:flex; align-items:center; gap:10px; font-size:0.9rem; color:var(--text-secondary);">
        <span class="stars" aria-label="Rated ${product.rating} out of 5">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </span>
        <span>${product.rating.toFixed(1)} (${product.reviews} verified reviews)</span>
      </div>

      <div class="product-detail-price">
        <span>${formatCurrency(product.price)}</span>
        ${product.oldPrice ? `<span class="product-price--old">${formatCurrency(product.oldPrice)}</span>` : ''}
      </div>

      <p>${product.description}</p>

      <div style="margin-top:22px;">
        <strong style="font-size:0.92rem;">Finish &amp; Color: <span id="selectedColorLabel" style="font-weight:500; color:var(--text-secondary);">${selectedColor}</span></strong>
        <div class="color-swatches" id="colorSwatches">
          ${product.colors
            .map(
              (c, idx) => `
            <button type="button" class="color-swatch-btn ${idx === 0 ? 'active' : ''}" data-color-name="${c.name}">
              <span class="swatch-dot" style="background-color:${c.hex};"></span>
              <span>${c.name}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="detail-actions">
        <div class="qty-selector" aria-label="Quantity selector">
          <button type="button" class="qty-btn" id="detailQtyMinus" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
          <input type="text" class="qty-value" id="detailQtyValue" value="1" readonly aria-label="Quantity">
          <button type="button" class="qty-btn" id="detailQtyPlus" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
        </div>

        <button type="button" class="btn btn-primary" id="detailAddToCart" style="flex:1;">
          <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Add to Cart
        </button>

        <button type="button" class="btn btn-outline ${wished ? 'active' : ''}" id="detailWishlistBtn" data-wishlist-btn="${product.id}">
          <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i>
        </button>
      </div>

      <dl class="specs-table">
        <div class="spec-row">
          <dt>Materials</dt>
          <dd>${product.material}</dd>
        </div>
        <div class="spec-row">
          <dt>Dimensions</dt>
          <dd>${product.dimensions}</dd>
        </div>
        <div class="spec-row">
          <dt>Craftsmanship</dt>
          <dd>Mortise-and-tenon joinery · 5-Year Structural Warranty</dd>
        </div>
        <div class="spec-row">
          <dt>Delivery</dt>
          <dd>Complimentary White-Glove Delivery on orders over $1,000</dd>
        </div>
      </dl>
    </div>
  `;

  // Gallery switching
  const mainImg = document.getElementById('detailMainImage');
  document.querySelectorAll('#detailThumbs .gallery-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#detailThumbs .gallery-thumb').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = btn.getAttribute('data-thumb-src');
    });
  });

  // Color swatches
  const colorLabel = document.getElementById('selectedColorLabel');
  document.querySelectorAll('#colorSwatches .color-swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#colorSwatches .color-swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColor = btn.getAttribute('data-color-name');
      colorLabel.textContent = selectedColor;
    });
  });

  // Quantity selector
  const qtyInput = document.getElementById('detailQtyValue');
  document.getElementById('detailQtyMinus').addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyInput.value = String(quantity);
    }
  });
  document.getElementById('detailQtyPlus').addEventListener('click', () => {
    if (quantity < 20) {
      quantity += 1;
      qtyInput.value = String(quantity);
    }
  });

  // Add to cart & wishlist
  document.getElementById('detailAddToCart').addEventListener('click', () => {
    FHStore.addToCart(product.id, quantity, selectedColor);
  });

  document.getElementById('detailWishlistBtn').addEventListener('click', () => {
    FHStore.toggleWishlist(product.id);
  });

  // Related products
  if (relatedGrid) {
    const sameCategory = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
    const others = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
    const related = [...sameCategory, ...others].slice(0, 4);
    related.forEach((p) => relatedGrid.appendChild(FHUI.createProductCard(p)));
    FHUI.setupRevealAnimations();
  }
}

function initContactPage() {
  const form = document.getElementById('contactForm');
  const successBox = document.getElementById('contactSuccessAlert');
  if (!form) return;

  const fields = {
    name: document.getElementById('contactName'),
    email: document.getElementById('contactEmail'),
    phone: document.getElementById('contactPhone'),
    message: document.getElementById('contactMessage')
  };

  function setError(input, msg) {
    const errEl = document.getElementById(`${input.id}Error`);
    input.classList.toggle('invalid', Boolean(msg));
    if (errEl) errEl.textContent = msg;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nameVal = fields.name.value.trim();
    if (nameVal.length < 2) {
      setError(fields.name, 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      setError(fields.name, '');
    }

    const emailVal = fields.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError(fields.email, 'Please enter a valid email address.');
      isValid = false;
    } else {
      setError(fields.email, '');
    }

    const phoneVal = fields.phone.value.trim();
    const digits = phoneVal.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setError(fields.phone, 'Please enter a valid phone number (7–15 digits).');
      isValid = false;
    } else {
      setError(fields.phone, '');
    }

    const msgVal = fields.message.value.trim();
    if (msgVal.length < 10) {
      setError(fields.message, 'Please enter a message of at least 10 characters.');
      isValid = false;
    } else {
      setError(fields.message, '');
    }

    if (!isValid) return;

    if (successBox) {
      successBox.hidden = false;
      successBox.innerHTML = `
        <strong>Thank you, ${nameVal}!</strong> Your inquiry has been received. Our interior concierge team will reply to <strong>${emailVal}</strong> within one business day.
      `;
    }
    FHUI.showToast('Message sent successfully!');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  FHUI.init();
  const page = document.body.getAttribute('data-page');

  if (page === 'home') initHomePage();
  else if (page === 'categories') initCategoriesPage();
  else if (page === 'shop') initShopPage();
  else if (page === 'product-details') initProductDetailsPage();
  else if (page === 'contact') initContactPage();
});
