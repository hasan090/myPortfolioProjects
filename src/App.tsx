import { useState } from "react";
import "./App.css";

type Category = {
  name: string;
  icon: string;
  sub: MenuItem[];
};

type MenuItem = {
  name: string;
  sub?: MenuItem[];
};

type Product = {
  name: string;
  price: string;
  original: string;
  discount: string;
  category: string;
  emoji: string;
  tag: string;
};

type CartItem = Product & {
  qty: number;
};

const categories = [
  {
    name: "Groceries & Pets",
    icon: "🛒",
    sub: [
      { name: "Fresh Products", sub: [{ name: "Fruits", sub: [{ name: "Apples" }, { name: "Bananas" }, { name: "Citrus" }] }, { name: "Vegetables", sub: [{ name: "Leafy Greens" }, { name: "Root Vegetables" }] }] },
      { name: "Frozen", sub: [{ name: "Frozen Meat" }, { name: "Frozen Snacks" }, { name: "Ice Cream" }] },
      { name: "Dairy", sub: [{ name: "Milk" }, { name: "Cheese" }, { name: "Yogurt" }] },
      { name: "Beverages", sub: [{ name: "Juices" }, { name: "Soft Drinks" }, { name: "Tea & Coffee" }] },
      { name: "Snacks", sub: [{ name: "Chips" }, { name: "Biscuits" }, { name: "Nuts" }] },
      { name: "Pet Care", sub: [{ name: "Cat Food" }, { name: "Dog Food" }, { name: "Pet Accessories" }] },
    ],
  },
  {
    name: "Fresh St! Cafe",
    icon: "☕",
    sub: [
      { name: "Cakes", sub: [{ name: "Chocolate Cakes" }, { name: "Cheese Cakes" }, { name: "Custom Cakes" }] },
      { name: "Brownies & Cupcakes", sub: [{ name: "Brownies" }, { name: "Cupcakes" }, { name: "Mini Treats" }] },
      { name: "Savoury", sub: [{ name: "Sandwiches" }, { name: "Patties" }, { name: "Rolls" }] },
      { name: "Biscuits & Cookies", sub: [{ name: "Cookies" }, { name: "Shortbread" }] },
      { name: "Desserts & Pastry", sub: [{ name: "Pastries" }, { name: "Puddings" }, { name: "Tarts" }] },
    ],
  },
  { name: "Pharmacy", icon: "💊", sub: [{ name: "OTC Medicines" }, { name: "First Aid" }, { name: "Vitamins" }, { name: "Supplements" }] },
  { name: "Health & Beauty", icon: "💄", sub: [{ name: "Makeup" }, { name: "Skin Care" }, { name: "Hair Care" }, { name: "Fragrances" }, { name: "K-Beauty" }, { name: "Men's Care" }] },
  { name: "Phones & Computers", icon: "📱", sub: [{ name: "Smartphones" }, { name: "Laptops" }, { name: "Tablets" }, { name: "Audio" }, { name: "Gaming Consoles" }] },
  { name: "TV & Appliances", icon: "📺", sub: [{ name: "LED Televisions" }, { name: "Kitchen Appliances" }, { name: "Air Purifiers" }, { name: "Heating & Cooling" }] },
  { name: "Women's Fashion", icon: "👗", sub: [{ name: "Stitched" }, { name: "Unstitched" }, { name: "Footwear" }, { name: "Undergarments" }, { name: "Modest Wear" }] },
  { name: "Men's Fashion", icon: "👔", sub: [{ name: "Tops" }, { name: "Bottoms" }, { name: "Footwear" }, { name: "Accessories" }, { name: "Undergarments" }] },
  { name: "Kids & Babies", icon: "🍼", sub: [{ name: "Toys" }, { name: "Baby Care" }, { name: "Baby Foods" }, { name: "Diapers" }, { name: "Baby Gear" }] },
  { name: "Home & Lifestyle", icon: "🏠", sub: [{ name: "Kitchen & Dining" }, { name: "Home Decor" }, { name: "Bedding" }, { name: "Sports & Outdoors" }, { name: "Stationery" }] },
  { name: "Watches & Bags", icon: "⌚", sub: [{ name: "Women's Watches" }, { name: "Men's Watches" }, { name: "Women's Bags" }, { name: "Jewellery" }] },
  { name: "Books", icon: "📚", sub: [{ name: "Non Fiction" }, { name: "Children's Books" }, { name: "Self-Help" }, { name: "Business & Money" }] },
] satisfies Category[];

