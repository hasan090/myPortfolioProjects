import React from 'react'

export default function Footer() {
    return (
        <>
            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-inner">
                    <div>
                        <div className="footer-logo">HopeShop</div>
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
                        <h4>HopeShop App</h4>
                        {["Download on iOS", "Get on Android", "HopeShop Rewards", "Gift Cards", "Bulk Orders"].map(l => <a key={l} className="footer-link">{l}</a>)}
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 HopeShop.pk — All rights reserved</span>
                    <div className="payment-icons">
                        {["VISA", "MC", "JazzCash", "EasyPaisa", "COD"].map(p => <span key={p} className="payment-icon">{p}</span>)}
                    </div>
                </div>
            </footer>
        </>
    )
}

