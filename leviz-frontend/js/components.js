/* LEVI'Z - Modular UI Components */

const Components = {
  renderRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
      starsHtml += '<i class="fa-solid fa-star text-gold"></i>';
    }
    if (hasHalf) {
      starsHtml += '<i class="fa-solid fa-star-half-stroke text-gold"></i>';
    }
    const emptyCount = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyCount; i++) {
      starsHtml += '<i class="fa-regular fa-star text-muted"></i>';
    }
    return starsHtml;
  },

  renderProductCard(product) {
    const primaryImg = product.images && product.images.length > 0 
      ? product.images[0].imageUrl 
      : 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800';

    const inWishlist = Store.isInWishlist(product.id);

    return `
      <div class="product-card" data-id="${product.id}">
        <div class="product-card-img-wrap" onclick="App.navigateTo('product', ${product.id})">
          <img src="${primaryImg}" alt="${product.name}" class="product-card-img" loading="lazy" />
          ${product.isNewArrival ? '<span class="product-badge">New Arrival</span>' : (product.isTrending ? '<span class="product-badge">Trending</span>' : '')}
          <div class="product-card-actions">
            <button class="icon-btn wishlist-btn ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); Store.toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">
              <i class="${inWishlist ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <button class="icon-btn" onclick="event.stopPropagation(); App.navigateTo('product', ${product.id})">
              <i class="fa-regular fa-eye"></i>
            </button>
          </div>
        </div>
        <div class="product-card-info">
          <div class="product-category">${product.category ? product.category.name : 'Levi\'z Edit'}</div>
          <h3 class="product-title" onclick="App.navigateTo('product', ${product.id})" style="cursor:pointer;">${product.name}</h3>
          <div class="product-rating" style="margin-bottom:0.5rem;">
            ${this.renderRatingStars(product.ratingAvg || 4.8)}
            <span style="color:var(--text-muted); font-size:0.75rem;">(${product.ratingCount || 12})</span>
          </div>
          <div class="product-price-wrap">
            <span class="product-price">$${Number(product.price).toFixed(2)}</span>
            ${product.originalPrice ? `<span class="product-original-price">$${Number(product.originalPrice).toFixed(2)}</span>` : ''}
          </div>
          <button class="btn btn-outline" style="width:100%; margin-top:1rem; padding:0.6rem;" onclick="Store.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
            <i class="fa-solid fa-bag-shopping" style="margin-right:0.5rem;"></i> Add to Bag
          </button>
        </div>
      </div>
    `;
  },

  renderSkeletonCard() {
    return `
      <div class="product-card">
        <div class="product-card-img-wrap skeleton" style="aspect-ratio: 3/4;"></div>
        <div class="product-card-info">
          <div class="skeleton" style="height: 12px; width: 40%; margin-bottom: 8px;"></div>
          <div class="skeleton" style="height: 20px; width: 90%; margin-bottom: 12px;"></div>
          <div class="skeleton" style="height: 16px; width: 60%;"></div>
        </div>
      </div>
    `;
  },

  renderCartDrawerItem(item) {
    const imgUrl = item.product.images && item.product.images.length > 0 ? item.product.images[0].imageUrl : '';
    return `
      <div class="cart-item-row">
        <img src="${imgUrl}" alt="${item.product.name}" />
        <div style="flex-grow:1;">
          <h4 style="font-size:0.9rem; font-weight:600; margin-bottom:0.2rem;">${item.product.name}</h4>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:0.4rem;">
            Size: ${item.size} | Color: ${item.color}
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:0.5rem; border:1px solid var(--border-color); border-radius:4px; padding:2px 6px;">
              <button onclick="Store.updateCartQuantity(${item.id}, ${item.quantity - 1})" style="padding:0 4px;">-</button>
              <span style="font-size:0.85rem; font-weight:600;">${item.quantity}</span>
              <button onclick="Store.updateCartQuantity(${item.id}, ${item.quantity + 1})" style="padding:0 4px;">+</button>
            </div>
            <span class="text-gold" style="font-weight:700;">$${(item.product.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>
        <button onclick="Store.removeFromCart(${item.id})" style="color:var(--text-muted);" title="Remove">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;
  }
};
