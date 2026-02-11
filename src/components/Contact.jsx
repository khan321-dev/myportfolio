import { motion } from 'framer-motion';
import { FaPaperPlane, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
    return (
        <section id="contact" className="min-h-[80vh] flex items-center py-24 lg:py-32 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-13 items-start">
                    {/* Left: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-2 block">Get in Touch</span>
                        <h2 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-family-poppins)] mb-6">
                            Let’s Work <br />
                            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Together.</span>
                        </h2>
                        <p className="text-text-secondary text-lg mb-10 max-w-md">
                            Have a project in mind? I’m available for freelance work and open to new opportunities. Tel me about your idea!
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: FaMapMarkerAlt, title: 'Location', value: 'Pakistan', href: null },
                                { icon: FaEnvelope, title: 'Email', value: 'ihtishamalam352@gmail.com', href: 'mailto:ihtishamalam352@gmail.com' },
                                { icon: FaPhoneAlt, title: 'Phone', value: '+92 341 4681447', href: 'tel:+923414681447' },
                                { icon: FaWhatsapp, title: 'WhatsApp', value: 'Chat on WhatsApp', href: 'https://wa.me/923414681447' },
                            ].map((item, index) => {
                                const Icon = item.icon;
                                const Wrapper = item.href ? 'a' : 'div';
                                const wrapperProps = item.href ? {
                                    href: item.href,
                                    target: item.title === 'WhatsApp' ? '_blank' : '_self',
                                    rel: item.title === 'WhatsApp' ? 'noopener noreferrer' : '',
                                } : {};

                                return (
                                    <Wrapper
                                        key={index}
                                        {...wrapperProps}
                                        className={`flex items-center gap-4 group ${item.href ? 'cursor-pointer' : 'cursor-default transition-transform hover:translate-x-1'}`}
                                    >
                                        <div className="w-12 h-12 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shrink-0">
                                            <Icon />
                                        </div>
                                        <div>
                                            <p className="text-sm text-text-muted font-medium mb-0.5">{item.title}</p>
                                            <p className={`text-white font-semibold transition-colors ${item.href ? 'group-hover:text-primary group-hover:underline' : ''}`}>
                                                {item.value}
                                            </p>
                                        </div>
                                    </Wrapper>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass p-8 sm:p-10 rounded-3xl relative overflow-hidden"
                    >
                        {/* Form Background Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />

                        <form className="space-y-6 p-10 ">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-secondary ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-dark/50 border border-dark-border rounded-xl px-5 py-4 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-text-muted/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-secondary ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-dark/50 border border-dark-border rounded-xl px-5 py-4 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-text-muted/50"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary ml-1">Subject</label>
                                <input
                                    type="text"
                                    placeholder="Project Inquiry"
                                    className="w-full bg-dark/50 border border-dark-border rounded-xl px-5 py-4 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-text-muted/50"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary ml-1">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Tell me about your project..."
                                    className="w-full bg-dark/50 border border-dark-border rounded-xl px-5 py-4 text-white focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all resize-none placeholder:text-text-muted/50"
                                />
                            </div>

                            <button type="submit" className="w-full btn-shimmer bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                                Send Message
                                <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
