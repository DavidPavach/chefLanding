import { motion } from "framer-motion";

// Icons
import { Package, ArrowRight, MapPin, Clock, Shield, Truck } from "lucide-react";

export default function CourierCTA() {
    return (
        <section className="relative py-20 overflow-hidden">
            {/* Rotating background rings */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div className="top-1/2 left-1/2 absolute size-150 -translate-x-1/2 -translate-y-1/2"
                    animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
                    <div className="absolute inset-0 border border-border/40 rounded-full" />
                    <div className="absolute inset-8 border border-border/30 rounded-full" />
                </motion.div>
            </div>

            <div className="z-10 relative mx-auto px-4 md:px-5 xl:px-6 max-w-7xl">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    {/* CTA Card */}
                    <div className="relative bg-card shadow-xl p-10 md:p-12 xl:p-14 border border-border rounded-2xl overflow-hidden">
                        {/* Accent glows */}
                        <div className="top-0 right-0 absolute bg-primary/15 blur-3xl rounded-full size-80 -translate-y-1/2 translate-x-1/2" />
                        <div className="bottom-0 left-0 absolute bg-accent/15 blur-3xl rounded-full size-60 -translate-x-1/2 translate-y-1/2" />

                        <div className="z-10 relative items-center gap-12 grid lg:grid-cols-2">
                            {/* Left */}
                            <div>
                                <span className="inline-flex items-center gap-2 bg-muted mb-6 px-4 py-2 border border-border rounded-full font-medium text-primary text-sm">
                                    <Truck className="size-4" />
                                    Courier Services
                                </span>

                                <h2 className="mb-6 font-bold text-foreground text-3xl md:text-4xl xl:text-5xl">
                                    Ship Anywhere.
                                    <br />
                                    Track Everything.
                                </h2>

                                <p className="mb-8 text-muted-foreground text-sm md:text-base xl:text-lg leading-relaxed">
                                    From documents to freight, our global network ensures your
                                    packages arrive safely and on time. Real-time tracking gives
                                    you peace of mind every step of the way.
                                </p>

                                <motion.a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                    className="inline-flex items-center gap-3 bg-accent hover:opacity-90 px-8 py-4 rounded-lg font-semibold transition text-accent-foreground">
                                    <Package className="size-5" />
                                    Go to Courier Portal
                                    <ArrowRight className="size-5" />
                                </motion.a>
                            </div>

                            {/* Right features */}
                            <div className="gap-6 grid sm:grid-cols-2">
                                {[
                                    { icon: MapPin, title: "Global Network", desc: "150+ countries covered" },
                                    { icon: Clock, title: "Express Delivery", desc: "Same-day options available" },
                                    { icon: Shield, title: "Fully Insured", desc: "Complete package protection" },
                                    { icon: Package, title: "All Sizes", desc: "Documents to freight" },
                                ].map((item, i) => (
                                    <motion.div  key={item.title}  initial={{ opacity: 0, y: 20 }}  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}  className="bg-muted p-5 border border-border rounded-xl">
                                        <item.icon className="mb-3 size-6 text-primary" />
                                        <h3 className="mb-1 font-semibold text-foreground">
                                            {item.title}
                                        </h3>
                                        <p className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                                            {item.desc}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
