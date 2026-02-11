import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { HiArrowDown, HiDownload } from 'react-icons/hi';

const roles = ['Frontend Developer', 'Firebase Specialist', 'React Developer', 'UI/UX Enthusiast'];

// Floating particles for background
const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.3 + 0.1,
}));

// Floating code snippets
const codeSnippets = [
    { text: '<React />', x: '10%', y: '20%', delay: 0 },
    { text: 'useState()', x: '78%', y: '15%', delay: 2 },
    { text: 'firebase.init()', x: '85%', y: '70%', delay: 4 },
    { text: 'tailwind.css', x: '5%', y: '75%', delay: 1 },
    { text: '{ ...props }', x: '70%', y: '45%', delay: 3 },
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [typing, setTyping] = useState(true);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;

        if (typing) {
            if (displayed.length < currentRole.length) {
                timeout = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length + 1)), 80);
            } else {
                timeout = setTimeout(() => setTyping(false), 2000);
            }
        } else {
            if (displayed.length > 0) {
                timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
            } else {
                setRoleIndex((prev) => (prev + 1) % roles.length);
                setTyping(true);
            }
        }

        return () => clearTimeout(timeout);
    }, [displayed, typing, roleIndex]);

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Mesh Gradient Background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/12 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[150px]" />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[100px]" style={{ animation: 'float 8s ease-in-out infinite' }} />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/8 rounded-full blur-[80px]" style={{ animation: 'floatSlow 12s ease-in-out infinite' }} />

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(99,102,241,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.4) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px',
                    }}
                />

                {/* Radial gradient from center */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_20%,_var(--color-dark)_80%)]" />
            </div>

            {/* Floating Particles */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-primary/30"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [p.opacity, p.opacity * 2, p.opacity],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Floating Code Snippets */}
            {codeSnippets.map((snippet) => (
                <motion.span
                    key={snippet.text}
                    className="absolute hidden lg:block text-xs font-mono text-primary/15 select-none whitespace-nowrap"
                    style={{ left: snippet.x, top: snippet.y }}
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, delay: snippet.delay, ease: 'easeInOut' }}
                >
                    {snippet.text}
                </motion.span>
            ))}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/8 border border-primary/15 text-primary-light text-sm mb-8 backdrop-blur-sm"
                >
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                    </span>
                    Available for freelance work
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-family-poppins)] leading-tight mb-6"
                >
                    <span className="text-white">Hi, I'm </span>
                    <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        Ihtisham
                    </span>
                </motion.h1>

                {/* Typing Effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-xl sm:text-2xl md:text-3xl text-text-secondary mb-8 h-10"
                >
                    <span>{displayed}</span>
                    <span className="text-primary animate-pulse">|</span>
                </motion.div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="text-text-secondary text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    I craft beautiful, responsive web applications with modern technologies.
                    Specializing in <span className="text-primary-light font-medium">React</span> frontends and{' '}
                    <span className="text-secondary font-medium">Firebase</span> backends to bring your ideas to life.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <Link
                        to="projects"
                        smooth
                        duration={500}
                        className="group btn-shimmer px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 cursor-pointer hover:scale-105 flex items-center gap-2"
                    >
                        View My Work
                        <HiArrowDown className="group-hover:translate-y-1 transition-transform" />
                    </Link>
                    <a
                        href="#"
                        className="px-8 py-4 rounded-full border border-dark-border text-white font-semibold text-lg hover:bg-white/5 hover:border-primary/40 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
                    >
                        <HiDownload />
                        Download CV
                    </a>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="flex items-center justify-center gap-4"
                >
                    {[
                        { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
                        { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                        { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
                    ].map(({ icon: Icon, href, label }) => (
                        <motion.a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.15, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full border border-dark-border flex items-center justify-center text-text-secondary hover:text-white hover:border-primary hover:bg-primary/10 transition-all duration-300 backdrop-blur-sm"
                        >
                            <Icon className="text-xl" />
                        </motion.a>
                    ))}
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <Link to="about" smooth duration={500} className="cursor-pointer">
                    <div className="w-6 h-10 border-2 border-text-muted/50 rounded-full flex justify-center p-1">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                            className="w-1.5 h-1.5 bg-primary rounded-full"
                        />
                    </div>
                </Link>
            </motion.div>

            {/* Section Divider */}
            <div className="absolute bottom-0 left-0 w-full section-divider" />
        </section>
    );
}
