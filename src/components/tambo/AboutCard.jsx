import { motion } from 'framer-motion';

const stats = [
    { emoji: '📅', value: '1+', label: 'Years Exp' },
    { emoji: '🚀', value: '15+', label: 'Projects' },
    { emoji: '💻', value: '5000+', label: 'Lines of Code' },
    { emoji: '😊', value: '10+', label: 'Happy Clients' },
];

export default function AboutCard({ highlight }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-[#16162a] rounded-xl border border-[#1e1e3a] max-w-sm"
        >
            <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center text-white font-bold text-lg">
                    I
                </div>
                <div>
                    <h3 className="text-sm font-bold text-white">Ihtisham</h3>
                    <p className="text-[10px] text-[#818cf8]">Frontend Developer & Firebase Specialist</p>
                </div>
            </div>

            <p className="text-xs text-[#94a3b8] leading-relaxed mb-3">
                A passionate junior frontend developer based in Pakistan, specializing in
                <span className="text-[#818cf8]"> React.js</span> for crafting beautiful user interfaces and
                <span className="text-[#8b5cf6]"> Firebase</span> for building powerful backend services.
                {highlight && <span className="text-[#06b6d4]"> {highlight}</span>}
            </p>

            <div className="grid grid-cols-2 gap-2">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                        className="p-2 bg-[#0a0a0f]/60 rounded-lg border border-[#1e1e3a]/50 text-center"
                    >
                        <span className="text-sm">{stat.emoji}</span>
                        <p className="text-sm font-bold text-white">{stat.value}</p>
                        <p className="text-[10px] text-[#64748b]">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
