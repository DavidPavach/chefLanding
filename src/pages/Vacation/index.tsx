/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-fox-toast';
import axios from 'axios';

// UIs
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

// Schemas and Services
import { vacationSchema } from '@/schemas/schemas';
import { zodToMessage } from '@/schemas/helper';
import { sendVacationFn } from '@/services/api.service';

// Icons
import { MapPin, Calendar, Users, Search, Star, Plane, Send, CheckCircle, Loader2 } from 'lucide-react';

const destinations = [
    {
        id: 1,
        name: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
        price: "From $1,299",
        rating: 4.9,
        type: "Island Paradise"
    },
    {
        id: 2,
        name: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
        price: "From $899",
        rating: 4.8,
        type: "Tropical Escape"
    },
    {
        id: 3,
        name: "Paris, France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
        price: "From $1,499",
        rating: 4.9,
        type: "City Break"
    },
    {
        id: 4,
        name: "Tokyo, Japan",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
        price: "From $1,399",
        rating: 4.8,
        type: "Cultural Experience"
    },
    {
        id: 5,
        name: "Maldives",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
        price: "From $1,799",
        rating: 5.0,
        type: "Luxury Resort"
    },
    {
        id: 6,
        name: "Dubai, UAE",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
        price: "From $999",
        rating: 4.7,
        type: "Modern Luxury"
    }
];

const accommodations = [
    {
        id: 1,
        name: "Luxury Villa with Ocean View",
        location: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
        price: "$450/night",
        rating: 4.9,
        guests: 4
    },
    {
        id: 2,
        name: "Modern Downtown Apartment",
        location: "Paris, France",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
        price: "$280/night",
        rating: 4.8,
        guests: 2
    },
    {
        id: 3,
        name: "Beachfront Resort Suite",
        location: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
        price: "$320/night",
        rating: 4.9,
        guests: 3
    },
    {
        id: 4,
        name: "Penthouse with City View",
        location: "Tokyo, Japan",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        price: "$380/night",
        rating: 4.7,
        guests: 4
    }
];

