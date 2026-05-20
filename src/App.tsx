import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Header from "../components/header";
import Footer from "../components/footer";
import Categories from "../components/categories";
import Products from "../components/products";
import Testing from "./testing";

const banners = [
  { bg: "linear-gradient(135deg, #e91e8c 0%, #ff6b35 100%)", title: "Eid Vibe Check", subtitle: "Beauty & Fashion Deals", cta: "Shop Now", badge: "🌙 EID SPECIAL" },
  { bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", title: "Tech Megasale", subtitle: "Phones, Laptops & More", cta: "Explore Deals", badge: "⚡ LIMITED TIME" },
  { bg: "linear-gradient(135deg, #2d6a4f 0%, #40916c 100%)", title: "Fresh Groceries", subtitle: "Delivered to Your Door", cta: "Order Now", badge: "🌿 FRESH DAILY" },
];


const brands = [
  { name: "COSRX", emoji: "🌿" }, { name: "L'Oréal", emoji: "💅" }, { name: "Samsung", emoji: "📱" },
  { name: "Philips", emoji: "⚡" }, { name: "Pampers", emoji: "👶" }, { name: "Laneige", emoji: "✨" },
  { name: "Nestlé", emoji: "🍫" }, { name: "Unilever", emoji: "🧴" },
];


function Home() {
  const [activeBanner, setActiveBanner] = useState(0);
  const prevBanner = () => setActiveBanner(p => (p - 1 + banners.length) % banners.length);
  const nextBanner = () => setActiveBanner(p => (p + 1) % banners.length);

  return (
    <>
      <div className="naheed-app">

        <Header />
        <Link to="/testing">
          Go To Testing Page
        </Link>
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
          <Categories />
          <Products />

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
        <Footer />



      </div>
    </>
  );
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/testing" element={<Testing />} />
    </Routes>
  );
}
