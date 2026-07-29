/* LEVI'Z - Main Application Router & Event Handler */

const App = {
  async init() {
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', Store.state.theme);
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
      themeIcon.className = Store.state.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    // Subscribe store listeners for badges & drawers
    Store.subscribe(state => this.onStoreUpdate(state));
    this.updateBadges();

    // Start flash sale timer
    this.startFlashSaleTimer();

    // Handle hash navigation or default to home
    window.addEventListener('hashchange', () => this.handleHashChange());
    this.handleHashChange();
  },

  onStoreUpdate(state) {
    this.updateBadges();
    this.renderCartDrawerItems();
    
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
      themeIcon.className = state.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  },

  updateBadges() {
    const cartCount = Store.state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) cartBadge.innerText = cartCount;

    const wishlistBadge = document.getElementById('wishlistBadge');
    if (wishlistBadge) wishlistBadge.innerText = Store.state.wishlist.length;
  },

  // Router
  async navigateTo(viewName, param = null) {
    Store.state.currentView = viewName;
    window.location.hash = viewName + (param ? `/${param}` : '');

    // Hide all view sections
    document.querySelectorAll('.view-section').forEach(sec => sec.style.display = 'none');

    // Update nav links active state
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
      targetView.style.display = 'block';
      window.scrollTo(0, 0);
    }

    // Load view specific data
    switch (viewName) {
      case 'home':
        this.loadHomeView();
        break;
      case 'shop':
        this.loadShopView();
        break;
      case 'men':
        this.loadCategoryView('men', 'menProductGrid');
        break;
      case 'women':
        this.loadCategoryView('women', 'womenProductGrid');
        break;
      case 'new-arrivals':
        this.loadCategoryView(null, 'newArrivalsGrid', 'isNewArrival');
        break;
      case 'best-sellers':
        this.loadCategoryView(null, 'bestSellersGrid', 'isBestSeller');
        break;
      case 'product':
        this.loadProductDetailView(param);
        break;
      case 'wishlist':
        this.loadWishlistView();
        break;
      case 'cart':
        this.loadCartPageView();
        break;
      case 'checkout':
        this.loadCheckoutView();
        break;
      case 'profile':
        this.loadProfileView();
        break;
      case 'order-history':
        this.loadOrderHistoryView();
        break;
      case 'admin':
        this.loadAdminView();
        break;
    }
  },

  handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'home';
    const parts = hash.split('/');
    const viewName = parts[0];
    const param = parts[1] || null;
    this.navigateTo(viewName, param);
  },

  // View Loaders
  async loadHomeView() {
    const grid = document.getElementById('homeTrendingGrid');
    if (!grid) return;
    grid.innerHTML = Components.renderSkeletonCard() + Components.renderSkeletonCard() + Components.renderSkeletonCard();
    
    const products = await Api.fetchProducts();
    const trending = products.filter(p => p.isTrending || p.isFeatured).slice(0, 4);
    grid.innerHTML = trending.map(p => Components.renderProductCard(p)).join('');
  },

  async loadShopView() {
    const grid = document.getElementById('shopProductGrid');
    if (!grid) return;
    grid.innerHTML = Components.renderSkeletonCard() + Components.renderSkeletonCard() + Components.renderSkeletonCard();

    const products = await Api.fetchProducts(Store.state.filters);
    grid.innerHTML = products.map(p => Components.renderProductCard(p)).join('');
  },

  async loadCategoryView(catSlug, targetGridId, flagKey = null) {
    const grid = document.getElementById(targetGridId);
    if (!grid) return;
    grid.innerHTML = Components.renderSkeletonCard() + Components.renderSkeletonCard();

    let products = await Api.fetchProducts(catSlug ? { category: catSlug } : {});
    if (flagKey) {
      products = products.filter(p => p[flagKey]);
    }
    grid.innerHTML = products.map(p => Components.renderProductCard(p)).join('');
  },

  async loadProductDetailView(productId) {
    const container = document.getElementById('productDetailContainer');
    if (!container) return;
    container.innerHTML = '<div style="text-align:center; padding:4rem;"><i class="fa-solid fa-circle-notch fa-spin text-gold" style="font-size:2rem;"></i></div>';

    const product = await Api.fetchProductById(productId);
    const primaryImg = product.images && product.images.length > 0 ? product.images[0].imageUrl : '';
    const images = product.images || [{ imageUrl: primaryImg }];

    container.innerHTML = `
      <div class="product-detail-layout">
        <div class="detail-gallery">
          <div class="gallery-thumbs">
            ${images.map((img, i) => `
              <img src="${img.imageUrl}" class="thumb-img ${i === 0 ? 'active' : ''}" onclick="App.switchMainImage(this, '${img.imageUrl}')" />
            `).join('')}
          </div>
          <div class="gallery-main" id="mainGalleryZoom" onmousemove="App.handleZoom(event)" onmouseleave="App.resetZoom()">
            <img src="${primaryImg}" id="mainDetailImg" alt="${product.name}" />
          </div>
        </div>

        <div>
          <div style="font-size:0.75rem; letter-spacing:0.15em; text-transform:uppercase; color:var(--accent-gold); margin-bottom:0.5rem;">
            ${product.category ? product.category.name : 'Luxury Collection'}
          </div>
          <h1 class="font-serif" style="font-size:2.2rem; margin-bottom:0.75rem;">${product.name}</h1>
          <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1.5rem;">
            <div class="product-rating">${Components.renderRatingStars(product.ratingAvg || 4.9)}</div>
            <span style="font-size:0.85rem; color:var(--text-muted);">(${product.ratingCount || 15} Reviews)</span>
          </div>

          <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem;">
            <span style="font-size:2rem; font-weight:700; color:var(--accent-gold);">$${Number(product.price).toFixed(2)}</span>
            ${product.originalPrice ? `<span style="font-size:1.2rem; color:var(--text-muted); text-decoration:line-through;">$${Number(product.originalPrice).toFixed(2)}</span>` : ''}
          </div>

          <p style="color:var(--text-secondary); margin-bottom:1.8rem; line-height:1.7;">${product.description}</p>

          <!-- Size Swatches -->
          <div style="margin-bottom:1.5rem;">
            <label style="font-size:0.8rem; font-weight:600; text-transform:uppercase; letter-spacing:0.1em; color:var(--text-muted);">Select Size</label>
            <div class="swatch-group">
              <div class="size-swatch" onclick="App.selectSwatch(this, 'size')">S</div>
              <div class="size-swatch active" onclick="App.selectSwatch(this, 'size')">M</div>
              <div class="size-swatch" onclick="App.selectSwatch(this, 'size')">L</div>
              <div class="size-swatch" onclick="App.selectSwatch(this, 'size')">XL</div>
            </div>
          </div>

          <!-- Color Swatches -->
          <div style="margin-bottom:2rem;">
            <label style="font-size:0.8rem; font-weight:600; text-transform:uppercase; letter-spacing:0.1em; color:var(--text-muted);">Color</label>
            <div class="swatch-group">
              <div class="color-swatch active" style="background:#0B0B0C;" title="Obsidian Black" onclick="App.selectSwatch(this, 'color')"></div>
              <div class="color-swatch" style="background:#F5F5F0;" title="Ivory White" onclick="App.selectSwatch(this, 'color')"></div>
              <div class="color-swatch" style="background:#333333;" title="Charcoal" onclick="App.selectSwatch(this, 'color')"></div>
            </div>
          </div>

          <div style="display:flex; gap:1rem; margin-bottom:2.5rem;">
            <button class="btn btn-primary" style="flex-grow:1; padding:1.1rem;" onclick="Store.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
              <i class="fa-solid fa-bag-shopping"></i> Add To Shopping Bag
            </button>
            <button class="btn btn-outline" style="padding:1.1rem 1.5rem;" onclick="Store.toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>

          <!-- Product Specs Accordion -->
          <div class="glass-panel" style="padding:1.5rem; border-radius:var(--radius-md);">
            <h4 class="font-cinzel text-gold" style="margin-bottom:0.5rem; font-size:0.9rem;">Specifications & Tailoring</h4>
            <p style="font-size:0.85rem; color:var(--text-secondary);">${product.specifications || 'Material: 100% Fine Merino Wool | Care: Dry Clean Only'}</p>
          </div>
        </div>
      </div>
    `;
  },

  switchMainImage(thumbEl, url) {
    document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
    const mainImg = document.getElementById('mainDetailImg');
    if (mainImg) mainImg.src = url;
  },

  handleZoom(e) {
    const gallery = document.getElementById('mainGalleryZoom');
    const img = document.getElementById('mainDetailImg');
    if (!gallery || !img) return;

    const rect = gallery.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    img.style.transformOrigin = `${x * 100}% ${y * 100}%`;
    img.style.transform = 'scale(1.8)';
  },

  resetZoom() {
    const img = document.getElementById('mainDetailImg');
    if (img) img.style.transform = 'scale(1)';
  },

  selectSwatch(el, type) {
    const parent = el.parentElement;
    parent.querySelectorAll('.' + (type === 'size' ? 'size-swatch' : 'color-swatch')).forEach(s => s.classList.remove('active'));
    el.classList.add('active');
  },

  loadWishlistView() {
    const grid = document.getElementById('wishlistGrid');
    if (!grid) return;
    if (Store.state.wishlist.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">Your wishlist is currently empty.</div>';
      return;
    }
    grid.innerHTML = Store.state.wishlist.map(p => Components.renderProductCard(p)).join('');
  },

  loadCartPageView() {
    const container = document.getElementById('cartPageItems');
    if (!container) return;
    if (Store.state.cart.length === 0) {
      container.innerHTML = '<div style="text-align:center; padding:3rem; color:var(--text-muted);">Your shopping bag is empty.</div>';
      this.updateCartSummary(0);
      return;
    }
    container.innerHTML = Store.state.cart.map(item => Components.renderCartDrawerItem(item)).join('');
    
    const subtotal = Store.state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    this.updateCartSummary(subtotal);
  },

  updateCartSummary(subtotal) {
    const discount = Store.state.coupon ? (subtotal * Store.state.coupon.discountPercentage / 100) : 0;
    const shipping = subtotal > 200 || subtotal === 0 ? 0 : 15.00;
    const tax = (subtotal - discount) * 0.08;
    const total = Math.max(0, subtotal - discount + shipping + tax);

    const subEl = document.getElementById('cartPageSubtotal');
    const discEl = document.getElementById('cartPageDiscount');
    const shipEl = document.getElementById('cartPageShipping');
    const taxEl = document.getElementById('cartPageTax');
    const totEl = document.getElementById('cartPageTotal');

    if (subEl) subEl.innerText = `$${subtotal.toFixed(2)}`;
    if (discEl) discEl.innerText = `-$${discount.toFixed(2)}`;
    if (shipEl) shipEl.innerText = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.innerText = `$${tax.toFixed(2)}`;
    if (totEl) totEl.innerText = `$${total.toFixed(2)}`;
  },

  async applyCartCoupon() {
    const input = document.getElementById('cartCouponInput');
    if (!input || !input.value.trim()) return;
    const coupon = await Api.validateCoupon(input.value.trim());
    if (coupon) {
      Store.applyCoupon(coupon);
      this.loadCartPageView();
    } else {
      Store.showToast('Invalid or expired coupon code', 'error');
    }
  },

  loadCheckoutView() {
    const itemsContainer = document.getElementById('checkoutSummaryItems');
    if (!itemsContainer) return;
    
    itemsContainer.innerHTML = Store.state.cart.map(item => `
      <div style="display:flex; justify-content:space-between; margin-bottom:0.75rem; font-size:0.9rem;">
        <span>${item.product.name} (x${item.quantity})</span>
        <span style="font-weight:600;">$${(item.product.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join('');

    const subtotal = Store.state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const discount = Store.state.coupon ? (subtotal * Store.state.coupon.discountPercentage / 100) : 0;
    const shipping = subtotal > 200 || subtotal === 0 ? 0 : 15.00;
    const tax = (subtotal - discount) * 0.08;
    const total = Math.max(0, subtotal - discount + shipping + tax);

    const totPay = document.getElementById('checkoutTotalPay');
    if (totPay) totPay.innerText = `$${total.toFixed(2)}`;
  },

  async handleOrderSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('chkName').value;
    const email = document.getElementById('chkEmail').value;
    const address = document.getElementById('chkAddress').value;
    const city = document.getElementById('chkCity').value;

    const orderNum = 'LZ-' + Math.floor(100000 + Math.random() * 900000);
    const detailsContainer = document.getElementById('orderSuccessDetails');

    if (detailsContainer) {
      detailsContainer.innerHTML = `
        <h4 style="font-family:var(--font-cinzel); color:var(--accent-gold); margin-bottom:1rem;">Order #${orderNum}</h4>
        <p><strong>Recipient:</strong> ${name}</p>
        <p><strong>Shipping To:</strong> ${address}, ${city}</p>
        <p><strong>Estimated Delivery:</strong> 2-4 Business Days via DHL Express</p>
      `;
    }

    Store.clearCart();
    this.navigateTo('order-success');
  },

  handleUserIconClick() {
    if (Store.state.user) {
      this.navigateTo('profile');
    } else {
      this.navigateTo('login');
    }
  },

  async handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const res = await Api.login(email, password);
    if (res && res.token) {
      Store.setAuth(res, res.token);
      Store.showToast(`Welcome back, ${res.name}`);
      this.navigateTo('home');
    }
  },

  async handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    const res = await Api.register({ name, email, password });
    if (res && res.token) {
      Store.setAuth(res, res.token);
      Store.showToast('Account created successfully');
      this.navigateTo('home');
    }
  },

  loadProfileView() {
    const container = document.getElementById('profileDetailsContainer');
    if (!container) return;
    const u = Store.state.user || { name: 'Guest Connoisseur', email: 'alex@leviz.com' };

    container.innerHTML = `
      <h3 class="font-serif" style="margin-bottom:1rem;">${u.name}</h3>
      <p style="color:var(--text-secondary); margin-bottom:1.5rem;">Email: ${u.email}</p>
      <div style="display:flex; gap:1rem;">
        <button class="btn btn-outline" onclick="App.navigateTo('order-history')">View Order History</button>
        <button class="btn btn-primary" onclick="Store.clearAuth(); App.navigateTo('home');">Sign Out</button>
      </div>
    `;
  },

  loadAdminView() {
    const body = document.getElementById('adminProductTableBody');
    if (!body) return;

    Api.fetchProducts().then(products => {
      body.innerHTML = products.map(p => `
        <tr>
          <td>#${p.id}</td>
          <td style="font-weight:600;">${p.name}</td>
          <td>${p.category ? p.category.name : 'General'}</td>
          <td class="text-gold">$${Number(p.price).toFixed(2)}</td>
          <td>${p.stockQuantity || 40}</td>
          <td><span style="color:#4ADE80;">In Stock</span></td>
          <td>
            <button onclick="Store.showToast('Product updated')" style="color:var(--accent-gold); margin-right:8px;"><i class="fa-solid fa-pen"></i></button>
            <button onclick="Store.showToast('Product removed')" style="color:#F87171;"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>
      `).join('');
    });
  },

  // Search & Cart Drawers
  toggleSearchModal(show) {
    const modal = document.getElementById('searchModal');
    if (modal) modal.classList.toggle('active', show);
    if (show) setTimeout(() => document.getElementById('searchInput')?.focus(), 100);
  },

  async handleLiveSearch(query) {
    const dropdown = document.getElementById('searchResults');
    if (!dropdown) return;
    if (!query.trim()) {
      dropdown.innerHTML = '';
      return;
    }

    const products = await Api.fetchProducts({ search: query });
    if (products.length === 0) {
      dropdown.innerHTML = '<div style="padding:1rem; color:var(--text-muted); text-align:center;">No garments found matching query.</div>';
      return;
    }

    dropdown.innerHTML = products.map(p => `
      <div class="search-result-item" onclick="App.toggleSearchModal(false); App.navigateTo('product', ${p.id});">
        <img src="${p.images && p.images[0] ? p.images[0].imageUrl : ''}" alt="${p.name}" />
        <div>
          <div style="font-weight:600;">${p.name}</div>
          <div class="text-gold" style="font-size:0.85rem;">$${Number(p.price).toFixed(2)}</div>
        </div>
      </div>
    `).join('');
  },

  toggleCartDrawer(show) {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) drawer.classList.toggle('open', show);
    if (show) this.renderCartDrawerItems();
  },

  renderCartDrawerItems() {
    const body = document.getElementById('cartDrawerItems');
    const subtotalEl = document.getElementById('cartDrawerSubtotal');
    if (!body) return;

    if (Store.state.cart.length === 0) {
      body.innerHTML = '<div style="text-align:center; padding:3rem; color:var(--text-muted);">Your bag is empty.</div>';
      if (subtotalEl) subtotalEl.innerText = '$0.00';
      return;
    }

    body.innerHTML = Store.state.cart.map(item => Components.renderCartDrawerItem(item)).join('');
    const subtotal = Store.state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    if (subtotalEl) subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
  },

  // Flash Sale Timer Tick
  startFlashSaleTimer() {
    let hours = 8, mins = 42, secs = 19;
    setInterval(() => {
      secs--;
      if (secs < 0) { secs = 59; mins--; }
      if (mins < 0) { mins = 59; hours--; }
      if (hours < 0) { hours = 24; }

      const hEl = document.getElementById('timerHours');
      const mEl = document.getElementById('timerMins');
      const sEl = document.getElementById('timerSecs');

      if (hEl) hEl.innerText = String(hours).padStart(2, '0');
      if (mEl) mEl.innerText = String(mins).padStart(2, '0');
      if (sEl) sEl.innerText = String(secs).padStart(2, '0');
    }, 1000);
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
