import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const SpinWheel = ({ participants, onSpinEnd, isSpinning, setIsSpinning, onSpinStart, isFinaleMode = false }) => {
    const canvasRef = useRef(null);
    const [currentRotation, setCurrentRotation] = useState(0);
    const [sparkles, setSparkles] = useState([]);
    const [shuffledParticipants, setShuffledParticipants] = useState([]);
    const controls = useAnimation();
    const animFrameRef = useRef(null);

    // Shuffle array utility
    const shuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };

    // Shuffle participants when they change or after spin
    useEffect(() => {
        setShuffledParticipants(shuffleArray(participants));
    }, [participants.length]); // Re-shuffle when participant count changes

    const size = 480;
    const colors = isFinaleMode
        ? ['#FFD700', '#FFA500', '#FF8C00', '#FFB347', '#FFAA33', '#FFD700'] // Golden theme for finale
        : ['#6B21A8', '#B45309', '#059669', '#DC2626', '#2563EB', '#D97706', '#7C3AED', '#EA580C', '#0D9488', '#E11D48', '#4F46E5', '#CA8A04'];

    // Generate sparkles during finale spin
    useEffect(() => {
        if (isFinaleMode && isSpinning) {
            const interval = setInterval(() => {
                setSparkles(prev => [
                    ...prev.slice(-20), // Keep only last 20
                    {
                        id: Date.now() + Math.random(),
                        x: Math.random() * 100,
                        y: Math.random() * 100,
                        size: Math.random() * 6 + 2,
                        duration: Math.random() * 1 + 0.5
                    }
                ]);
            }, 100);
            return () => clearInterval(interval);
        } else {
            setSparkles([]);
        }
    }, [isFinaleMode, isSpinning]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || shuffledParticipants.length === 0) return;
        const ctx = canvas.getContext('2d');
        const radius = size / 2;
        const cx = radius;
        const cy = radius;
        const total = shuffledParticipants.length;
        const arc = (2 * Math.PI) / total;

        ctx.clearRect(0, 0, size, size);

        // Outer rim with special finale styling
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
        const rimGrad = ctx.createRadialGradient(cx, cy, radius - 15, cx, cy, radius);
        if (isFinaleMode) {
            rimGrad.addColorStop(0, '#8B4513');
            rimGrad.addColorStop(0.5, '#DAA520');
            rimGrad.addColorStop(1, '#FFD700');
        } else {
            rimGrad.addColorStop(0, '#333');
            rimGrad.addColorStop(0.5, '#555');
            rimGrad.addColorStop(1, '#222');
        }
        ctx.fillStyle = rimGrad;
        ctx.fill();

        // Enhanced tick marks
        for (let i = 0; i < total * 2; i++) {
            const tickAngle = currentRotation + (i * Math.PI) / total;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(tickAngle);
            ctx.beginPath();
            ctx.moveTo(radius - 12, 0);
            ctx.lineTo(radius - 4, 0);
            if (isFinaleMode) {
                ctx.strokeStyle = i % 2 === 0 ? '#FFD700' : '#FFA500';
                ctx.lineWidth = i % 2 === 0 ? 3 : 2;
            } else {
                ctx.strokeStyle = i % 2 === 0 ? '#FFD700' : '#aaa';
                ctx.lineWidth = i % 2 === 0 ? 2 : 1;
            }
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();

        // Segments with enhanced gradients
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(currentRotation);
        ctx.translate(-cx, -cy);

        shuffledParticipants.forEach((p, i) => {
            const angle = i * arc;

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, radius - 16, angle, angle + arc);
            ctx.closePath();

            const midAngle = angle + arc / 2;
            const gx = cx + Math.cos(midAngle) * radius * 0.5;
            const gy = cy + Math.sin(midAngle) * radius * 0.5;
            const grad = ctx.createRadialGradient(cx, cy, 20, gx, gy, radius);

            if (isFinaleMode) {
                // Golden shimmer effect for finale
                grad.addColorStop(0, lightenColor(colors[i % colors.length], 60));
                grad.addColorStop(0.5, colors[i % colors.length]);
                grad.addColorStop(1, darkenColor(colors[i % colors.length], 40));
            } else {
                grad.addColorStop(0, lightenColor(colors[i % colors.length], 30));
                grad.addColorStop(1, colors[i % colors.length]);
            }

            ctx.fillStyle = grad;
            ctx.fill();

            // Segment border
            ctx.strokeStyle = isFinaleMode ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.15)';
            ctx.lineWidth = isFinaleMode ? 2 : 1.5;
            ctx.stroke();

            // Text — HIDDEN during spin
            if (!isSpinning) {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(midAngle);
                ctx.textAlign = "center";
                ctx.fillStyle = isFinaleMode ? '#000' : '#fff';
                ctx.font = isFinaleMode ? "bold 16px 'Orbitron', sans-serif" : "bold 14px 'Orbitron', sans-serif";
                ctx.shadowColor = isFinaleMode ? 'rgba(255,215,0,0.8)' : 'rgba(0,0,0,0.9)';
                ctx.shadowBlur = isFinaleMode ? 8 : 6;

                const name = p.name.length > 10 ? p.name.substring(0, 9) + '…' : p.name;
                ctx.fillText(name, radius * 0.55, 5);
                ctx.restore();
            }
        });

        ctx.restore();

        // Inner circle (hub) with finale styling
        const hubGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 55);
        if (isFinaleMode) {
            hubGrad.addColorStop(0, '#FFD700');
            hubGrad.addColorStop(0.5, '#FFA500');
            hubGrad.addColorStop(1, '#FF8C00');
        } else {
            hubGrad.addColorStop(0, '#2d1b4e');
            hubGrad.addColorStop(0.7, '#1a0b2e');
            hubGrad.addColorStop(1, '#0a0014');
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, 2 * Math.PI);
        ctx.fillStyle = hubGrad;
        ctx.fill();

        // Hub ring
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, 2 * Math.PI);
        ctx.strokeStyle = isFinaleMode ? '#FFF' : '#FFD700';
        ctx.lineWidth = isFinaleMode ? 4 : 3;
        ctx.stroke();

        // Inner decorative ring
        ctx.beginPath();
        ctx.arc(cx, cy, 45, 0, 2 * Math.PI);
        ctx.strokeStyle = isFinaleMode ? 'rgba(255,255,255,0.5)' : 'rgba(255,215,0,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

    }, [shuffledParticipants, currentRotation, isSpinning, isFinaleMode]);

    function lightenColor(hex, amount) {
        let r = parseInt(hex.slice(1, 3), 16);
        let g = parseInt(hex.slice(3, 5), 16);
        let b = parseInt(hex.slice(5, 7), 16);
        r = Math.min(255, r + amount);
        g = Math.min(255, g + amount);
        b = Math.min(255, b + amount);
        return `rgb(${r},${g},${b})`;
    }

    function darkenColor(hex, amount) {
        let r = parseInt(hex.slice(1, 3), 16);
        let g = parseInt(hex.slice(3, 5), 16);
        let b = parseInt(hex.slice(5, 7), 16);
        r = Math.max(0, r - amount);
        g = Math.max(0, g - amount);
        b = Math.max(0, b - amount);
        return `rgb(${r},${g},${b})`;
    }

    const spin = () => {
        if (isSpinning || shuffledParticipants.length < 2) return;
        setIsSpinning(true);

        if (onSpinStart) onSpinStart();

        // Enhanced 3D tilt for finale
        if (isFinaleMode) {
            controls.start({
                rotateX: [0, 20, -10, 5, 0],
                rotateY: [0, -15, 10, -5, 0],
                scale: [1, 0.95, 1.05, 0.98, 1],
                transition: { duration: 1, times: [0, 0.25, 0.5, 0.75, 1] }
            });
        } else {
            controls.start({
                rotateX: [0, 15, -5, 0],
                rotateY: [0, -10, 5, 0],
                transition: { duration: 0.6, times: [0, 0.3, 0.6, 1] }
            });
        }

        const spinDuration = isFinaleMode ? 8000 : 6000; // Longer for finale
        const extraSpins = isFinaleMode ? 10 + Math.random() * 5 : 6 + Math.random() * 6;
        const randomAngle = Math.random() * 2 * Math.PI;
        const totalRotation = currentRotation + (extraSpins * 2 * Math.PI) + randomAngle;
        let startTime = null;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / spinDuration;

            if (progress < 1) {
                const ease = 1 - Math.pow(1 - progress, 4);
                setCurrentRotation(currentRotation + (totalRotation - currentRotation) * ease);
                animFrameRef.current = requestAnimationFrame(animate);
            } else {
                setCurrentRotation(totalRotation);
                setIsSpinning(false);

                // Enhanced bounce for finale
                if (isFinaleMode) {
                    controls.start({
                        rotateY: [0, -5, 3, -2, 0],
                        scale: [1, 1.05, 0.98, 1.02, 1],
                        transition: { duration: 0.8 }
                    });
                } else {
                    controls.start({
                        rotateY: [0, -3, 2, 0],
                        transition: { duration: 0.5 }
                    });
                }

                determineWinner(totalRotation);
            }
        };

        animFrameRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        return () => {
            if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        };
    }, []);

    const determineWinner = (finalRotation) => {
        const total = shuffledParticipants.length;
        const arc = (2 * Math.PI) / total;
        // Adjust for canvas coordinate system (0 is right, but wheel often starts top)
        // The wheel rotates clockwise.
        // We need to map the final rotation to the correct segment.

        let normalizedRotation = finalRotation % (2 * Math.PI);
        if (normalizedRotation < 0) normalizedRotation += 2 * Math.PI;

        // The angle of the winning segment at 3 o'clock (0 radians)
        // Since we are checking what is at 0 radians, and the wheel rotated 'normalizedRotation',
        // the segment at 0 started at (0 - normalizedRotation).

        let winningAngle = (2 * Math.PI) - normalizedRotation;
        if (winningAngle < 0) winningAngle += 2 * Math.PI;

        const idx = Math.floor(winningAngle / arc) % total;

        const winner = shuffledParticipants[idx];

        if (winner) {
            onSpinEnd(winner);

            // Re-shuffle for next spin after a short delay
            setTimeout(() => {
                setShuffledParticipants(shuffleArray(participants));
            }, 1000);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center relative perspective-1000">

            {/* Background glow pulse with finale enhancement */}
            <motion.div
                animate={isSpinning ? {
                    scale: [1, 1.4, 1],
                    opacity: isFinaleMode ? [0.3, 0.7, 0.3] : [0.2, 0.5, 0.2]
                } : { scale: 1, opacity: isFinaleMode ? 0.25 : 0.15 }}
                transition={isSpinning ? { repeat: Infinity, duration: 0.6 } : {}}
                className="absolute w-[550px] h-[550px] rounded-full pointer-events-none"
                style={{
                    background: isFinaleMode
                        ? 'radial-gradient(circle, #FFD700 0%, #FFA500 50%, transparent 70%)'
                        : 'radial-gradient(circle, #4B0082 0%, transparent 70%)'
                }}
            />

            {/* Finale sparkles */}
            {isFinaleMode && sparkles.map(sparkle => (
                <motion.div
                    key={sparkle.id}
                    initial={{ opacity: 1, scale: 0 }}
                    animate={{ opacity: 0, scale: 1 }}
                    transition={{ duration: sparkle.duration }}
                    className="absolute rounded-full bg-white pointer-events-none"
                    style={{
                        left: `${sparkle.x}%`,
                        top: `${sparkle.y}%`,
                        width: sparkle.size,
                        height: sparkle.size,
                        boxShadow: '0 0 10px #FFD700'
                    }}
                />
            ))}

            {/* Lightning effect for finale during spin */}
            {isFinaleMode && isSpinning && (
                <motion.div
                    animate={{ opacity: [0, 1, 0, 1, 0] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 60%)',
                    }}
                />
            )}

            {/* Pointer Arrow */}
            <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 z-30">
                <motion.div
                    animate={isSpinning ? { x: [0, -5, 0] } : {}}
                    transition={isSpinning ? { repeat: Infinity, duration: 0.15 } : {}}
                >
                    <svg width="50" height="40" viewBox="0 0 50 40">
                        <defs>
                            <linearGradient id="pointerGrad" x1="0" y1="0" x2="1" y2="0.5">
                                <stop offset="0%" stopColor={isFinaleMode ? "#FFF" : "#FFD700"} />
                                <stop offset="100%" stopColor={isFinaleMode ? "#FFD700" : "#FFA500"} />
                            </linearGradient>
                            <filter id="pointerGlow">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        <polygon points="0,20 50,0 50,40" fill="url(#pointerGrad)" filter="url(#pointerGlow)" />
                    </svg>
                </motion.div>
            </div>

            {/* Wheel with enhanced 3D tilt */}
            <motion.div
                animate={controls}
                className="relative wheel-shadow will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
            >
                <canvas
                    ref={canvasRef}
                    width={size}
                    height={size}
                    className="rounded-full"
                />

                {/* Enhanced reflective shine for finale */}
                <div className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                        background: isFinaleMode
                            ? 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.1) 100%)'
                            : 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)',
                    }}
                />
            </motion.div>

            {/* Center SPIN button with finale styling */}
            <motion.button
                onClick={spin}
                disabled={isSpinning || participants.length < 2}
                whileHover={!isSpinning && participants.length >= 2 ? { scale: 1.15 } : {}}
                whileTap={!isSpinning && participants.length >= 2 ? { scale: 0.9 } : {}}
                className="absolute w-20 h-20 rounded-full flex items-center justify-center z-30 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                    background: isSpinning
                        ? (isFinaleMode ? 'conic-gradient(#FFD700, #FFF, #FFD700, #FFF, #FFD700)' : 'conic-gradient(#FFD700, #39FF14, #4B0082, #FFD700)')
                        : (isFinaleMode ? 'linear-gradient(135deg, #FFF 0%, #FFD700 100%)' : 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'),
                    boxShadow: isFinaleMode
                        ? '0 0 40px rgba(255,215,0,0.8), inset 0 1px 0 rgba(255,255,255,0.5)'
                        : '0 0 25px rgba(255,215,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3)',
                    animation: isSpinning ? 'preloader-spin 0.5s linear infinite' : 'none',
                }}
            >
                <span className="text-dark font-heading font-black text-sm tracking-wider">
                    {isSpinning ? '⚡' : (isFinaleMode ? '🏆' : 'SPIN')}
                </span>
            </motion.button>

            {participants.length < 2 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute -bottom-12 text-xs text-white/30 font-mono"
                >
                    Add at least 2 speakers to spin
                </motion.p>
            )}
        </div>
    );
};

export default SpinWheel;
