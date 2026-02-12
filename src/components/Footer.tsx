import { Link } from "@tanstack/react-router";

// Icons
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-10 border-border border-t">
            <div className="mx-auto px-4 md:px-5 xl:px-6 max-w-7xl">
                <div className="gap-12 grid md:grid-cols-4 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link to="/" className="flex items-center gap-2">
                            <img src="/logo.svg" alt="KJC Solution" className="dark:hidden w-40" />
                            <img src="/symbol.png" alt="KJC Solution" className="hidden dark:block w-15" />
                        </Link>

                        <p className="my-4 max-w-sm text-muted-foreground leading-relaxed">
                            Revolutionizing logistics and travel. We move packages and people
                            with precision, speed, and care.
                        </p>

                        <div className="flex gap-4 text-[11px] md:text-xs xl:text-sm">
                            <a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition">
                                Courier Portal
                            </a>
                            <span className="text-muted-foreground/40">|</span>
                            <Link to="/vacation" className="text-muted-foreground hover:text-primary transition">
                                Vacation Services
                            </Link>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="mb-6 font-semibold text-foreground">Services</h4>
                        <ul className="space-y-4 text-[11px] md:text-xs xl:text-sm">
                            {[
                                "Package Delivery",
                                "Freight Shipping",
                                "Flight Bookings",
                                "Hotel Reservations",
                                "Travel Itineraries",
                            ].map((item) => (
                                <li key={item}>
                                    <Link to="/services" className="text-muted-foreground hover:text-primary transition">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="mb-6 font-semibold text-foreground">Company</h4>
                        <ul className="space-y-4 text-[11px] md:text-xs xl:text-sm">
                            {[
                                "Contact",
                                "Privacy Policy",
                                "Terms of Service",
                            ].map((item) => (
                                <li key={item}>
                                    <a href="" className="text-muted-foreground hover:text-primary transition">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex md:flex-row flex-col justify-between items-center gap-4 pt-8 border-border border-t">
                    <p className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                        © {new Date().getFullYear()} KJC Solutions. All rights reserved.
                    </p>

                    <a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[11px] text-muted-foreground hover:text-primary md:text-xs xl:text-sm transition">
                        Track Package
                        <ArrowUpRight className="size-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
