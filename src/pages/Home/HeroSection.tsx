import { motion } from "framer-motion";

// Icons
import { Plane, Package } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative flex justify-center items-center bg-background min-h-[80vh] overflow-hidden">

            <div className="absolute inset-0 opacity-[0.04]">
                <div className="absolute inset-0" style={{
                    backgroundImage: ` linear-gradient(oklch(0.2 0 0) 1px, transparent 1px),
                    linear-gradient(90deg, oklch(0.2 0 0) 1px, transparent 1px)`,
                    backgroundSize: "100px 100px",
                }} />
            </div>

            {/* Floating brand glow */}
            <motion.div className="top-1/4 left-1/4 absolute bg-primary/20 blur-3xl rounded-full size-96"
                animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />

            <div className="z-10 relative mx-auto px-6 max-w-7xl text-center">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
                    {/* Icons */}
                    <div className="flex justify-center items-center gap-4 mb-8">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                            className="bg-card shadow-sm p-3 border border-border rounded-xl" >
                            <Package className="size-6 text-muted-foreground" />
                        </motion.div>

                        <motion.div initial={{ width: 0 }} animate={{ width: 80 }} transition={{ delay: 0.5, duration: 0.8 }}
                            className="bg-linear-to-r to-primary from-border h-px" />

                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                            className="bg-card shadow-sm p-3 border border-border rounded-xl">
                            <Plane className="size-6 text-primary" />
                        </motion.div>
                    </div>

                    {/* Heading */}
                    <h1 className="mb-6 font-bold text-foreground text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight">
                        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="block">
                            Move the World.
                        </motion.span>

                        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                            className="block bg-clip-text bg-linear-to-r from-primary to-accent text-transparent">
                            Explore It.
                        </motion.span>
                    </h1>

                    {/* Description */}
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}
                        className="mx-auto mb-12 max-w-2xl text-muted-foreground text-sm md:text-base xl:text-lg leading-relaxed">
                        Seamless package delivery across the globe. Curated vacation experiences
                        that transform the way you travel. One platform, infinite possibilities.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                        className="flex sm:flex-row flex-col justify-center items-center gap-4">
                        <motion.a href="#services" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            className="bg-accent shadow-sm px-8 py-4 rounded-lg font-medium text-sm tracking-wide text-accent-foreground">
                            Explore Services
                        </motion.a>

                        <motion.a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            className="bg-card hover:bg-muted shadow-sm px-8 py-4 border border-border rounded-lg font-medium text-foreground text-sm tracking-wide transition-colors">
                            Track Package →
                        </motion.a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
