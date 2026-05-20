import { useState } from "react";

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


export default function Products() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [toast, setToast] = useState<string | null>(null);
    const [cartOpen, setCartOpen] = useState(false);

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(null), 2500);
    };

    const updateQty = (name: string, delta: number) => {
        setCart(prev => prev
            .map(i => i.name === name ? { ...i, qty: i.qty + delta } : i)
            .filter(i => i.qty > 0)
        );
    };
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => {
        const num = parseInt(i.price.replace(/[^0-9]/g, ""), 10);
        return s + num * i.qty;
    }, 0);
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

    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(i => i.name === product.name);
            if (existing) return prev.map(i => i.name === product.name ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...product, qty: 1 }];
        });
        showToast(`✓ ${product.name} added to cart`);
    };

    return (
        <>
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
        </>
    )
}