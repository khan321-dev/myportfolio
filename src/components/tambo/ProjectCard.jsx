import { motion } from 'framer-motion';

const defaultProjects = [
    { title: 'E-Commerce Platform', description: 'Full-stack e-commerce with product management, cart, checkout, and payment integration.', tags: ['React', 'Firebase', 'Tailwind CSS', 'Stripe'], emoji: '🛒', category: 'fullstack' },
    { title: 'Task Management App', description: 'Real-time task manager with drag-and-drop, team collaboration, and live notifications.', tags: ['React', 'Firebase', 'Framer Motion'], emoji: '📋', category: 'fullstack' },
    { title: 'Portfolio Website', description: 'Modern responsive portfolio with smooth animations and glassmorphism effects.', tags: ['React', 'Tailwind CSS', 'Framer Motion'], emoji: '🎨', category: 'frontend' },
    { title: 'Chat Application', description: 'Real-time messaging app with authentication, online status, and media sharing.', tags: ['React', 'Firebase', 'Cloud Functions'], emoji: '💬', category: 'fullstack' },
    { title: 'Weather Dashboard', description: 'Beautiful weather app with location-based forecasts and interactive charts.', tags: ['React', 'API Integration', 'Chart.js'], emoji: '🌦️', category: 'frontend' },
    { title: 'Blog CMS Platform', description: 'Content management system with rich text editor, image uploads, and categories.', tags: ['React', 'Firebase', 'Cloudinary'], emoji: '✍️', category: 'fullstack' },
];

export default function ProjectCard({ title, description, tags, emoji, category, showAll }) {
    if (showAll) {
        return (
            <div className="space-y-2 max-w-sm">
                <h3 className="text-sm font-semibold text-[#818cf8] mb-3 flex items-center gap-2">
                    🚀 My Projects
                </h3>
                {defaultProjects.map((project, i) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="p-3 bg-[#16162a] rounded-xl border border-[#1e1e3a]"
                    >
                        <div className="flex items-start gap-2">
                            <span className="text-xl">{project.emoji}</span>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-white">{project.title}</p>
                                <p className="text-xs text-[#94a3b8] mt-0.5 line-clamp-2">{project.description}</p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {project.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="px-2 py-0.5 text-[10px] bg-[#6366f1]/10 text-[#818cf8] rounded-full border border-[#6366f1]/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-[#16162a] rounded-xl border border-[#1e1e3a] max-w-sm"
        >
            <div className="flex items-start gap-3">
                <span className="text-2xl">{emoji || '🚀'}</span>
                <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{title}</h4>
                        {category && (
                            <span className="px-2 py-0.5 text-[10px] bg-[#8b5cf6]/15 text-[#8b5cf6] rounded-full capitalize">
                                {category}
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-[#94a3b8] mt-1">{description}</p>
                    {tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                            {tags.map(tag => (
                                <span key={tag} className="px-2 py-0.5 text-[10px] bg-[#6366f1]/10 text-[#818cf8] rounded-full border border-[#6366f1]/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
