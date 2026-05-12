import { useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";

type MenuItem = {
    label: string;
    href: string;
    children?: MenuItem[];
};

const menuItems: MenuItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
        label: "Services",
        href: "/services",
        children: [
            { label: "Services", href: "/services" },
            { label: "Services Details", href: "/services-details" },
        ],
    },
    {
        label: "Blog",
        href: "/blog-archive",
        children: [
            { label: "Blog Archive", href: "/blog-archive" },
            { label: "Single Post", href: "/single-post" },
        ],
    },
    {
        label: "Pages",
        href: "#",
        children: [
            { label: "Program Details", href: "/program-details" },
            { label: "Pricing", href: "/pricing" },
            { label: "Testimonials", href: "/testimonials" },
            { label: "Contact", href: "/contact" },
        ],
    },
];

function Menu() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="site-nav" aria-label="Primary navigation">
            <a className="site-logo" href="/" onClick={closeMenu} aria-label="Nutrivox home">
                <span className="site-logo-mark">N</span>
                <span>Nutrivox</span>
            </a>

            <button
                type="button"
                className="menu-toggle"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="primary-menu"
                onClick={() => setIsOpen((open) => !open)}
            >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>

            <div className={`nav-panel ${isOpen ? "is-open" : ""}`} id="primary-menu">
                <ul className="nav-list">
                    {menuItems.map((item) => (
                        <li className={item.children ? "nav-item has-submenu" : "nav-item"} key={item.label}>
                            <a href={item.href} onClick={item.children ? undefined : closeMenu}>
                                <span>{item.label}</span>
                                {item.children && <FiChevronDown className="submenu-icon" size={16} />}
                            </a>

                            {item.children && (
                                <ul className="submenu">
                                    {item.children.map((child) => (
                                        <li key={child.label}>
                                            <a href={child.href} onClick={closeMenu}>
                                                {child.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <a className="appointment-button" href="/appointment" onClick={closeMenu}>
                    Make an Appointment
                </a>
            </div>

            {isOpen && <button type="button" className="nav-overlay" aria-label="Close menu" onClick={closeMenu} />}
        </nav>
    );
}

export default Menu;
