import { motion } from 'framer-motion';
import { FaCode, FaServer, FaMobileAlt, FaPalette } from 'react-icons/fa';

const services = [
    {
        title: 'Frontend Development',
        description: 'Building responsive, high-performance web applications using React.js and modern JavaScript frameworks.',
        icon: FaCode,
        color: 'from-blue-500 to-cyan-500'
    },
    {
        title: 'Backend Integration',
        description: 'Robust backend solutions using Firebase, ensuring secure authentication and real-time data synchronization.',
        icon: FaServer,
        color: 'from-purple-500 to-pink-500'
    },
    {
        title: 'Responsive Design',
        description: 'Creating fluid layouts that adapt perfectly to smartphones, tablets, and desktop computers.',
        icon: FaMobileAlt,
        color: 'from-amber-500 to-orange-500'
    },
    {
        title: 'UI/UX Design Implementation',
        description: 'Translating design mockups into pixel-perfect, interactive code with attention to detail.',
        icon: FaPalette,
        color: 'from-emerald-500 to-teal-500'
    }
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-dark-light/50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-primary text-sm font-semibold tracking-widest uppercase">What I Do</span>
                    <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-family-poppins)] mt-3">
                        My <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="relative bg-dark-card border border-dark-border p-8 rounded-2xl group overflow-hidden"
                            >
                                {/* Top Gradient Border */}
                                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />

                                {/* Background Glow */}
                                <div className={`absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br ${service.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />

                                <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.color} text-white shadow-lg`}>
                                    <Icon className="text-2xl" />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 font-[family-name:var(--font-family-poppins)]">
                                    {service.title}
                                </h3>
                                <p className="text-text-secondary text-sm leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            {/* Section Divider */}
            <div className="absolute bottom-0 left-0 w-full section-divider" />
        </section>
    );
}
