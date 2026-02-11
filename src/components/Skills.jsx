import { motion } from 'framer-motion';

const skills = [
    { name: 'React.js', level: 90, icon: '⚛️', color: '#61DAFB' },
    { name: 'JavaScript', level: 85, icon: '🟨', color: '#F7DF1E' },
    { name: 'Tailwind CSS', level: 95, icon: '🎨', color: '#38B2AC' },
    { name: 'Firebase', level: 80, icon: '🔥', color: '#FFCA28' },
    { name: 'Node.js', level: 70, icon: '💚', color: '#68A063' },
    { name: 'Git', level: 85, icon: '📦', color: '#F1502F' },
    { name: 'Next.js', level: 75, icon: '▲', color: '#FFFFFF' },
    { name: 'TypeScript', level: 60, icon: '🔷', color: '#3178C6' },
];

const SkillCard = ({ skill, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -5 }}
        className="gradient-border bg-dark-card rounded-xl p-6 relative overflow-hidden group"
    >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-12 h-12 rounded-lg bg-dark-light border border-dark-border flex items-center justify-center text-2xl group-hover:border-primary/30 transition-colors shadow-lg">
                {skill.icon}
            </div>
            <span className="text-2xl font-bold text-dark-border/30 group-hover:text-primary/20 transition-colors font-[family-name:var(--font-family-poppins)]">
                {String(index + 1).padStart(2, '0')}
            </span>
        </div>

        <h3 className="text-lg font-semibold text-white mb-3 relative z-10">{skill.name}</h3>

        <div className="relative h-2 bg-dark-border rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full rounded-full"
                style={{ backgroundColor: skill.color }}
            />
            {/* Shimmer effect on bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full -translate-x-full animate-[shimmer_2s_infinite]" />
        </div>
        <div className="mt-2 text-right text-xs text-text-muted font-medium">
            {skill.level}%
        </div>
    </motion.div>
);

export default function Skills() {
    return (
        <section id="skills" className="py-20 bg-dark-light/30 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-primary text-sm font-semibold tracking-widest uppercase">My Arbitrage</span>
                    <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-family-poppins)] mt-3">
                        Technical <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Proficiency</span>
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <SkillCard key={skill.name} skill={skill} index={index} />
                    ))}
                </div>
            </div>
            {/* Section Divider */}
            <div className="absolute bottom-0 left-0 w-full section-divider" />
        </section>
    );
}
