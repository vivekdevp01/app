import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Zap } from "lucide-react";

const links = [
    { to: "/", label: "Home" },
    { to: "/branches", label: "Branches" },
    { to: "/games", label: "Games" },
    { to: "/packages", label: "Packages" },
    { to: "/offers", label: "Offers" },
    { to: "/franchise", label: "Franchise" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [location.pathname]);

    return (
        <header
            data-testid="site-navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? "goi-glass border-b border-white/10" : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
                <Link to="/" data-testid="navbar-logo" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-full bg-brand-magenta flex items-center justify-center glow-pink group-hover:scale-110 transition-transform">
                        <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </div>
                    <div className="font-display font-black text-lg tracking-tight leading-none">
                        GAME ON
                        <div className="text-[10px] tracking-[0.35em] text-brand-cyan font-medium mt-0.5">
                            INDIA
                        </div>
                    </div>
                </Link>

                <nav className="hidden lg:flex items-center gap-1">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            data-testid={`nav-link-${l.label.toLowerCase()}`}
                            className={({ isActive }) =>
                                `px-4 py-2 text-sm font-medium rounded-full transition-all ${
                                    isActive ? "text-brand-cyan" : "text-white/70 hover:text-white"
                                }`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        to="/booking"
                        data-testid="navbar-book-now-btn"
                        className="goi-btn-primary text-sm hidden sm:inline-flex"
                    >
                        Book Now
                    </Link>
                    <button
                        data-testid="mobile-menu-toggle"
                        onClick={() => setOpen(!open)}
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-white/10"
                        aria-label="Menu"
                    >
                        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="lg:hidden goi-glass border-t border-white/10">
                    <nav className="px-6 py-6 flex flex-col gap-1">
                        {links.map((l) => (
                            <NavLink
                                key={l.to}
                                to={l.to}
                                data-testid={`mobile-nav-link-${l.label.toLowerCase()}`}
                                className={({ isActive }) =>
                                    `px-4 py-3 rounded-lg text-base font-medium ${
                                        isActive
                                            ? "text-brand-cyan bg-white/5"
                                            : "text-white/80 hover:bg-white/5"
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                        <Link
                            to="/booking"
                            data-testid="mobile-nav-book-now-btn"
                            className="goi-btn-primary mt-4 justify-center"
                        >
                            Book Now
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