const banners = [
  { bg: "linear-gradient(135deg, #e91e8c 0%, #ff6b35 100%)", title: "Eid Vibe Check", subtitle: "Beauty & Fashion Deals", cta: "Shop Now", badge: "🌙 EID SPECIAL" },
  { bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", title: "Tech Megasale", subtitle: "Phones, Laptops & More", cta: "Explore Deals", badge: "⚡ LIMITED TIME" },
  { bg: "linear-gradient(135deg, #2d6a4f 0%, #40916c 100%)", title: "Fresh Groceries", subtitle: "Delivered to Your Door", cta: "Order Now", badge: "🌿 FRESH DAILY" },
];

const featuredProducts = [
  { name: "COSRX Snail Mucin Essence", price: "Rs. 3,499", original: "Rs. 4,200", discount: "17%", category: "K-Beauty", emoji: "🐌", tag: "Bestseller" },
  { name: "Samsung Galaxy A35", price: "Rs. 78,999", original: "Rs. 85,000", discount: "7%", category: "Smartphones", emoji: "📱", tag: "Hot Deal" },
  { name: "Naheed Dry Fruits Mix", price: "Rs. 899", original: "Rs. 1,100", discount: "18%", category: "Naheed Brand", emoji: "🥜", tag: "Own Brand" },
  { name: "L'Oréal Revitalift Serum", price: "Rs. 2,199", original: "Rs. 2,800", discount: "21%", category: "Skin Care", emoji: "✨", tag: "Top Rated" },
  { name: "Philips Air Fryer", price: "Rs. 24,500", original: "Rs. 28,000", discount: "13%", category: "Appliances", emoji: "🍟", tag: "Popular" },
  { name: "Pampers Diapers (Pack)", price: "Rs. 1,599", original: "Rs. 1,900", discount: "16%", category: "Baby Care", emoji: "👶", tag: "Family Pick" },
  { name: "Laneige Lip Sleeping Mask", price: "Rs. 3,200", original: "Rs. 3,800", discount: "16%", category: "K-Beauty", emoji: "💋", tag: "Trending" },
  { name: "Fresh Chicken (1kg)", price: "Rs. 590", original: "Rs. 650", discount: "9%", category: "Fresh Products", emoji: "🍗", tag: "Fresh Daily" },
] satisfies Product[];

const brands = [
  { name: "COSRX", emoji: "🌿" }, { name: "L'Oréal", emoji: "💅" }, { name: "Samsung", emoji: "📱" },
  { name: "Philips", emoji: "⚡" }, { name: "Pampers", emoji: "👶" }, { name: "Laneige", emoji: "✨" },
  { name: "Nestlé", emoji: "🍫" }, { name: "Unilever", emoji: "🧴" },
];

function MenuList({ items, level = 0 }: { items: MenuItem[]; level?: number }) {
  return (
    <div className={`mega-menu ${level > 0 ? "nested" : ""}`}>
      {items.map((item) => (
        <div key={item.name} className="mega-menu-item-wrap">
          <div className={`mega-menu-item ${item.sub ? "has-submenu" : ""}`}>
            <span>{item.name}</span>
            {item.sub && <span className="submenu-arrow">›</span>}
          </div>
          {item.sub && <MenuList items={item.sub} level={level + 1} />}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [activeBanner, setActiveBanner] = useState(0);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === product.name);
      if (existing) return prev.map(i => i.name === product.name ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`✓ ${product.name} added to cart`);
  };

  const updateQty = (name: string, delta: number) => {
    setCart(prev => prev
      .map(i => i.name === name ? { ...i, qty: i.qty + delta } : i)
      .filter(i => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => {
    const num = parseInt(i.price.replace(/[^0-9]/g, ""));
    return s + num * i.qty;
  }, 0);

  const prevBanner = () => setActiveBanner(p => (p - 1 + banners.length) % banners.length);
  const nextBanner = () => setActiveBanner(p => (p + 1) % banners.length);

  return (
    <>
      <div className="naheed-app">

        {/* TOP BAR */}
        <div className="top-bar">
          <span>📦 Free delivery on orders above Rs. 2,000 | 🌙 Eid Special Deals Live Now!</span>
          <div>
            <a href="#">Track Order</a>
            <a href="#">Help</a>
            <a href="#">Download App</a>
          </div>
        </div>

        {/* HEADER */}
        <header className="header">
          <div className="header-inner">
            <div className="logo">naheed<span>.pk</span></div>
            <div className="search-bar">
              <input
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button>🔍</button>
            </div>
            <div className="header-actions">
              <button className="action-btn">
                <span className="icon">👤</span>
                <span>Account</span>
              </button>
              <button className="action-btn">
                <span className="icon">♡</span>
                <span>Wishlist</span>
              </button>
              <button className="action-btn" onClick={() => setCartOpen(true)}>
                <span className="icon">🛍️</span>
                <span>Cart</span>
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </button>
            </div>
          </div>

          {/* NAV */}
          <nav className="nav">
            <div className="nav-inner">
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="mega-menu-wrap"
                  onMouseEnter={() => setActiveNav(cat.name)}
                  onMouseLeave={() => setActiveNav(null)}
                >
                  <button
                    className={`nav-item ${activeNav === cat.name ? "active" : ""}`}
                    onClick={() => setActiveNav(activeNav === cat.name ? null : cat.name)}
                  >
                    {cat.icon} {cat.name}
                  </button>
                  {activeNav === cat.name && (
                    <MenuList items={cat.sub} />
                  )}
                </div>
              ))}
              <button className="nav-item highlight">🎉 Eid Deals</button>
            </div>
          </nav>
        </header>

        {/* HERO BANNER */}
        <section className="hero">
          <div className="banner-carousel" style={{ background: banners[activeBanner].bg }}>
            <div className="banner-slide">
              <div className="banner-content">
                <div className="banner-badge">{banners[activeBanner].badge}</div>
                <div className="banner-title">{banners[activeBanner].title}</div>
                <div className="banner-sub">{banners[activeBanner].subtitle}</div>
                <button className="banner-cta">{banners[activeBanner].cta} →</button>
              </div>
            </div>
            <button className="banner-nav prev" onClick={prevBanner}>‹</button>
            <button className="banner-nav next" onClick={nextBanner}>›</button>
            <div className="banner-dots">
              {banners.map((_, i) => (
                <button key={i} className={`dot ${i === activeBanner ? "active" : ""}`} onClick={() => setActiveBanner(i)} />
              ))}
            </div>
          </div>
        </section>

        {/* MAIN */}
        <main className="main">

          {/* FEATURES */}
          <div className="features-bar">
            {[
              { icon: "🚚", title: "Free Delivery", sub: "On orders above Rs. 2,000" },
              { icon: "↩️", title: "Easy Returns", sub: "7-day hassle-free returns" },
              { icon: "🔒", title: "Secure Payment", sub: "100% safe transactions" },
              { icon: "📦", title: "Same Day Dispatch", sub: "For orders before 2 PM" },
            ].map(f => (
              <div key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <div>
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-sub">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CATEGORIES */}
          <div className="section-header">
            <h2 className="section-title">Shop by <span>Category</span></h2>
            <button className="see-all">View All</button>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <div key={cat.name} className="category-card">
                <div className="category-icon">{cat.icon}</div>
                <div className="category-name">{cat.name}</div>
              </div>
            ))}
          </div>

          {/* FEATURED PRODUCTS */}
          <div className="section-header">
            <h2 className="section-title">Today's <span>Best Deals</span></h2>
            <button className="see-all">See All Deals</button>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.name} className="product-card">
                <div className="product-img">
                  <span className="product-tag">{product.tag}</span>
                  <span className="discount-badge">-{product.discount}</span>
                  {product.emoji}
                </div>
                <div className="product-info">
                  <div className="product-cat">{product.category}</div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-pricing">
                    <span className="price">{product.price}</span>
                    <span className="original-price">{product.original}</span>
                  </div>
                  <button className="add-to-cart" onClick={() => addToCart(product)}>
                    + Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* PROMO STRIP */}
          <div className="promo-strip">
            <div className="promo-text">
              <h3>Naheed Own Brands — Quality You Can Trust</h3>
              <p>Naheed Basics, Naheed Dry Fruits, Naheed Spices — exclusively at naheed.pk</p>
            </div>
            <button className="promo-btn">Shop Naheed Brand →</button>
          </div>

          {/* BRANDS */}
          <div className="section-header">
            <h2 className="section-title">Top <span>Brands</span></h2>
          </div>
          <div className="brands-row">
            {brands.map(b => (
              <div key={b.name} className="brand-chip">
                <span>{b.emoji}</span>
                <span>{b.name}</span>
              </div>
            ))}
          </div>

        </main>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-inner">
            <div>
              <div className="footer-logo">naheed<span>.pk</span></div>
              <p className="footer-desc">Pakistan's most trusted online superstore. Shop for groceries, beauty, electronics, fashion, and more — delivered to your door across Pakistan.</p>
              <div className="footer-socials">
                {["📘", "📸", "🐦", "▶️"].map((s, i) => <button key={i} className="social-btn">{s}</button>)}
              </div>
            </div>
            <div>
              <h4>Quick Links</h4>
              {["About Us", "Careers", "Press", "Store Locator", "Contact Us"].map(l => <a key={l} className="footer-link">{l}</a>)}
            </div>
            <div>
              <h4>Help & Support</h4>
              {["Track My Order", "Returns & Refunds", "FAQs", "Delivery Info", "Report an Issue"].map(l => <a key={l} className="footer-link">{l}</a>)}
            </div>
            <div>
              <h4>Naheed App</h4>
              {["Download on iOS", "Get on Android", "Naheed Rewards", "Gift Cards", "Bulk Orders"].map(l => <a key={l} className="footer-link">{l}</a>)}
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Naheed.pk — All rights reserved</span>
            <div className="payment-icons">
              {["VISA", "MC", "JazzCash", "EasyPaisa", "COD"].map(p => <span key={p} className="payment-icon">{p}</span>)}
            </div>
          </div>
        </footer>

        {/* CART DRAWER */}
        {cartOpen && (
          <>
            <div className="cart-overlay" onClick={() => setCartOpen(false)} />
            <div className="cart-drawer">
              <div className="cart-header">
                <h3>Your Cart 🛍️</h3>
                <button className="close-btn" onClick={() => setCartOpen(false)}>✕</button>
              </div>
              <div className="cart-body">
                {cart.length === 0 ? (
                  <div className="cart-empty">
                    <div className="cart-empty-icon">🛒</div>
                    <p style={{ fontWeight: 600, marginBottom: 8 }}>Your cart is empty</p>
                    <p style={{ fontSize: 13 }}>Add some products to get started!</p>
                  </div>
                ) : cart.map(item => (
                  <div key={item.name} className="cart-item">
                    <div className="cart-item-img">{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">{item.price}</div>
                      <div className="qty-ctrl">
                        <button className="qty-btn" onClick={() => updateQty(item.name, -1)}>−</button>
                        <span className="qty-num">{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.name, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {cart.length > 0 && (
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total</span>
                    <span>Rs. {totalPrice.toLocaleString()}</span>
                  </div>
                  <button className="checkout-btn" onClick={() => showToast("🎉 Order placed successfully!")}>
                    Proceed to Checkout →
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {/* TOAST */}
        {toast && <div className="toast">✓ {toast}</div>}

      </div>
    </>
  );
}
