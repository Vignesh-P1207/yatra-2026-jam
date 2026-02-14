import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Timer = ({ initialTime = 60, onTick, onEnd, onComplete }) => {
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const [isRunning, setIsRunning] = useState(false);
    const [hasEnded, setHasEnded] = useState(false);
    const intervalRef = useRef(null);
    const prevTimeRef = useRef(initialTime);

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    const newTime = prev - 1;

                    // Play tick sound on last 10 seconds
                    if (newTime <= 10 && newTime > 0 && onTick) {
                        onTick();
                    }

                    return newTime;
                });
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            setIsRunning(false);
            setHasEnded(true);
            if (onEnd) onEnd();
            // Call onComplete when timer naturally ends
            setTimeout(() => {
                if (onComplete) onComplete();
            }, 2000); // Wait 2 seconds after time-up animation
        }
        return () => clearInterval(intervalRef.current);
    }, [isRunning, timeLeft, onTick, onEnd, onComplete]);

    const toggleTimer = () => {
        setHasEnded(false);
        setIsRunning(!isRunning);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setHasEnded(false);
        setTimeLeft(initialTime);
        // Call onComplete when manually stopped/reset
        if (onComplete) onComplete();
    };

    const getColor = () => {
        if (timeLeft > 30) return '#39FF14';
        if (timeLeft > 10) return '#FFD700';
        return '#FF0000';
    };

    const getTrailColor = () => {
        if (timeLeft > 30) return 'rgba(57,255,20,0.15)';
        if (timeLeft > 10) return 'rgba(255,215,0,0.15)';
        return 'rgba(255,0,0,0.15)';
    };

    const progress = (timeLeft / initialTime) * 100;
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (circumference * progress) / 100;

    const formatTime = (t) => {
        const mins = Math.floor(t / 60);
        const secs = t % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex flex-col items-center relative">
            {/* Time-up flash */}
            <AnimatePresence>
                {hasEnded && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        animate={{ opacity: [1, 0, 1, 0, 1, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2 }}
                        className="fixed inset-0 z-40 pointer-events-none"
                        style={{ background: 'rgba(255,0,0,0.15)' }}
                    />
                )}
            </AnimatePresence>

            {/* Glow behind ring */}
            <div
                className="absolute w-52 h-52 rounded-full blur-[60px] pointer-events-none transition-colors duration-1000"
                style={{ background: getTrailColor() }}
            />

            <div className="relative w-52 h-52 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                    {/* Background ring */}
                    <circle
                        cx="100" cy="100" r="90"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="6"
                        fill="transparent"
                    />
                    {/* Animated arc */}
                    <motion.circle
                        cx="100" cy="100" r="90"
                        stroke={getColor()}
                        strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        style={{
                            filter: `drop-shadow(0 0 8px ${getColor()})`,
                            transition: 'stroke-dashoffset 1s linear, stroke 1s ease',
                        }}
                    />
                    {/* Tick marks */}
                    {Array.from({ length: 60 }, (_, i) => {
                        const angle = (i / 60) * 360;
                        const rad = (angle * Math.PI) / 180;
                        const inner = i % 5 === 0 ? 78 : 82;
                        const outer = 86;
                        return (
                            <line
                                key={i}
                                x1={100 + inner * Math.cos(rad)}
                                y1={100 + inner * Math.sin(rad)}
                                x2={100 + outer * Math.cos(rad)}
                                y2={100 + outer * Math.sin(rad)}
                                stroke={i % 5 === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)'}
                                strokeWidth={i % 5 === 0 ? 1.5 : 0.5}
                            />
                        );
                    })}
                </svg>

                {/* Center time display */}
                <div className="absolute flex flex-col items-center">
                    <motion.span
                        key={timeLeft}
                        initial={timeLeft <= 10 && timeLeft > 0 ? { scale: 1.3 } : {}}
                        animate={{ scale: 1 }}
                        className="text-5xl font-mono font-bold tracking-tighter"
                        style={{
                            color: getColor(),
                            textShadow: `0 0 20px ${getColor()}40`,
                        }}
                    >
                        {formatTime(timeLeft)}
                    </motion.span>
                    <span className="text-[10px] font-mono text-white/30 tracking-[0.3em] uppercase mt-1">
                        {hasEnded ? 'TIME UP' : isRunning ? 'speaking' : 'ready'}
                    </span>
                </div>
            </div>

            {/* Controls */}
            <div className="mt-8 flex gap-3">
                <motion.button
                    onClick={toggleTimer}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 rounded-full font-bold text-sm tracking-wider border-0 hover-glow"
                    style={{
                        background: isRunning
                            ? 'linear-gradient(135deg, #FF0000, #CC0000)'
                            : 'linear-gradient(135deg, #39FF14, #00C853)',
                        color: '#000',
                        boxShadow: isRunning
                            ? '0 0 15px rgba(255,0,0,0.3)'
                            : '0 0 15px rgba(57,255,20,0.3)',
                    }}
                >
                    {isRunning ? '⏸ Pause' : '▶ Start'}
                </motion.button>
                <motion.button
                    onClick={resetTimer}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-full text-sm tracking-wider glass text-white/50 hover:text-white border border-white/10 transition-colors"
                >
                    ↻ Reset
                </motion.button>
            </div>

            {/* Time-up animation */}
            <AnimatePresence>
                {hasEnded && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 2, opacity: 0 }}
                        transition={{ type: "spring", damping: 10 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    >
                        <span className="text-6xl font-heading font-black text-red-500 text-glow-gold whitespace-nowrap">
                            🔔 TIME UP!
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Timer;
