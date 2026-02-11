import { motion } from 'framer-motion';

const skillIcons = {
    'React': '⚛️', 'JavaScript': '🟨', 'HTML5': '🌐', 'CSS3': '🎨',
    'Tailwind CSS': '💨', 'Firebase': '🔥', 'TypeScript': '🔷', 'Next.js': '▲',
    'Node.js': '💚', 'Vite': '⚡', 'Git': '🔀', 'Figma': '🎯',
};

const defaultSkills = [
    { name: 'React', level: 85, color: '#61DAFB' },
    { name: 'JavaScript', level: 80, color: '#F7DF1E' },
    { name: 'HTML5', level: 95, color: '#E34F26' },
    { name: 'CSS3', level: 90, color: '#1572B6' },
    { name: 'Tailwind CSS', level: 90, color: '#06B6D4' },
    { name: 'Firebase', level: 80, color: '#FFCA28' },
    { name: 'TypeScript', level: 60, color: '#3178C6' },
    { name: 'Next.js', level: 55, color: '#ffffff' },
    { name: 'Node.js', level: 50, color: '#339933' },
    { name: 'Vite', level: 85, color: '#646CFF' },
    { name: 'Git', level: 75, color: '#F05032' },
    { name: 'Figma', level: 60, color: '#F24E1E' },
];

export default function SkillsCard({ skills }) {
    const displaySkills = skills?.length ? skills : defaultSkills;

    return (
        <div className="bg-[#16162a] rounded-xl border border-[#1e1e3a] p-4 max-w-sm">
            <h3 className="text-sm font-semibold text-[#818cf8] mb-3 flex items-center gap-2">
                🛠️ My Skills
            </h3>
            <div className="grid grid-cols-2 gap-2">
                {displaySkills.map((skill, i) => (
                    <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-2 p-2 rounded-lg bg-[#0a0a0f]/60 border border-[#1e1e3a]/50"
                    >
                        <span className="text-sm">{skillIcons[skill.name] || '💻'}</span>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-white truncate">{skill.name}</p>
                            <div className="w-full h-1 bg-[#1e1e3a] rounded-full mt-0.5">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${skill.level}%` }}
                                    transition={{ delay: 0.3 + i * 0.05, duration: 0.8 }}
                                    className="h-full rounded-full"
                                    style={{ background: skill.color || '#6366f1' }}
                                />
                            </div>
                        </div>
                        <span className="text-[10px] text-[#64748b]">{skill.level}%</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
