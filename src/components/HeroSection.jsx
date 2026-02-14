import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const HeroSection = () => {
    const ref = useRef(null);
    const [showContent, setShowContent] = useState(false);
    const [isScrolling, setIsScrolling] = useState(false);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    // Ultra-smooth spring config for better performance
    const springConfig = {
        stiffness: 50,
        damping: 20,
        restDelta: 0.001
    };

    const scaleSpring = useSpring(useTransform(scrollYProgress, [0, 0.5], [1, 2]), springConfig);
    const opacitySpring = useSpring(useTransform(scrollYProgress, [0, 0.3], [1, 0]), springConfig);
    const ySpring = useSpring(useTransform(scrollYProgress, [0, 1], [0, 200]), springConfig);

    // Detect scrolling to pause resource-heavy effects
    useEffect(() => {
        let timeout;
        const handleScroll = () => {
            setIsScrolling(true);
            clearTimeout(timeout);
            timeout = setTimeout(() => setIsScrolling(false), 150);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(timeout);
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setShowContent(true), 1800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section ref={ref} className="h-[200vh] relative">
            <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">

                {/* Simplified background - CSS only, no motion */}
                <div className="absolute inset-0 spotlight pointer-events-none" />

                {/* Main Content */}
                <motion.div
                    style={{
                        scale: scaleSpring,
                        opacity: opacitySpring,
                        y: ySpring
                    }}
                    className="z-10 text-center relative preserve-3d"
                >
                    {showContent && (
                        <>
                            {/* Static glow ring - no animation during scroll */}
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-15"
                                style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)' }}
                            />

                            {/* YATRA 2026 Badge */}
                            <motion.div
                                initial={{ y: -30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="mb-6"
                            >
                                <span className="inline-block px-6 py-2 rounded-full glass text-xs font-mono tracking-[0.3em] text-accent uppercase gradient-border">
                                    Rajalakshmi Institute of Technology • YATRA 2026
                                </span>
                            </motion.div>

                            {/* JAM Title */}
                            <motion.h1
                                initial={{ scale: 0.3, opacity: 0, rotateX: 90 }}
                                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                                transition={{ duration: 1, delay: 0.4, type: "spring", damping: 12 }}
                                className="text-[8rem] md:text-[12rem] font-heading font-black leading-none text-glow-gold relative"
                                style={{
                                    background: 'linear-gradient(180deg, #FFD700 0%, #FFA500 40%, #FF6B00 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    filter: 'drop-shadow(0 0 60px rgba(255,215,0,0.3))',
                                }}
                            >
                                JAM
                            </motion.h1>

                            {/* Subtitle */}
                            <motion.h2
                                initial={{ y: 20, opacity: 0, letterSpacing: '0em' }}
                                animate={{ y: 0, opacity: 1, letterSpacing: '0.4em' }}
                                transition={{ duration: 1, delay: 0.7 }}
                                className="text-xl md:text-3xl text-white/90 font-light mt-2"
                            >
                                JUST A MINUTE
                            </motion.h2>

                            {/* Tagline */}
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 0.6 }}
                                transition={{ duration: 0.8, delay: 1 }}
                                className="text-sm md:text-lg mt-6 font-light italic text-white/50 tracking-wide"
                            >
                                "Think Fast. Speak Faster. Own the Stage."
                            </motion.p>

                            {/* Decorative Line */}
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 1.5, delay: 1.2 }}
                                className="mx-auto mt-8 h-px w-48 bg-gradient-to-r from-transparent via-accent to-transparent"
                            />
                        </>
                    )}
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="absolute bottom-10 z-10 flex flex-col items-center"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="flex flex-col items-center gap-3"
                    >
                        <span className="text-white/30 text-xs tracking-[0.25em] uppercase font-mono">Scroll</span>
                        <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center p-1.5">
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="w-1 h-1 bg-accent rounded-full"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
