import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const ResultPopup = ({ isOpen, winner, topic, onClose, onTimerStart }) => {
    const hasConfettied = useRef(false);

    useEffect(() => {
        if (isOpen && !hasConfettied.current) {
            hasConfettied.current = true;

            // Confetti burst
            const duration = 3000;
            const end = Date.now() + duration;
            const colors = ['#FFD700', '#4B0082', '#39FF14', '#FF00FF', '#FFA500'];

            const frame = () => {
                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 60,
                    origin: { x: 0, y: 0.7 },
                    colors,
                    gravity: 0.8,
                    scalar: 1.2,
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 60,
                    origin: { x: 1, y: 0.7 },
                    colors,
                    gravity: 0.8,
                    scalar: 1.2,
                });
                if (Date.now() < end) requestAnimationFrame(frame);
            };
            frame();

            // Big center burst
            setTimeout(() => {
                confetti({
                    particleCount: 100,
                    spread: 100,
                    origin: { x: 0.5, y: 0.5 },
                    colors,
                    gravity: 0.6,
                    scalar: 1.5,
                });
            }, 300);
        }

        if (!isOpen) hasConfettied.current = false;
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{ background: 'rgba(5, 0, 16, 0.9)', backdropFilter: 'blur(20px)' }}
                >
                    {/* Radial glow behind popup */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 70%)' }}
                    />

                    <motion.div
                        initial={{ scale: 0.3, y: 100, rotateX: 40 }}
                        animate={{ scale: 1, y: 0, rotateX: 0 }}
                        exit={{ scale: 0.3, y: -100, rotateX: -40 }}
                        transition={{ type: "spring", damping: 15, stiffness: 100 }}
                        className="glass-strong rounded-3xl p-10 max-w-xl w-full text-center relative overflow-hidden gradient-border perspective-1000"
                    >
                        {/* Shimmer */}
                        <div className="absolute inset-0 shimmer pointer-events-none rounded-3xl" />

                        {/* Label */}
                        <motion.p
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-xs font-mono tracking-[0.3em] text-white/40 uppercase mb-4"
                        >
                            Next Speaker
                        </motion.p>

                        {/* Winner Name */}
                        <motion.h1
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.4, type: "spring", damping: 10 }}
                            className="text-5xl md:text-7xl font-heading font-black mb-8 text-glow-gold"
                            style={{
                                background: 'linear-gradient(180deg, #FFD700 0%, #FFA500 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            {winner?.name || "Winner"}
                        </motion.h1>

                        {/* Topic Card */}
                        <motion.div
                            initial={{ rotateY: 90, opacity: 0 }}
                            animate={{ rotateY: 0, opacity: 1 }}
                            transition={{ delay: 0.7, duration: 0.6 }}
                            className="glass rounded-xl p-6 mb-8 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 shimmer pointer-events-none" />
                            <p className="text-[10px] font-mono tracking-[0.3em] text-highlight uppercase mb-3">Your Topic</p>
                            <p className="text-2xl md:text-3xl text-white font-light italic leading-relaxed">
                                "{topic || "..."}"
                            </p>
                        </motion.div>

                        {/* Actions */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="flex gap-3 justify-center flex-wrap"
                        >
                            <motion.button
                                onClick={onTimerStart}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 rounded-full font-bold text-sm tracking-wider text-dark border-0"
                                style={{
                                    background: 'linear-gradient(135deg, #39FF14, #00C853)',
                                    boxShadow: '0 0 20px rgba(57,255,20,0.4)',
                                }}
                            >
                                ⏱ Start Timer
                            </motion.button>
                            <motion.button
                                onClick={onClose}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 rounded-full font-medium text-sm tracking-wider text-white/60 hover:text-white glass border border-white/10 transition-colors"
                            >
                                Close
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ResultPopup;
