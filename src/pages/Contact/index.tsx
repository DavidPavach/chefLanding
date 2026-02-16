/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-fox-toast';

// Schemas and Services
import { zodToMessage } from '@/schemas/helper';
import { contactSchema } from '@/schemas/schemas';
import { sendContactFn } from '@/services/api.service';

// UIs
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Icons
import { Send, Mail, Phone, MapPin, CheckCircle, Loader2, Clock, MessageCircle, HeadphonesIcon } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function Index() {

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    // Functions
    const reset = () => {
        setFormData({
            name: "",
            email: "",
            phone: "",
            service: "",
            message: "",
        });
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const parsed = contactSchema.safeParse(formData);
            if (!parsed.success) {
                toast.error(zodToMessage(parsed.error).toUpperCase());
                return;
            }
            const res = await sendContactFn(parsed.data);
            if (res?.ok) {
                setSubmitted(true);
                toast.success("Message sent successfully! We'll be in touch soon.");
                reset();
                return;
            }
            toast.error("Something went wrong sending your message.");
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
        <div>
            {/* Hero Section */}
            <section className="bg-linear-to-b from-muted to-background px-4 md:px-5 xl:px-6 py-32 pb-12">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <span className="block mb-4 font-medium text-[11px] text-primary md:text-xs xl:text-sm uppercase tracking-widest">
                            Get In Touch
                        </span>
                        <h1 className="mb-6 font-bold text-foreground text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                            Let's Start Your Journey
                        </h1>
                        <p className="mx-auto max-w-2xl text-muted-foreground text-sm md:text-base xl:text-lg">
                            Have questions about our services? Ready to book your next adventure
                            or ship a package? We're here to help.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Content */}
            <section className="px-4 md:px-5 xl:px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="gap-12 grid lg:grid-cols-5">
                        {/* Contact info */}
                        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }} className="space-y-8 lg:col-span-2">
                            <div>
                                <h2 className="mb-6 font-semibold text-foreground text-lg md:text-xl xl:text-2xl">
                                    Contact Information
                                </h2>
                                <p className="mb-8 text-muted-foreground">
                                    Reach out through any of these channels and our team will
                                    respond within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { icon: Mail, label: 'Email', value: 'contact@kjcsolution.net' },
                                    { icon: Phone, label: 'Phone', value: '347 454-6294' },
                                    { icon: MapPin, label: 'Location', value: 'Global Operations Center' }
                                ].map((item, i) => (
                                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + i * 0.1 }} className="flex items-start gap-4">
                                        <div className="bg-muted p-3 rounded-lg">
                                            <item.icon className="size-5 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <div className="mb-1 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                                                {item.label}
                                            </div>
                                            <div className="font-medium text-foreground">
                                                {item.value}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Office Hours */}
                            <div className="pt-8 border-border border-t">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="size-5 text-muted-foreground" />
                                    <h3 className="font-medium text-foreground">Office Hours</h3>
                                </div>
                                <div className="space-y-2 text-[11px] text-muted-foreground md:text-xs xl:text-sm">
                                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                                    <p>Sunday: Closed</p>
                                </div>
                            </div>

                            {/* Quick links */}
                            <div className="pt-8 border-border border-t">
                                <h4 className="mb-4 font-medium text-foreground">Quick Links</h4>
                                <div className="space-y-3">
                                    <a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer"
                                        className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                                        → Track a Package
                                    </a>
                                    <Link to="/vacation"
                                        className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                                        → Book a Vacation
                                    </Link>
                                    <Link to="/services"
                                        className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                                        → View All Services
                                    </Link>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact form */}
                        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }} className="lg:col-span-3">
                            <form onSubmit={handleSubmit} className="space-y-6 bg-background shadow-lg p-4 md:p-6 xl:p-8 border border-border rounded-xl">
                                <div className="gap-6 grid sm:grid-cols-2">
                                    <div>
                                        <label className="block mb-2 text-[11px] text-foreground md:text-xs xl:text-sm">
                                            Full Name <span className='text-destructive'>*</span>
                                        </label>
                                        <Input required
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({ ...formData, name: e.target.value })
                                            } placeholder="John Doe"
                                            className="bg-background border-input focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 text-[11px] text-foreground md:text-xs xl:text-sm">
                                            Email Address <span className='text-destructive'>*</span>
                                        </label>
                                        <Input required type="email" value={formData.email}
                                            onChange={(e) =>
                                                setFormData({ ...formData, email: e.target.value })
                                            } placeholder="john@example.com"
                                            className="bg-background border-input focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground" />
                                    </div>
                                </div>

                                <div className="gap-6 grid sm:grid-cols-2">
                                    <div>
                                        <label className="block mb-2 text-[11px] text-foreground md:text-xs xl:text-sm">
                                            Phone Number
                                        </label>
                                        <Input type="tel" value={formData.phone}
                                            onChange={(e) =>
                                                setFormData({ ...formData, phone: e.target.value })
                                            } placeholder="+1 (555) 000-0000"
                                            className="bg-background border-input focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 text-[11px] text-foreground md:text-xs xl:text-sm">
                                            Service Interest <span className='text-destructive'>*</span>
                                        </label>
                                        <Select
                                            value={formData.service}
                                            onValueChange={(value) => setFormData({ ...formData, service: value })}>
                                            <SelectTrigger className="bg-background border-input w-full text-foreground">
                                                <SelectValue placeholder="Select a service" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="courier">Courier Services</SelectItem>
                                                <SelectItem value="vacation">Vacation Booking</SelectItem>
                                                <SelectItem value="both">Both Services</SelectItem>
                                                <SelectItem value="other">Other Inquiry</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block mb-2 text-[11px] text-foreground md:text-xs xl:text-sm">
                                        Your Message <span className='text-destructive'>*</span>
                                    </label>
                                    <Textarea required value={formData.message}
                                        onChange={(e) =>
                                            setFormData({ ...formData, message: e.target.value })
                                        } placeholder="Tell us about your needs..." rows={5}
                                        className="bg-background border-input focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground resize-none"
                                    />
                                </div>

                                <Button type="submit" disabled={isSubmitting}
                                    className="bg-primary hover:bg-primary/90 py-4 md:py-5 xl:py-6 rounded-lg w-full font-medium text-primary-foreground transition-all">
                                    {submitted ? (
                                        <>
                                            <CheckCircle className="mr-2 size-5" />
                                            Message Sent!
                                        </>
                                    ) : isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 size-5 animate-spin" />
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-2 size-5" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Additional Contact Methods */}
            <section className="bg-muted px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-bold text-foreground text-xl md:text-2xl xl:text-3xl">
                            More Ways to Connect
                        </h2>
                    </div>

                    <div className="gap-8 grid md:grid-cols-3">
                        {[
                            {
                                icon: MessageCircle,
                                title: "Live Chat",
                                description:
                                    "Get instant answers from our support team during business hours.",
                                action: "Start Chat",
                                url: ""
                            },
                            {
                                icon: HeadphonesIcon,
                                title: "Phone Support",
                                description:
                                    "Call us directly for urgent inquiries and immediate assistance.",
                                action: "Call Now",
                                url: `tel:+13474546294`
                            },
                            {
                                icon: Mail,
                                title: "Email Support",
                                description:
                                    "Send us detailed inquiries and we'll respond within 24 hours.",
                                action: "Send Email",
                                url: `mailto:contact@kjcsolution.net?subject=Inquiry&body=I%20am%20writing%20to%20inquire...`
                            }
                        ].map((method, index) => (
                            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-background hover:shadow-lg p-4 md:p-6 xl:p-8 border border-border rounded-xl text-center transition-shadow">
                                <method.icon className="mx-auto mb-4 size-6 md:size-8 xl:size-10 text-primary" />
                                <h3 className="mb-3 font-semibold text-foreground text-base md:text-lg xl:text-xl">
                                    {method.title}
                                </h3>
                                <p className="mb-6 text-muted-foreground">
                                    {method.description}
                                </p>
                                <a href={method.url} className="w-full">
                                    {method.action}
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
