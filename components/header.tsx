import React, { useState } from 'react'


type Category = {
    name: string;
    icon: string;
    sub: MenuItem[];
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

type MenuItem = {
    name: string;
    sub?: MenuItem[];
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

export default function Header() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [cartOpen, setCartOpen] = useState(false);
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    const [activeNav, setActiveNav] = useState<string | null>(null);

    return (
        <>
            {/* TOP BAR */}
            <div className="top-bar">
                <span>📦 Free delivery on orders above Rs. 2,000 | 🌙 Eid Special Deals Live Now!</span>
                <div>
                    <a href="/login">Login/Signup</a>
                    <a href="#">Track Order</a>
                    <a href="#">Help</a>
                    <a href="#">Download App</a>
                </div>
            </div>

            {/* HEADER */}
            <header className="header">
                <div className="header-inner">
                    <div className="logo">HopeShop<span></span></div>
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
        </>
    )
}
