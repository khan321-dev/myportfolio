import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'Startup Founder',
        text: 'Ihtisham delivered an exceptional web application for our startup. The React frontend was stunning and the Firebase backend was rock solid. Highly recommended!',
        rating: 5,
        color: 'from-pink-500 to-rose-500'
    },
    {
        name: 'Ahmed Khan',
        role: 'Small Business Owner',
        text: 'Working with Ihtisham was a great experience. He understood our requirements perfectly and delivered a responsive, modern website ahead of schedule.',
        rating: 5,
        color: 'from-blue-500 to-cyan-500'
    },
    {
        name: 'Emily Chen',
        role: 'Product Manager',
        text: 'Very talented developer with great attention to detail. The animations and UI design exceeded our expectations. Will definitely hire again!',
        rating: 5,
        color: 'from-purple-500 to-violet-500'
    },
    {
        name: 'Michael Brown',
        role: 'E-commerce Client',
        text: 'Ihtisham built our entire online store with Firebase authentication and Firestore. Everything works flawlessly. A true professional!',
        rating: 5,
        color: 'from-amber-500 to-orange-500'
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(() => {
            next();
        }, 8000);
        return () => clearInterval(timer);
    }, [current]);

    const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
    const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

    return (
        <section id="testimonials" className="py-20 lg:py-32 relative overflow-hidden">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-sm font-semibold tracking-widest uppercase">Testimonials</span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-family-poppins)] mt-3 mb-4">
                        What Clients{' '}
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Say</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Glass Card */}
                    <div className="relative glass p-8 sm:p-12 md:p-16 rounded-3xl">
                        <FaQuoteLeft className="text-6xl text-primary/10 absolute top-8 left-8" />

                        <div className="relative z-10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                    className="text-center"
                                >
                                    {/* Avatar Ring */}
                                    <div className="w-24 h-24 mx-auto mb-6 relative">
                                        <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${testimonials[current].color} animate-spin-slow blur-sm opacity-70`} />
                                        <div className="absolute inset-1 bg-dark rounded-full flex items-center justify-center border border-dark-border z-10">
                                            <span className={`text-3xl font-bold bg-gradient-to-r ${testimonials[current].color} bg-clip-text text-transparent`}>
                                                {testimonials[current].name[0]}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Stars */}
                                    <div className="flex justify-center gap-1 mb-6">
                                        {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: i * 0.1 }}
                                            >
                                                <FaStar className="text-yellow-400 text-lg drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Quote */}
                                    <p className="text-xl md:text-2xl text-text-primary leading-relaxed mb-8 italic font-light">
                                        "{testimonials[current].text}"
                                    </p>

                                    {/* Client Info */}
                                    <div className="flex flex-col items-center">
                                        <h4 className="text-xl font-bold text-white font-[family-name:var(--font-family-poppins)]">
                                            {testimonials[current].name}
                                        </h4>
                                        <p className={`text-sm font-medium bg-gradient-to-r ${testimonials[current].color} bg-clip-text text-transparent`}>
                                            {testimonials[current].role}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Navigation Buttons outside card */}
                    <button
                        onClick={prev}
                        className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-text-secondary hover:text-white hover:scale-110 transition-all z-20"
                    >
                        <FaChevronLeft className="text-xl" />
                    </button>
                    <button
                        onClick={next}
                        className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-text-secondary hover:text-white hover:scale-110 transition-all z-20"
                    >
                        <FaChevronRight className="text-xl" />
                    </button>
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-3 mt-10">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary shadow-[0_0_10px_var(--color-primary)]' : 'w-2 bg-dark-border hover:bg-primary/50'
                                }`}
                        />
                    ))}
                </div>
            </div>
            {/* Section Divider */}
            <div className="absolute bottom-0 left-0 w-full section-divider" />
        </section>
    );
}
