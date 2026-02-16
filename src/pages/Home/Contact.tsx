/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-fox-toast";
import { Link } from "@tanstack/react-router";
import axios from "axios";

// Schemas and Services
import { contactSchema } from "@/schemas/schemas";
import { sendContactFn } from "@/services/api.service";
import { zodToMessage } from "@/schemas/helper";

// UIs
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Icons
import { Send, Mail, Phone, MapPin, CheckCircle, Loader2 } from "lucide-react";

export default function ContactSection() {

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
    });

    const updateField = (key: keyof typeof formData, value: string) =>
        setFormData((prev) => ({ ...prev, [key]: value }));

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
        <section id="contact" className="relative py-20 overflow-hidden">
            {/* Accent glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="bottom-0 left-1/2 absolute bg-primary/10 blur-3xl rounded-full w-250 h-125 -translate-x-1/2" />
            </div>

            <div className="z-10 relative mx-auto px-4 md:px-5 xl:px-6 max-w-7xl">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center">
                    <span className="block mb-4 font-medium text-[11px] text-primary md:text-xs xl:text-sm uppercase tracking-widest">
                        Get In Touch
                    </span>
                    <h2 className="mb-6 font-bold text-foreground text-3xl md:text-4xl xl:text-5xl">
                        Let&apos;s Start Your Journey
                    </h2>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        Have questions about our services? Ready to book your next adventure
                        or ship a package? We&apos;re here to help.
                    </p>
                </motion.div>

                <div className="gap-12 grid lg:grid-cols-5">
                    {/* Contact info */}
                    <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8 lg:col-span-2">
                        <div>
                            <h3 className="mb-6 font-semibold text-foreground text-lg md:text-xl xl:text-2xl">
                                Contact Information
                            </h3>
                            <p className="text-muted-foreground">
                                Reach out through any of these channels and our team will respond
                                within 24 hours.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { icon: Mail, label: "Email", value: "contact@kjcsolution.net" },
                                { icon: Phone, label: "Phone", value: "347 454-6294" },
                                {
                                    icon: MapPin,
                                    label: "Location",
                                    value: "Global Operations Center",
                                },
                            ].map((item, i) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-start gap-4">
                                    <div className="bg-muted p-3 border border-border rounded-lg">
                                        <item.icon className="size-5 text-primary" />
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

                        {/* Quick links */}
                        <div className="pt-8 border-border border-t">
                            <h4 className="mb-4 font-medium text-foreground">Quick Links</h4>
                            <div className="space-y-3 text-[11px] md:text-xs xl:text-sm">
                                <a href="https://courier.kjcsolution.net" target="_blank" rel="noopener noreferrer"
                                    className="block text-muted-foreground hover:text-primary transition">
                                    → Track a Package
                                </a>
                                <Link to="/vacation" className="block text-muted-foreground hover:text-primary transition">
                                    → Book a Vacation
                                </Link>
                                <Link to="/services" className="block text-muted-foreground hover:text-primary transition">
                                    → View All Services
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="space-y-6 bg-card shadow-lg p-4 md:p-6 xl:p-8 border border-border rounded-xl">
                            <div className="gap-6 grid sm:grid-cols-2">
                                <Input required placeholder="John Doe" value={formData.name} onChange={(e) => updateField("name", e.target.value)} />
                                <Input required type="email" placeholder="JohnDoe@gmail.com" value={formData.email} onChange={(e) => updateField("email", e.target.value)}
                                />
                            </div>

                            <div className="gap-6 grid sm:grid-cols-2">
                                <Input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => updateField("phone", e.target.value)} />
                                <Select value={formData.service} onValueChange={(v) => updateField("service", v)}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select a Service" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="courier">Courier Services</SelectItem>
                                        <SelectItem value="vacation">Vacation Booking</SelectItem>
                                        <SelectItem value="both">Both Services</SelectItem>
                                        <SelectItem value="other">Other Inquiry</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Textarea required rows={5} placeholder="Tell us about your needs..." value={formData.message}
                                onChange={(e) => updateField("message", e.target.value)} className="resize-none" />

                            <Button type="submit" disabled={isSubmitting} className="py-6 w-full cursor-pointer">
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
    );
}
