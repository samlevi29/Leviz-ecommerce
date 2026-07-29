/* LEVI'Z - API Client with Local Fallback */

const API_BASE_URL = 'http://localhost:8080/api';

// Fallback Mock Dataset for immediate client presentation
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Architectural Double-Breasted Wool Blazer',
    slug: 'architectural-wool-blazer',
    description: 'A masterpiece of minimal luxury tailoring. Crafted from 100% fine Merino wool with a structured shoulder line, satin peak lapels, and hidden horn buttons.',
    specifications: 'Material: 100% Merino Wool | Lining: 100% Viscose | Fit: Tailored Slim | Care: Dry Clean Only',
    price: 450.00,
    originalPrice: 590.00,
    category: { id: 1, name: 'Men', slug: 'men' },
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isBestSeller: false,
    inStock: true,
    ratingAvg: 4.9,
    ratingCount: 28,
    images: [
      { imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800', isPrimary: true },
      { imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800', isPrimary: false }
    ],
    variants: [
      { size: 'S', colorName: 'Obsidian Black', colorHex: '#0B0B0C' },
      { size: 'M', colorName: 'Obsidian Black', colorHex: '#0B0B0C' },
      { size: 'L', colorName: 'Obsidian Black', colorHex: '#0B0B0C' }
    ]
  },
  {
    id: 2,
    name: 'Silk Cashmere Oversized Knit Sweater',
    slug: 'silk-cashmere-knit-sweater',
    description: 'Ultra-soft knitwear blended from Mongolian cashmere and mulberry silk. Dropped shoulder profile with subtle ribbing at cuffs and hem.',
    specifications: 'Material: 70% Mulberry Silk, 30% Cashmere | Fit: Oversized Relaxed | Weight: 320g',
    price: 280.00,
    originalPrice: 340.00,
    category: { id: 2, name: 'Women', slug: 'women' },
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isBestSeller: true,
    inStock: true,
    ratingAvg: 4.8,
    ratingCount: 45,
    images: [
      { imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800', isPrimary: true },
      { imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', isPrimary: false }
    ],
    variants: [
      { size: 'S', colorName: 'Ivory White', colorHex: '#F5F5F0' },
      { size: 'M', colorName: 'Ivory White', colorHex: '#F5F5F0' }
    ]
  },
  {
    id: 3,
    name: 'Minimalist Leather Trench Coat',
    slug: 'minimalist-leather-trench-coat',
    description: 'Supple lambskin leather trench coat in obsidian black. Features double-breasted closure, storm flap, waist belt, and deep welt pockets.',
    specifications: 'Material: 100% Nappa Lambskin Leather | Hardware: Brushed Gold Metal | Made in Italy',
    price: 890.00,
    originalPrice: 1150.00,
    category: { id: 3, name: 'Outerwear', slug: 'outerwear' },
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    isBestSeller: false,
    inStock: true,
    ratingAvg: 5.0,
    ratingCount: 19,
    images: [
      { imageUrl: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=800', isPrimary: true }
    ],
    variants: [
      { size: 'M', colorName: 'Noir Black', colorHex: '#111111' }
    ]
  },
  {
    id: 4,
    name: 'Monochrome Pleated Tailored Trousers',
    slug: 'monochrome-pleated-trousers',
    description: 'High-waisted trousers with dual forward pleats, side adjusters, and a clean wide-leg fall.',
    specifications: 'Material: Wool Gabardine | Rise: High Rise | Leg Opening: 22cm',
    price: 210.00,
    originalPrice: 260.00,
    category: { id: 1, name: 'Men', slug: 'men' },
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isBestSeller: true,
    inStock: true,
    ratingAvg: 4.7,
    ratingCount: 33,
    images: [
      { imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800', isPrimary: true }
    ],
    variants: [
      { size: 'M', colorName: 'Charcoal Gray', colorHex: '#333333' }
    ]
  },
  {
    id: 5,
    name: 'Sculptural Gold Pendant Silk Dress',
    slug: 'sculptural-pendant-silk-dress',
    description: 'Floor-length bias-cut silk slip dress accented with a detachable gold geometric neckline accessory.',
    specifications: 'Material: 100% Silk Crepe de Chine | Closure: Concealed Side Zip',
    price: 520.00,
    originalPrice: 680.00,
    category: { id: 2, name: 'Women', slug: 'women' },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isBestSeller: false,
    inStock: true,
    ratingAvg: 4.9,
    ratingCount: 17,
    images: [
      { imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800', isPrimary: true }
    ],
    variants: [
      { size: 'S', colorName: 'Emerald Gold', colorHex: '#D4AF37' }
    ]
  },
  {
    id: 6,
    name: 'Matte Leather Weekender Holdall',
    slug: 'matte-leather-weekender',
    description: 'Spacious carryall bag in pebble-grain Italian calf leather with matte black hardware.',
    specifications: 'Dimensions: 50cm x 30cm x 22cm | Capacity: 35L',
    price: 380.00,
    originalPrice: 450.00,
    category: { id: 4, name: 'Accessories', slug: 'accessories' },
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isBestSeller: true,
    inStock: true,
    ratingAvg: 4.8,
    ratingCount: 52,
    images: [
      { imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800', isPrimary: true }
    ],
    variants: [
      { size: 'One Size', colorName: 'Obsidian Black', colorHex: '#000000' }
    ]
  }
];

const Api = {
  async fetchProducts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE_URL}/products?${query}`);
      if (res.ok) {
        const data = await res.json();
        return data.content || data;
      }
    } catch (err) {
      console.warn('Backend server offline, relying on mock dataset for immediate preview');
    }

    // Fallback filtering logic
    let result = [...MOCK_PRODUCTS];
    if (params.search) {
      const q = params.search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (params.category) {
      result = result.filter(p => p.category.slug === params.category || p.category.id == params.category);
    }
    if (params.minPrice) {
      result = result.filter(p => p.price >= params.minPrice);
    }
    if (params.maxPrice) {
      result = result.filter(p => p.price <= params.maxPrice);
    }
    return result;
  },

  async fetchProductById(id) {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`);
      if (res.ok) return await res.json();
    } catch (err) {}
    return MOCK_PRODUCTS.find(p => p.id == id) || MOCK_PRODUCTS[0];
  },

  async validateCoupon(code) {
    try {
      const res = await fetch(`${API_BASE_URL}/coupons/validate/${code}`);
      if (res.ok) return await res.json();
    } catch (err) {}

    const upper = code.toUpperCase();
    if (upper === 'LEVIZ10') return { code: 'LEVIZ10', discountPercentage: 10, minOrderAmount: 100 };
    if (upper === 'LUXURY20') return { code: 'LUXURY20', discountPercentage: 20, minOrderAmount: 300 };
    return null;
  },

  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) return await res.json();
    } catch (err) {}

    // Mock Login response
    return {
      token: 'mock-jwt-token-leviz-123456789',
      id: 1,
      name: email.split('@')[0] || 'Levi\'z User',
      email: email,
      roles: email.includes('admin') ? ['ROLE_ADMIN', 'ROLE_USER'] : ['ROLE_USER']
    };
  },

  async register(data) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch (err) {}

    return {
      token: 'mock-jwt-token-leviz-new-user',
      id: Date.now(),
      name: data.name,
      email: data.email,
      roles: ['ROLE_USER']
    };
  }
};
