import { motion } from "framer-motion";

// Icons
import { Package, Plane, ArrowUpRight, Globe, Shield, type LucideIcon } from "lucide-react";

type ServiceProps = {
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    href: string;
    delay?: number;
};

const ServiceCard = ({ icon: Icon, title, description, features, href, delay = 0 }: ServiceProps) => (

    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay }} className="group relative">
        <div className="relative bg-card hover:shadow-xl p-6 md:p-8 xl:p-10 border border-border rounded-2xl h-full transition-all duration-300">
            <div className="inline-flex bg-muted mb-6 p-4 rounded-xl">
                <Icon className="size-7 text-primary" />
            </div>

            <h3 className="mb-4 font-semibold text-foreground text-xl md:text-2xl xl:text-3xl">
                {title}
            </h3>

            <p className="mb-8 text-muted-foreground leading-relaxed">
                {description}
            </p>

            <ul className="space-y-3 mb-8">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                        <span className="bg-accent rounded-full size-1.5 shrink-0" />
                        <span className="text-[11px] md:text-xs xl:text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            <motion.a href={href} target={href.startsWith("http") ? "_blank" : "_self"} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 hover:opacity-90 font-medium text-primary text-sm transition">
                Learn More
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
        </div>
    </motion.div>
);

export default function OurService() {
    return (
        <section id="services" className="relative py-20 overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 flex justify-center items-center">
                <div className="bg-primary/10 blur-3xl rounded-full size-200" />
            </div>

            <div className="z-10 relative mx-auto px-6 max-w-7xl">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20 text-center">
                    <span className="block mb-4 font-medium text-[11px] text-primary md:text-xs xl:text-sm uppercase tracking-widest">
                        Our Services
                    </span>

                    <h2 className="mb-6 font-bold text-foreground text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                        Two Worlds. One Platform.
                    </h2>

                    <p className="mx-auto max-w-2xl text-muted-foreground text-sm md:text-base xl:text-lg">
                        Whether you're shipping globally or escaping to paradise,
                        we've engineered the perfect solution.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="gap-8 grid lg:grid-cols-2">
                    <ServiceCard
                        icon={Package}
                        title="Courier Services"
                        description="Lightning-fast package delivery with real-time tracking. From local deliveries to international freight, we move your world."
                        features={[
                            "Real-time GPS tracking",
                            "Same-day delivery available",
                            "International shipping network",
                            "Secure & insured packages",
                            "24/7 customer support",
                        ]}
                        href="https://courier.kjcsolution.net"
                    />

                    <ServiceCard
                        icon={Plane}
                        title="Vacation Services"
                        description="Curated travel experiences designed for the modern explorer. Flights, hotels, and complete itineraries—all in one place."
                        features={[
                            "Flight bookings worldwide",
                            "Premium hotel & Airbnb reservations",
                            "Custom travel itineraries",
                            "Group & family packages",
                            "Dedicated travel concierge",
                        ]}
                        href="/Vacation"
                        delay={0.2}
                    />
                </div>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                    className="gap-8 grid grid-cols-2 md:grid-cols-4 mt-20">
                    {[
                        { icon: Globe, value: "150+", label: "Countries Served" },
                        { icon: Package, value: "2M+", label: "Packages Delivered" },
                        { icon: Plane, value: "50K+", label: "Trips Booked" },
                        { icon: Shield, value: "99.9%", label: "Satisfaction Rate" },
                    ].map((stat, i) => (
                        <div key={i} className="text-center">
                            <stat.icon className="mx-auto mb-3 size-6 text-primary" />
                            <div className="mb-1 font-bold text-foreground text-2xl md:text-3xl xl:text-4xl">
                                {stat.value}
                            </div>
                            <div className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
