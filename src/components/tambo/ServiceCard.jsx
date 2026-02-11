import { motion } from 'framer-motion';

const serviceIcons = {
    'Frontend Development': '💻',
    'Firebase Backend': '🔥',
    'Responsive Design': '📱',
    'UI/UX Design': '🎨',
};

const defaultServices = [
    { title: 'Frontend Development', description: 'Building responsive, high-performance web applications using React.js, Tailwind CSS, and modern JavaScript.', features: ['React / Next.js', 'Tailwind CSS', 'Responsive Design', 'Performance Optimization'] },
    { title: 'Firebase Backend', description: 'Complete backend solutions with Firebase including authentication, Firestore, Cloud Functions, and hosting.', features: ['Authentication', 'Firestore Database', 'Cloud Functions', 'Firebase Hosting'] },
    { title: 'Responsive Design', description: 'Creating fully responsive layouts that work flawlessly on all devices.', features: ['Mobile-First', 'Cross-Browser', 'Adaptive Layouts', 'Touch Friendly'] },
    { title: 'UI/UX Design', description: 'Designing beautiful, intuitive interfaces with focus on user experience.', features: ['Modern UI', 'User Research', 'Prototyping', 'Design Systems'] },
];

export default function ServiceCard({ title, description, features, showAll }) {
    if (showAll) {
        return (
            <div className="space-y-2 max-w-sm">
                <h3 className="text-sm font-semibold text-[#818cf8] mb-3 flex items-center gap-2">
                    💼 My Services
                </h3>
                {defaultServices.map((service, i) => (
                    <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="p-3 bg-[#16162a] rounded-xl border border-[#1e1e3a]"
                    >
                        <div className="flex items-start gap-2">
                            <span className="text-lg">{serviceIcons[service.title] || '⚙️'}</span>
                            <div>
                                <p className="text-sm font-semibold text-white">{service.title}</p>
                                <p className="text-xs text-[#94a3b8] mt-0.5">{service.description}</p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {service.features.map(f => (
                                        <span key={f} className="px-2 py-0.5 text-[10px] bg-[#06b6d4]/10 text-[#06b6d4] rounded-full border border-[#06b6d4]/20">
                                            {f}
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
                <span className="text-xl">{serviceIcons[title] || '⚙️'}</span>
                <div>
                    <h4 className="text-sm font-bold text-white">{title}</h4>
                    <p className="text-xs text-[#94a3b8] mt-1">{description}</p>
                    {features?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                            {features.map(f => (
                                <span key={f} className="px-2 py-0.5 text-[10px] bg-[#06b6d4]/10 text-[#06b6d4] rounded-full border border-[#06b6d4]/20">
                                    {f}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
