import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "@tanstack/react-router";

// UIs
import { ThemeToggle } from "./ThemeToggle";

// Icons
import { Menu, X } from "lucide-react";

const Nav = () => {

    const location = useLocation()
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "Services", href: "/services" },
        { label: "Vacation", href: "/vacation" },
        { label: "Contact", href: "/contact" },
    ];

    return (
        <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm"
                : "bg-background/80 backdrop-blur-md"}`}>
            <div className="mx-auto px-6 py-4 max-w-7xl">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <img src="/logo.svg" alt="KJC Solution" className="dark:hidden w-40" />
                        <img src="/symbol.png" alt="KJC Solution" className="hidden dark:block w-15" />
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link key={link.label} to={link.href} className={`${location.pathname === link.href ? "text-accent" : "text-muted-foreground hover:text-primary"} font-medium transition-colors`}>
                                {link.label}
                            </Link>
                        ))}

                        <a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer" className="bg-accent hover:opacity-90 px-5 py-2.5 rounded-lg font-medium transition text-accent-foreground">
                            Courier Portal
                        </a>
                        <ThemeToggle />
                    </div>

                    {/* Mobile Toggle */}
                    <section className="md:hidden flex items-center gap-x-2">
                        <button onClick={() => setMobileMenuOpen((v) => !v)} className="p-1 border border-border rounded-md text-foreground cursor-pointer">
                            {mobileMenuOpen ? (
                                <X className="size-6" />
                            ) : (
                                <Menu className="size-6" />
                            )}
                        </button>
                        <ThemeToggle />
                    </section>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }} className="md:hidden bg-background border-border border-b">
                        <div className="space-y-4 px-6 py-6">
                            {navLinks.map((link) => (
                                <Link key={link.label} to={link.href} onClick={() => setMobileMenuOpen(false)}
                                    className="block font-medium text-muted-foreground hover:text-primary transition-colors">
                                    {link.label}
                                </Link>
                            ))}

                            <a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer"
                                className="block bg-accent hover:opacity-90 mt-4 px-5 py-3 rounded-lg w-full font-medium text-center transition text-accent-foreground">
                                Courier Portal
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Nav;
