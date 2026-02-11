import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTambo, useTamboThreadInput } from '@tambo-ai/react';

const suggestions = [
    'What skills do you have?',
    'Show me your projects',
    'What services do you offer?',
    'Tell me about yourself',
    'How can I contact you?',
];

export default function AIChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const messagesEndRef = useRef(null);
    const { messages } = useTambo();
    const { value, setValue, submit, isPending } = useTamboThreadInput();

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim() || isPending) return;
        submit();
    };

    const handleSuggestion = (suggestion) => {
        setValue(suggestion);
        setTimeout(() => submit(), 50);
    };

    return (
        <>
            {/* Floating Chat Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white shadow-lg shadow-[#6366f1]/30 flex items-center justify-center hover:shadow-xl hover:shadow-[#6366f1]/40 transition-shadow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.span
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            className="text-xl"
                        >
                            ✕
                        </motion.span>
                    ) : (
                        <motion.span
                            key="open"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="text-2xl"
                        >
                            💬
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-8rem)] flex flex-col rounded-2xl overflow-hidden border border-[#1e1e3a] shadow-2xl shadow-black/40"
                        style={{
                            background: 'linear-gradient(180deg, #111127 0%, #0a0a0f 100%)',
                            backdropFilter: 'blur(20px)',
                        }}
                    >
                        {/* Header */}
                        <div className="px-4 py-3 border-b border-[#1e1e3a] bg-[#111127]/80 flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center text-white font-bold text-sm">
                                I
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-semibold text-white">Ask Ihtisham's AI</h3>
                                <p className="text-[10px] text-[#64748b] flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                    Powered by Tambo AI
                                </p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-[#64748b] hover:text-white transition-colors text-lg"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
                            {messages.length === 0 && (
                                <div className="text-center py-6">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 flex items-center justify-center border border-[#6366f1]/20">
                                        <span className="text-2xl">🤖</span>
                                    </div>
                                    <h4 className="text-sm font-semibold text-white mb-1">Hi there! 👋</h4>
                                    <p className="text-xs text-[#94a3b8] mb-4">
                                        Ask me anything about Ihtisham's skills, projects, or services.
                                    </p>
                                    <div className="space-y-1.5">
                                        {suggestions.map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => handleSuggestion(s)}
                                                className="block w-full text-left px-3 py-2 text-xs text-[#94a3b8] bg-[#16162a] rounded-lg border border-[#1e1e3a] hover:border-[#6366f1]/30 hover:text-white transition-all"
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {messages.map((message) => {
                                const isUser = message.role === 'user';
                                return (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[90%] ${isUser ? '' : 'w-full'}`}>
                                            {/* Text content */}
                                            {message.content && (
                                                <div
                                                    className={`px-3 py-2 rounded-xl text-xs leading-relaxed ${isUser
                                                            ? 'bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white rounded-br-sm'
                                                            : 'bg-[#16162a] text-[#e2e8f0] border border-[#1e1e3a] rounded-bl-sm'
                                                        }`}
                                                >
                                                    {Array.isArray(message.content)
                                                        ? message.content.map((part, i) =>
                                                            part.type === 'text' ? <span key={i}>{part.text}</span> : null
                                                        )
                                                        : String(message.content)}
                                                </div>
                                            )}

                                            {/* Rendered component */}
                                            {message.renderedComponent && (
                                                <div className="mt-2">
                                                    {message.renderedComponent}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}

                            {isPending && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start"
                                >
                                    <div className="px-4 py-3 bg-[#16162a] rounded-xl border border-[#1e1e3a] rounded-bl-sm">
                                        <div className="flex gap-1.5">
                                            <span className="w-2 h-2 bg-[#6366f1] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 bg-[#8b5cf6] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 bg-[#06b6d4] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form
                            onSubmit={handleSubmit}
                            className="p-3 border-t border-[#1e1e3a] bg-[#111127]/60"
                        >
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                    placeholder="Ask me anything..."
                                    disabled={isPending}
                                    className="flex-1 px-3 py-2.5 bg-[#16162a] border border-[#1e1e3a] rounded-xl text-xs text-white placeholder-[#64748b] focus:outline-none focus:border-[#6366f1]/50 focus:ring-1 focus:ring-[#6366f1]/30 transition-all disabled:opacity-50"
                                />
                                <button
                                    type="submit"
                                    disabled={!value.trim() || isPending}
                                    className="px-4 py-2.5 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white rounded-xl text-xs font-medium hover:shadow-lg hover:shadow-[#6366f1]/25 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    Send
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