export default function Index() {

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        fullName: '',
        dateOfBirth: '',
        email: '',
        phone: '',
        arrivalCity: '',
        departureDate: '',
        returnDate: '',
        numberOfGuests: '1',
        additionalInfo: ''
    });

    const reset = () => {
        setFormData({
            fullName: "",
            email: "",
            arrivalCity: "",
            phone: "",
            dateOfBirth: "",
            departureDate: "",
            returnDate: "",
            numberOfGuests: "1",
            additionalInfo: "",
        });
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const parsed = vacationSchema.safeParse(formData);
            if (!parsed.success) {
                toast.error(zodToMessage(parsed.error).toUpperCase());
                return;
            }
            const res = await sendVacationFn(parsed.data);
            if (res?.ok) {
                setSubmitted(true);
                toast.success("Vacation request sent successfully!");
                reset()
                return;
            }
            toast.error("Something went wrong sending your request.");
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                const apiMsg =
                    (err.response?.data as any)?.error?.message ||
                    (err.response?.data as any)?.error ||
                    err.message;
                toast.error(typeof apiMsg === "string" ? apiMsg : "Failed to send. Please try again.");
                return;
            }
            toast.error("Unexpected error. Please try again.");
        } finally {
            setSubmitted(false);
            setIsSubmitting(false);
        }
    };

    return (
        <main>
            {/* Hero Section */}
            <section className="relative mt-20 h-[70vh] overflow-hidden">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80" alt="Travel" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/60" />
                </div>

                <div className="z-10 relative flex justify-center items-center px-6 h-full text-center">
                    <div className="max-w-4xl">
                        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                            className="mb-6 font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                            Your Next Adventure Awaits
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
                            className="mb-8 text-base md:text-lg xl:text-xl">
                            Book flights and accommodations in one place. Experience the world with ease.
                        </motion.p>

                        {/* Quick Search */}
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
                            className="bg-card shadow-2xl mx-auto p-4 md:p-5 xl:p-6 rounded-xl max-w-4xl">
                            <div className="gap-4 grid md:grid-cols-4">
                                <div className="relative">
                                    <MapPin className="top-1/2 left-3 absolute size-5 text-muted-foreground -translate-y-1/2" />
                                    <Input placeholder="Where to?" className="pl-10 border-border h-12" />
                                </div>
                                <div className="relative">
                                    <Calendar className="top-1/2 left-3 absolute size-5 text-muted-foreground -translate-y-1/2" />
                                    <Input type="date" className="pl-10 border-border h-12" />
                                </div>
                                <div className="relative">
                                    <Users className="top-1/2 left-3 absolute size-5 text-muted-foreground -translate-y-1/2" />
                                    <Input placeholder="Guests" type="number" className="pl-10 border-border h-12" />
                                </div>
                                <Button className="bg-primary hover:bg-primary/90 h-12 text-primary-foreground cursor-pointer">
                                    <Search className="mr-2 size-5" />
                                    Search
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Popular Destinations */}
            <section className="bg-muted px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-bold text-2xl md:text-3xl xl:text-4xl">Popular Destinations</h2>
                        <p className="text-muted-foreground text-lg">Discover amazing places around the world</p>
                    </div>

                    <div className="gap-8 grid md:grid-cols-2 lg:grid-cols-3">
                        {destinations.map((dest, index) => (
                            <motion.div key={dest.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group cursor-pointer">
                                <div className="relative mb-4 rounded-2xl h-80 overflow-hidden">
                                    <img src={dest.image} alt={dest.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200" />
                                    <div className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent" />
                                    <div className="top-4 right-4 absolute bg-accent px-3 py-1 rounded-full font-medium text-[11px] md:text-xs xl:text-sm">
                                        {dest.type}
                                    </div>
                                    <div className="right-4 bottom-4 left-4 absolute">
                                        <h3 className="mb-2 font-bold text-lg md:text-xl xl:text-2xl">{dest.name}</h3>
                                        <div className="flex justify-between items-center">
                                            <span className="font-semibold text-primary/90 text-sm md:text-base xl:text-lg">{dest.price}</span>
                                            <div className="flex items-center gap-1 bg-primary/20 backdrop-blur-sm px-2 py-1 rounded-full">
                                                <Star className="fill-yellow-400 size-4 text-yellow-400" />
                                                <span className="font-medium text-[11px] md:text-xs xl:text-sm">{dest.rating}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accommodations */}
            <section className="px-4 md:px-5 xl:px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-bold text-2xl md:text-3xl xl:text-4xl">Featured Accommodations</h2>
                        <p className="text-muted-foreground text-sm md:text-base xl:text-lg">Handpicked stays for your perfect vacation</p>
                    </div>

                    <div className="gap-6 grid md:grid-cols-2 lg:grid-cols-4">
                        {accommodations.map((acc, index) => (
                            <motion.div key={acc.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group cursor-pointer">
                                <div className="relative mb-3 rounded-xl h-64 overflow-hidden">
                                    <img src={acc.image} alt={acc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <h3 className="mb-1 font-semibold">{acc.name}</h3>
                                        <p className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">{acc.location}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="fill-accent size-4 text-accent" />
                                        <span className="font-medium text-[11px] md:text-xs xl:text-sm">{acc.rating}</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold">{acc.price}</span>
                                    <span className="text-[11px] text-muted-foreground md:text-xs xl:text-sm">{acc.guests} guests</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Booking Form */}
            <section id="booking" className="px-4 md:px-5 xl:px-6 py-20">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-12 text-center">
                        <Plane className="mx-auto mb-4 size-8 xl:size-12 text-blue-600 md:Size-10" />
                        <h2 className="mb-4 font-bold text-2xl md:text-3xl xl:text-4xl">Book Your Journey</h2>
                        <p className="text-muted-foreground text-sm md:text-base xl:text-lg">Fill out the form below and we'll help plan your perfect vacation</p>
                    </div>

                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="shadow-lg p-4 md:p-6 xl:p-8 rounded-2xl">
                        {submitted ? (
                            <div className="py-12 text-center">
                                <CheckCircle className="mx-auto mb-4 size-16 text-green-600" />
                                <h3 className="mb-2 font-bold text-lg md:text-xl xl:text-2xl">Booking Request Received!</h3>
                                <p className="text-muted-foreground">We'll contact you shortly with your travel details.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Personal Information */}
                                <div>
                                    <h3 className="mb-4 font-semibold text-sm md:text-base xl:text-lg">Personal Information</h3>
                                    <div className="gap-6 grid md:grid-cols-2">
                                        <div>
                                            <Label htmlFor="fullName">Full Name <span className='text-destructive'>*</span></Label>
                                            <Input id="fullName" required value={formData.fullName} className="mt-1.5"
                                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="John Doe" />
                                        </div>
                                        <div>
                                            <Label htmlFor="dateOfBirth">Date of Birth <span className='text-destructive'>*</span></Label>
                                            <Input id="dateOfBirth" type="date" required value={formData.dateOfBirth} className="mt-1.5"
                                                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })} />
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Information */}
                                <div>
                                    <h3 className="mb-4 font-semibold text-sm md:text-base xl:text-lg">Contact Information</h3>
                                    <div className="gap-6 grid md:grid-cols-2">
                                        <div>
                                            <Label htmlFor="email">Email Address <span className='text-destructive'>*</span></Label>
                                            <Input id="email" type="email" required value={formData.email} className="mt-1.5"
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" />
                                        </div>
                                        <div>
                                            <Label htmlFor="phone">Phone Number <span className='text-destructive'>*</span></Label>
                                            <Input id="phone" type="tel" required value={formData.phone} className="mt-1.5"
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
                                        </div>
                                    </div>
                                </div>

                                {/* Travel Details */}
                                <div>
                                    <h3 className="mb-4 font-semibold text-sm md:text-base xl:text-lg">Travel Details</h3>
                                    <div className="gap-6 grid md:grid-cols-2">
                                        <div>
                                            <Label htmlFor="arrivalCity">Arrival City <span className='text-destructive'>*</span></Label>
                                            <Input id="arrivalCity" required value={formData.arrivalCity} className="mt-1.5"
                                                onChange={(e) => setFormData({ ...formData, arrivalCity: e.target.value })} placeholder="e.g., Paris, France" />
                                        </div>
                                        <div>
                                            <Label htmlFor="numberOfGuests">Number of Guests <span className='text-destructive'>*</span></Label>
                                            <Input id="numberOfGuests" type="number" min="1" required value={formData.numberOfGuests} className="mt-1.5"
                                                onChange={(e) => setFormData({ ...formData, numberOfGuests: e.target.value })} placeholder="2" />
                                        </div>
                                        <div>
                                            <Label htmlFor="departureDate">Departure Date <span className='text-destructive'>*</span></Label>
                                            <Input id="departureDate" type="date" required value={formData.departureDate}
                                                onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })} className="mt-1.5" />
                                        </div>
                                        <div>
                                            <Label htmlFor="returnDate">Return Date <span className='text-destructive'>*</span></Label>
                                            <Input id="returnDate" type="date" required value={formData.returnDate}
                                                onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })} className="mt-1.5" />
                                        </div>
                                    </div>
                                </div>

                                {/* Additional Information */}
                                <div>
                                    <Label htmlFor="additionalInfo">Additional Information</Label>
                                    <Textarea id="additionalInfo" value={formData.additionalInfo} rows={4} className="mt-1.5"
                                        onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                                        placeholder="Any special requests or preferences?" />
                                </div>

                                <Button type="submit" className="bg-primary w-full h-12 font-semibold cursor-pointer">
                                    {submitted ? (
                                        <>
                                            <CheckCircle className="mr-2 size-5" />
                                            Request Sent!
                                        </>
                                    ) : isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 size-5 animate-spin" />
                                            Submitting…
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-2 size-5" />
                                            Submit Booking Request
                                        </>
                                    )}
                                </Button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-secondary px-6 py-20 text-secondary-foreground">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-bold text-2xl md:text-3xl xl:text-4xl">Why Book With Us?</h2>
                    </div>

                    <div className="gap-8 grid md:grid-cols-3">
                        {[
                            {
                                title: "Best Price Guarantee",
                                description: "We match prices and offer exclusive deals you won't find anywhere else.",
                                icon: "💰"
                            },
                            {
                                title: "24/7 Support",
                                description: "Our travel experts are always here to help you plan and book your perfect trip.",
                                icon: "🎧"
                            },
                            {
                                title: "Flexible Booking",
                                description: "Free cancellation on most bookings. Change your plans with confidence.",
                                icon: "✨"
                            }
                        ].map((feature, index) => (
                            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="p-4 md:p-5 xl:p-6 text-center">
                                <div className="mb-4 text-3xl md:text-4xl xl:text-5xl">{feature.icon}</div>
                                <h3 className="mb-2 font-semibold text-base md:text-lg xl:text-xl">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}