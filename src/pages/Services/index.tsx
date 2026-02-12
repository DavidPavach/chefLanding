import { motion } from 'framer-motion';

// Icons
import { Package, Plane, ArrowUpRight, Globe, Shield, Clock, MapPin, type LucideIcon } from 'lucide-react';
import { Link } from '@tanstack/react-router';

type ServiceProps = {
    icon: LucideIcon,
    title: string;
    description: string;
    features: string[];
    href: string;
    delay: number
}

const ServiceCard = ({ icon: Icon, title, description, features, href, delay }: ServiceProps) => {

    const isExternal = href.startsWith('http');

    return (
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay }} className="group relative">
            <div className="relative hover:shadow-xl p-6 md:p-8 xl:p-10 border border-border rounded-2xl h-full transition-all duration-300">
                <div className="inline-flex bg-muted mb-6 p-4 rounded-xl">
                    <Icon className="size-7 text-muted-foreground" />
                </div>

                <h3 className="mb-4 font-semibold text-foreground text-xl md:text-2xl xl:text-3xl">
                    {title}
                </h3>

                <p className="mb-8 text-muted-foreground leading-relaxed">
                    {description}
                </p>

                <ul className="space-y-3 mb-8">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-foreground">
                            <div className="bg-primary rounded-full size-1.5" />
                            {feature}
                        </li>
                    ))}
                </ul>

                {isExternal ? (
                    <motion.a href={href} target="_blank" rel="noopener noreferrer" whileHover={{ x: 5 }}
                        className="inline-flex items-center gap-2 font-medium text-[11px] text-primary hover:text-primary/90 md:text-xs xl:text-sm" >
                        Learn More
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </motion.a>
                ) : (
                    <motion.div whileHover={{ x: 5 }}>
                        <Link to={href} className="inline-flex items-center gap-2 font-medium text-[11px] text-primary hover:text-primary/90 md:text-xs xl:text-sm">
                            Learn More
                            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default function Services() {
    return (
        <main>
            {/* Hero Section */}
            <section className="bg-linear-to-b from-muted to-background px-6 py-32">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <span className="block mb-4 font-medium text-[11px] text-primary md:text-xs xl:text-sm uppercase tracking-widest">
                            Our Services
                        </span>

                        <h1 className="mb-6 font-bold text-foreground text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                            Two Worlds. One Platform.
                        </h1>

                        <p className="mx-auto max-w-2xl text-muted-foreground text-sm md:text-base xl:text-lg">
                            Whether you're shipping packages worldwide or planning your dream vacation,
                            we've got you covered with seamless, reliable solutions.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="gap-8 grid lg:grid-cols-2">
                        <ServiceCard icon={Package} title="Courier Services"
                            description="Fast, reliable delivery solutions for packages of all sizes. From documents to freight, we handle it all."
                            features={[
                                'Express & standard shipping options',
                                'Real-time tracking & notifications',
                                'Secure handling & insurance',
                                'Global network in 150+ countries',
                                'Flexible pickup & delivery'
                            ]} href="https://courier.kjcsolution.net" delay={0} />

                        <ServiceCard
                            icon={Plane}
                            title="Vacation Services"
                            description="Curated travel experiences designed for the modern explorer. Flights, hotels, and complete itineraries—all in one place."
                            features={[
                                'Flight bookings worldwide',
                                'Premium hotel & Airbnb reservations',
                                'Custom travel itineraries',
                                'Group & family packages',
                                'Dedicated travel concierge'
                            ]}
                            href="/vacation"
                            delay={0.2}
                        />
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-muted px-4 md:px-5 xl:px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-bold text-foreground text-2xl md:text-3xl cl:text-4xl">
                            Trusted by Thousands Worldwide
                        </h2>
                        <p className="text-muted-foreground text-sm md:text-base xl:text-lg">
                            Our commitment to excellence is reflected in our numbers
                        </p>
                    </div>

                    <div className="gap-8 grid grid-cols-2 md:grid-cols-4">
                        {[
                            { icon: Globe, value: '150+', label: 'Countries Served' },
                            { icon: Package, value: '2M+', label: 'Packages Delivered' },
                            { icon: Plane, value: '50K+', label: 'Trips Booked' },
                            { icon: Shield, value: '99.9%', label: 'Satisfaction Rate' }
                        ].map((stat, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                                <stat.icon className="mx-auto mb-3 size-6 text-muted-foreground" />
                                <div className="mb-1 font-bold text-foreground text-2xl md:text-3xl xl:text-4xl">
                                    {stat.value}
                                </div>
                                <div className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-bold text-foreground text-2xl md:text-3xl xl:text-4xl">
                            Why Choose KJC Solutions?
                        </h2>
                    </div>

                    <div className="gap-8 grid md:grid-cols-3">
                        {[
                            {
                                icon: Clock,
                                title: 'Speed & Reliability',
                                description:
                                    'Fast delivery and confirmed bookings with real-time updates every step of the way.'
                            },
                            {
                                icon: Shield,
                                title: 'Secure & Insured',
                                description:
                                    'Complete protection for your packages and bookings with comprehensive insurance coverage.'
                            },
                            {
                                icon: MapPin,
                                title: 'Global Reach',
                                description:
                                    'Worldwide network spanning 150+ countries for both shipping and travel services.'
                            }
                        ].map((feature, index) => (
                            <motion.div key={index} initial={{ opacity: 0, y: 30 }}  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }} className="bg-muted hover:shadow-lg p-4 md:p-6 xl:p-8 rounded-xl transition-shadow">
                                <feature.icon className="mb-4 size-8 text-primary" />
                                <h3 className="mb-3 font-semibold text-foreground text-base md:text-lg xl:text-xl">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-foreground px-6 py-20 text-primary-foreground">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="mb-6 font-bold text-2xl md:text-3xl xl:text-4xl">
                        Ready to Get Started?
                    </h2>
                    <p className="mb-8 text-primary-foreground/90 text-sm md:text-base xl:text-lg">
                        Contact us today to learn more about our services and how we can help you.
                    </p>
                    <Link to="/contact" className="inline-block bg-background hover:bg-muted px-8 py-4 rounded-lg font-semibold text-foreground transition-colors">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </main>
    );
}
