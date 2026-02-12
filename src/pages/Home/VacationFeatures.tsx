import { motion } from "framer-motion";

// Icons
import { Hotel, Users, MapPin, Calendar, Phone, FileText, Plane, Star, type LucideIcon } from "lucide-react";

type FeatureCardProps = {
    icon: LucideIcon;
    title: string;
    description: string;
    index: number;
};

const FeatureCard = ({
    icon: Icon,
    title,
    description,
    index,
}: FeatureCardProps) => (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.08 }}
        className="group bg-card hover:shadow-lg p-4 md:p-5 xl:p-6 border border-border rounded-xl transition-all">
        <div className="flex justify-center items-center bg-muted mb-4 rounded-lg size-8 md:size-10 xl:size-12 group-hover:scale-105 transition-transform">
            <Icon className="size-4 md:size-5 xl:size-6 text-primary" />
        </div>

        <h3 className="mb-2 font-semibold text-foreground text-sm md:text-base xl:text-lg">
            {title}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
        </p>
    </motion.div>
);

export default function VacationFeatures() {
    const features = [
        {
            icon: Hotel,
            title: "Hotel Reservations",
            description:
                "Premium accommodations from luxury resorts to cozy Airbnbs, curated for your perfect stay.",
        },
        {
            icon: Users,
            title: "Passenger Management",
            description:
                "Full name records, passport details, and preferences for all travelers in your group.",
        },
        {
            icon: MapPin,
            title: "Arrival Cities",
            description:
                "Detailed destination information with local insights and transportation arrangements.",
        },
        {
            icon: Calendar,
            title: "Travel Dates",
            description:
                "Flexible scheduling with preferred date selection and alternative options.",
        },
        {
            icon: FileText,
            title: "Complete Itineraries",
            description:
                "Day-by-day travel plans with activities, reservations, and local recommendations.",
        },
        {
            icon: Phone,
            title: "24/7 Support",
            description:
                "Direct contact channels for immediate assistance throughout your journey.",
        },
    ];

    return (
        <section id="vacation" className="relative py-20 overflow-hidden">
            {/* Background accents */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="top-0 right-0 absolute bg-primary/10 blur-3xl rounded-full w-1/2 h-1/2" />
                <div className="bottom-0 left-0 absolute bg-accent/10 blur-3xl rounded-full w-1/2 h-1/2" />
            </div>

            <div className="z-10 relative mx-auto px-6 max-w-7xl">
                <div className="items-center gap-16 grid lg:grid-cols-2">
                    {/* Left content */}
                    <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                        <span className="inline-flex items-center gap-2 bg-muted mb-6 px-4 py-2 border border-border rounded-full font-medium text-[11px] text-primary md:text-xs xl:text-sm">
                            <Plane className="size-4" />
                            Vacation Services
                        </span>

                        <h2 className="mb-6 font-bold text-foreground text-3xl md:text-4xl xl:text-5xl leading-tight">
                            Your Dream Vacation,
                            <span className="block bg-clip-text bg-linear-to-r from-primary to-accent text-transparent">
                                Simplified
                            </span>
                        </h2>

                        <p className="mb-8 text-muted-foreground text-sm md:text-base xl:text-lg leading-relaxed">
                            We don't just book trips—we architect experiences. Every detail,
                            from your flight seat to your hotel view, is meticulously planned
                            for an unforgettable journey.
                        </p>

                        {/* Testimonial */}
                        <div className="bg-card shadow-sm p-4 md:p-5 xl:p-6 border border-border rounded-xl">
                            <div className="flex items-center gap-1 mb-3">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="fill-accent size-4 text-accent" />
                                ))}
                            </div>

                            <p className="mb-4 text-muted-foreground italic">
                                "The level of detail in our travel itinerary was incredible.
                                Everything was seamless—from airport pickup to our hotel check-in."
                            </p>

                            <div className="flex items-center gap-3">
                                <img src="/hr.jpg" alt="Sarah Mitchell Pictures" className="rounded-full size-6 md:size-8 xl:size-10" />
                                <div>
                                    <div className="font-medium text-[11px] text-foreground md:text-xs xl:text-sm">
                                        Sarah Mitchell
                                    </div>
                                    <div className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
                                        Traveled to Bali, Indonesia
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Features */}
                    <div className="gap-4 grid sm:grid-cols-2">
                        {features.map((feature, index) => (
                            <FeatureCard key={feature.title} icon={feature.icon} title={feature.title} description={feature.description} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
