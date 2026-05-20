import React from 'react'

type Category = {
    name: string;
    icon: string;
    sub: MenuItem[];
};

type MenuItem = {
    name: string;
    sub?: MenuItem[];
};
export default function Categories() {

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
    return (
        <>
            {/* CATEGORIES */}
            < div className="section-header" >
                <h2 className="section-title">Shop by <span>Category</span></h2>
                <button className="see-all">View All</button>
            </div >

            <div className="categories-grid">
                {categories.map(cat => (
                    <div key={cat.name} className="category-card">
                        <div className="category-icon">{cat.icon}</div>
                        <div className="category-name">{cat.name}</div>
                    </div>
                ))}
            </div>
        </>
    )
}

