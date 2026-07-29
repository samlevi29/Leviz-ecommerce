/* LEVI'Z - Reactive Centralized Store */

const Store = {
  state: {
    user: JSON.parse(localStorage.getItem('lz_user')) || null,
    token: localStorage.getItem('lz_token') || null,
    cart: JSON.parse(localStorage.getItem('lz_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('lz_wishlist')) || [],
    theme: localStorage.getItem('lz_theme') || 'dark',
    coupon: JSON.parse(localStorage.getItem('lz_coupon')) || null,
    currentView: 'home',
    currentProductId: null,
    filters: {
      category: null,
      search: '',
      minPrice: 0,
      maxPrice: 2000,
      sort: 'newest'
    }
  },

  listeners: [],

  subscribe(listener) {
    this.listeners.push(listener);
  },

  notify() {
    this.listeners.forEach(fn => fn(this.state));
  },

  // Auth Methods
  setAuth(user, token) {
    this.state.user = user;
    this.state.token = token;
    localStorage.setItem('lz_user', JSON.stringify(user));
    localStorage.setItem('lz_token', token);
    this.notify();
  },

  clearAuth() {
    this.state.user = null;
    this.state.token = null;
    localStorage.removeItem('lz_user');
    localStorage.removeItem('lz_token');
    this.notify();
  },

  // Cart Methods
  addToCart(product, size = 'M', color = 'Obsidian', quantity = 1) {
    const existingIndex = this.state.cart.findIndex(
      item => item.product.id === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      this.state.cart[existingIndex].quantity += quantity;
    } else {
      this.state.cart.push({
        id: Date.now(),
        product,
        size,
        color,
        quantity
      });
    }

    localStorage.setItem('lz_cart', JSON.stringify(this.state.cart));
    this.notify();
    this.showToast(`Added ${product.name} to your bag`);
  },

  updateCartQuantity(cartItemId, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(cartItemId);
      return;
    }
    const item = this.state.cart.find(i => i.id === cartItemId);
    if (item) {
      item.quantity = quantity;
      localStorage.setItem('lz_cart', JSON.stringify(this.state.cart));
      this.notify();
    }
  },

  removeFromCart(cartItemId) {
    this.state.cart = this.state.cart.filter(i => i.id !== cartItemId);
    localStorage.setItem('lz_cart', JSON.stringify(this.state.cart));
    this.notify();
    this.showToast('Item removed from cart');
  },

  clearCart() {
    this.state.cart = [];
    localStorage.removeItem('lz_cart');
    this.notify();
  },

  // Wishlist Methods
  toggleWishlist(product) {
    const index = this.state.wishlist.findIndex(item => item.id === product.id);
    if (index > -1) {
      this.state.wishlist.splice(index, 1);
      this.showToast(`Removed from Wishlist`);
    } else {
      this.state.wishlist.push(product);
      this.showToast(`Added ${product.name} to Wishlist`);
    }
    localStorage.setItem('lz_wishlist', JSON.stringify(this.state.wishlist));
    this.notify();
  },

  isInWishlist(productId) {
    return this.state.wishlist.some(item => item.id === productId);
  },

  // Coupon Methods
  applyCoupon(couponObj) {
    this.state.coupon = couponObj;
    localStorage.setItem('lz_coupon', JSON.stringify(couponObj));
    this.notify();
    this.showToast(`Coupon ${couponObj.code} applied (${couponObj.discountPercentage}% OFF)`);
  },

  removeCoupon() {
    this.state.coupon = null;
    localStorage.removeItem('lz_coupon');
    this.notify();
  },

  // Theme Toggle
  toggleTheme() {
    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('lz_theme', this.state.theme);
    document.documentElement.setAttribute('data-theme', this.state.theme);
    this.notify();
  },

  // Toast System
  showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-crown text-gold"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 350);
    }, 3000);
  }
};
