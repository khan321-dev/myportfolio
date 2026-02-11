import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        id: 1,
        title: 'E-Commerce Dashboard',
        description: 'Complete admin dashboard for managing products, orders, and analytics with real-time data visualization.',
        tags: ['React', 'Firebase', 'Chart.js'],
        category: 'fullstack',
        gradient: 'from-blue-600 to-cyan-500',
        icon: '🛍️'
    },
    {
        id: 2,
        title: 'Social Media App',
        description: 'Real-time social platform featuring stories, posts, likes, and instant messaging capabilities.',
        tags: ['React', 'Firebase', 'Tailwind'],
        category: 'fullstack',
        gradient: 'from-purple-600 to-pink-500',
        icon: '📱'
    },
    {
        id: 3,
        title: 'Task Management',
        description: 'Drag-and-drop task organizer with team collaboration features and deadline notifications.',
        tags: ['React', 'DnD', 'Redux'],
        category: 'frontend',
        gradient: 'from-amber-500 to-orange-600',
        icon: '✓'
    },
    {
        id: 4,
        title: 'Weather Forecast',
        description: 'Beautiful weather application using OpenWeatherMap API with location-based forecasting.',
        tags: ['React', 'API', 'Glassmorphism'],
        category: 'frontend',
        gradient: 'from-sky-500 to-indigo-600',
        icon: '🌦️'
    },
    {
        id: 5,
        title: 'Portfolio Website',
        description: 'Modern developer portfolio with dark theme, animations, and responsive design.',
        tags: ['React', 'Framer Motion'],
        category: 'frontend',
        gradient: 'from-violet-600 to-indigo-600',
        icon: '🎨'
    },
    {
        id: 6,
        title: 'Chat Application',
        description: 'Secure messaging app with end-to-end encryption, file sharing, and voice messages.',
        tags: ['React', 'Firebase', 'WebRTC'],
        category: 'fullstack',
        gradient: 'from-emerald-500 to-teal-600',
        icon: '💬'
    },
];

const categories = [
    { name: 'All', value: 'all' },
    { name: 'Frontend', value: 'frontend' },
    { name: 'Full Stack', value: 'fullstack' },
];

export default function Projects() {
    const [filter, setFilter] = useState('all');

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="py-20 lg:py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-primary text-sm font-semibold tracking-widest uppercase">Portfolio</span>
                    <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-family-poppins)] mt-3 mb-6">
                        Featured <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Projects</span>
                    </h2>

                    {/* Filter Tabs */}
                    <div className="flex justify-center gap-2 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => setFilter(cat.value)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat.value
                                        ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                        : 'bg-dark-card border border-dark-border text-text-muted hover:text-white hover:border-primary/50'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={project.id}
                                className="group relative bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2"
                            >
                                {/* Thumbnail Gradient Placeholder */}
                                <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                                    {/* Big Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                                        <span className="text-6xl drop-shadow-lg filter">{project.icon}</span>
                                    </div>

                                    {/* Overlay Buttons */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 bg-dark/60 backdrop-blur-sm">
                                        <a href="#" className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                            <FaGithub />
                                        </a>
                                        <a href="#" className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                            <FaExternalLinkAlt />
                                        </a>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2 font-[family-name:var(--font-family-poppins)]">
                                        {project.title}
                                    </h3>
                                    <p className="text-text-muted text-sm line-clamp-2 mb-4">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 text-xs font-medium rounded-full bg-dark-light border border-dark-border text-primary-light"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <button className="px-8 py-3 rounded-full border border-dark-border text-white font-medium hover:bg-white/5 hover:border-primary/50 transition-all duration-300">
                        View All Projects
                    </button>
                </div>
            </div>
            {/* Section Divider */}
            <div className="absolute bottom-0 left-0 w-full section-divider" />
        </section>
    );
}
