import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaArrowUp } from 'react-icons/fa';

const footerLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Services', to: 'services' },
    { name: 'Contact', to: 'contact' },
];

const socials = [
    { icon: FaGithub, href: 'https://github.com' },
    { icon: FaLinkedin, href: 'https://linkedin.com' },
    { icon: FaTwitter, href: 'https://twitter.com' },
];

export default function Footer() {
    return (
        <footer className="relative bg-dark-light/50 pt-20 pb-10 overflow-hidden">
            {/* Gradient Top Border */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-12 gap-12 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-4">
                        <Link to="hero" smooth duration={500} className="cursor-pointer inline-block mb-4">
                            <span className="text-3xl font-bold font-[family-name:var(--font-family-poppins)]">
                                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                    &lt;Ihtisham /&gt;
                                </span>
                            </span>
                        </Link>
                        <p className="text-text-muted leading-relaxed mb-6">
                            Crafting digital experiences with passion and precision.
                            Specialized in building modern, responsive websites and applications.
                        </p>
                        <div className="flex gap-4">
                            {socials.map(({ icon: Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-text-secondary hover:text-white hover:bg-primary hover:border-primary transition-all duration-300"
                                >
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-4 md:col-start-6">
                        <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-family-poppins)]">Quick Links</h4>
                        <ul className="space-y-3">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.to}
                                        smooth
                                        duration={500}
                                        offset={-80}
                                        className="text-text-muted hover:text-primary transition-colors cursor-pointer flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover:bg-primary transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Back to Top */}
                    <div className="md:col-span-3">
                        <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-family-poppins)]">Navigate</h4>
                        <Link
                            to="hero"
                            smooth
                            duration={800}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-dark-card border border-dark-border hover:border-primary/50 hover:bg-dark-light transition-all cursor-pointer group"
                        >
                            <span className="text-sm font-medium text-text-secondary group-hover:text-white">Back to Top</span>
                            <FaArrowUp className="text-primary group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-dark-border/50 text-center">
                    <p className="text-text-muted text-sm flex items-center justify-center gap-1.5">
                        © {new Date().getFullYear()} Ihtisham. Made with{' '}
                        <FaHeart className="text-red-500 animate-pulse" /> using React & Tailwind.
                    </p>
                </div>
            </div>
        </footer>
    );
}
