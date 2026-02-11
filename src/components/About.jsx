import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiDownload } from 'react-icons/hi';

const stats = [
    { label: 'Years Experience', value: '1+' },
    { label: 'Projects Completed', value: '15+' },
    { label: 'Happy Clients', value: '10+' },
];

export default function About() {
    return (
        <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Image/Avatar Area */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        {/* Animated Gradient Ring */}
                        <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto lg:mx-0">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent animate-[spin-slow_10s_linear_infinite] blur-md opacity-60" />
                            {/* Inner Circle Background */}
                            <div className="absolute inset-1 rounded-full bg-dark-card border border-dark-border z-10 flex items-center justify-center overflow-hidden">
                                {/* Placeholder Avatar - Replacing simple letter with a stylish gradient abstract or place for real image */}
                                <div className="w-full h-full bg-gradient-to-br from-dark-light to-dark flex items-center justify-center text-8xl font-bold font-[family-name:var(--font-family-poppins)] text-dark-border/30 select-none">
                                    <span className="bg-gradient-to-br from-primary/20 to-secondary/20 bg-clip-text text-transparent">Me</span>
                                </div>
                            </div>
                        </div>

                        {/* Floating Tech Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="absolute -bottom-6 right-10 lg:right-20 glass p-4 rounded-xl z-20"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-2xl">
                                    ⚛️
                                </div>
                                <div>
                                    <p className="text-xs text-text-muted">Specialized in</p>
                                    <p className="font-bold text-white">React & Firebase</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-2 block">About Me</span>
                        <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-family-poppins)] mb-6">
                            Building <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Digital Experiences</span> that matter.
                        </h2>

                        <p className="text-text-secondary text-lg leading-relaxed mb-6">
                            I'm <span className="text-white font-medium">Ihtisham</span>, a passionate frontend developer based in Pakistan.
                            My journey began with curiosity and evolved into a career of crafting pixel-perfect interfaces.
                        </p>

                        <p className="text-text-secondary text-base leading-relaxed mb-8">
                            I specialize in the <span className="text-primary-light">React ecosystem</span> and <span className="text-secondary">Firebase</span> backend services.
                            Whether it's a sleek landing page or a complex dashboard, I focus on performance, accessibility, and clean code.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-6 mb-10">
                            {stats.map((stat, i) => (
                                <div key={i} className="text-center sm:text-left">
                                    <h3 className="text-3xl font-bold text-white mb-1 font-[family-name:var(--font-family-poppins)]">
                                        {stat.value}
                                    </h3>
                                    <p className="text-sm text-text-muted">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="contact"
                                smooth
                                duration={500}
                                className="px-8 py-3 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all duration-300 font-medium cursor-pointer"
                            >
                                Let's Talk
                            </Link>

                            <a href="#" className="flex items-center gap-2 px-6 py-3 text-text-secondary hover:text-white transition-colors group">
                                <HiDownload className="group-hover:translate-y-1 transition-transform" />
                                <span>Download Resume</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
            {/* Section Divider */}
            <div className="absolute bottom-0 left-0 w-full section-divider" />
        </section>
    );
}
