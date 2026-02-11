import { motion } from 'framer-motion';

export default function ContactCard({ message }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-[#16162a] rounded-xl border border-[#1e1e3a] max-w-sm"
        >
            <h3 className="text-sm font-semibold text-[#818cf8] mb-3 flex items-center gap-2">
                📬 Contact Info
            </h3>

            {message && (
                <p className="text-xs text-[#94a3b8] mb-3">{message}</p>
            )}

            <div className="space-y-2">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-[#0a0a0f]/60">
                    <span className="text-sm">📍</span>
                    <div>
                        <p className="text-[10px] text-[#64748b]">Location</p>
                        <p className="text-xs text-white font-medium">Pakistan</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg bg-[#0a0a0f]/60">
                    <span className="text-sm">📧</span>
                    <div>
                        <p className="text-[10px] text-[#64748b]">Email</p>
                        <p className="text-xs text-white font-medium">ihtisham@example.com</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg bg-[#0a0a0f]/60">
                    <span className="text-sm">📱</span>
                    <div>
                        <p className="text-[10px] text-[#64748b]">Phone</p>
                        <p className="text-xs text-white font-medium">+92 XXX XXXXXXX</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-2 mt-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                    className="flex-1 py-2 text-center text-xs font-medium bg-[#0a0a0f] text-white rounded-lg border border-[#1e1e3a] hover:border-[#6366f1]/30 transition-all">
                    GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                    className="flex-1 py-2 text-center text-xs font-medium bg-[#0a0a0f] text-white rounded-lg border border-[#1e1e3a] hover:border-[#6366f1]/30 transition-all">
                    LinkedIn
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                    className="flex-1 py-2 text-center text-xs font-medium bg-[#0a0a0f] text-white rounded-lg border border-[#1e1e3a] hover:border-[#6366f1]/30 transition-all">
                    Twitter
                </a>
            </div>
        </motion.div>
    );
}
