import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from './components/HeroSection';
import RulesSection from './components/RulesSection';
import ParticipantManager from './components/ParticipantManager';
import SpinWheel from './components/SpinWheel';
import ResultPopup from './components/ResultPopup';
import Timer from './components/Timer';
import { initialParticipants } from './data/participants';
import { standardTopics, priorityTopics, finaleTopics } from './data/topics';
import { getRandomItem } from './utils/randomizer';
import { useGameSounds } from './components/SoundEffects';

function App() {
    const [mode, setMode] = useState('STANDARD');
    const [participants, setParticipants] = useState(initialParticipants);
    const [winner, setWinner] = useState(null);
    const [topic, setTopic] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);
    const [showTimer, setShowTimer] = useState(false);
    const [loading, setLoading] = useState(true);
    const [usedTopics, setUsedTopics] = useState([]);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const sounds = useGameSounds();
    const isFinale = mode === 'FINALE';

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyPress = (e) => {
            // F key for fullscreen
            if (e.key === 'f' || e.key === 'F') {
                toggleFullscreen();
            }
            // M key for mute/unmute
            if (e.key === 'm' || e.key === 'M') {
                setSoundEnabled(prev => !prev);
            }
            // ESC to close popup
            if (e.key === 'Escape' && showResult) {
                closeResult();
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [showResult]);

    // Fullscreen toggle
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => {
                setIsFullscreen(true);
                if (soundEnabled) sounds.playClick();
            });
        } else {
            document.exitFullscreen().then(() => {
                setIsFullscreen(false);
                if (soundEnabled) sounds.playClick();
            });
        }
    };

    // Preloader
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2200);
        return () => clearTimeout(timer);
    }, []);

    const handleSpinEnd = (selectedWinner) => {
        setWinner(selectedWinner);

        let topicList = isFinale ? finaleTopics : standardTopics;

        // Use priority topics for the last 3 participants
        if (!isFinale && participants.length <= 3) {
            topicList = priorityTopics;
        }

        const available = topicList.filter(t => !usedTopics.includes(t));
        const pool = available.length > 0 ? available : topicList;

        const selectedTopic = getRandomItem(pool);
        setTopic(selectedTopic);
        setUsedTopics(prev => [...prev, selectedTopic]);

        setTimeout(() => {
            setShowResult(true);
            if (soundEnabled) sounds.playWin();
        }, 600);
    };

    const closeResult = () => {
        setShowResult(false);
    };

    const startSpeakerTimer = () => {
        setShowResult(false);
        setShowTimer(true);
        if (soundEnabled) sounds.playClick();
    };

    // Handle timer completion - remove speaker from wheel
    const handleTimerComplete = () => {
        if (winner) {
            // Remove the speaker who just finished
            setParticipants(prev => prev.filter(p => p.id !== winner.id));
        }
        setShowTimer(false);
        setWinner(null);
        setTopic(null);
    };

    const handleModeChange = (newMode) => {
        setMode(newMode);
        setUsedTopics([]);
        if (soundEnabled) sounds.playClick();
    };

    const playSoundIfEnabled = (soundFn) => {
        return soundEnabled ? soundFn : () => { };
    };

    return (
        <>
            {/* Preloader */}
            <AnimatePresence>
                {loading && (
                    <motion.div
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="preloader"
                    >
                        <div className="flex flex-col items-center gap-6">
                            <div className="preloader-ring" />
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="text-xs font-mono tracking-[0.4em] text-accent/70 uppercase"
                            >
                                YATRA 2026
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Control Panel */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
                className="fixed top-4 right-4 z-50 flex gap-2"
            >
                {/* Sound toggle */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className="glass px-3 py-2 rounded-lg border border-white/10 hover:border-accent/30 transition-colors"
                    title="Toggle Sound (M)"
                >
                    <span className="text-xl">{soundEnabled ? '🔊' : '🔇'}</span>
                </motion.button>

                {/* Fullscreen toggle */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleFullscreen}
                    className="glass px-3 py-2 rounded-lg border border-white/10 hover:border-accent/30 transition-colors"
                    title="Fullscreen (F)"
                >
                    <span className="text-xl">{isFullscreen ? '⛶' : '⛶'}</span>
                </motion.button>
            </motion.div>

            <main className="min-h-screen font-sans text-white relative">

                {/* Global Background Image */}
                <div
                    className="fixed inset-0 z-0 pointer-events-none"
                    style={{
                        backgroundImage: 'url(/images/jam-poster.jpeg)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundAttachment: 'fixed',
                        filter: 'brightness(0.3) blur(2px)', // Darken and blur for readability
                    }}
                />

                {/* Gradient Overlay for better text contrast */}
                <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#050010]/80 via-[#050010]/60 to-[#050010]/90" />

                {/* Global subtle background (Spotlight) */}
                <div className="fixed inset-0 pointer-events-none z-0 spotlight opacity-60" />

                {/* Finale mode golden overlay */}
                <AnimatePresence>
                    {isFinale && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-0 pointer-events-none"
                            style={{
                                background: 'radial-gradient(ellipse at 50% 30%, rgba(255,215,0,0.06) 0%, transparent 70%)',
                            }}
                        />
                    )}
                </AnimatePresence>

                {/* Hero Section */}
                <HeroSection />

                {/* Rules Section */}
                <RulesSection />

                {/* Main Game Area */}
                <section className="min-h-screen py-20 px-4 md:px-12 flex flex-col items-center relative z-10">

                    {/* Section Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-8"
                    >
                        <span className="text-xs font-mono tracking-[0.3em] text-white/30 uppercase block mb-3">The Stage Is Yours</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-black text-glow-gold"
                            style={{
                                background: 'linear-gradient(180deg, #FFD700 0%, #FFA500 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            SPIN THE WHEEL
                        </h2>
                        <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent" />
                    </motion.div>

                    {/* Mode Toggle */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 flex items-center gap-1 glass rounded-full p-1 border border-white/10"
                    >
                        <button
                            onClick={() => handleModeChange('STANDARD')}
                            className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${!isFinale
                                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                : 'text-white/40 hover:text-white/70'
                                }`}
                        >
                            Standard
                        </button>
                        <button
                            onClick={() => handleModeChange('FINALE')}
                            className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${isFinale
                                ? 'text-dark shadow-lg'
                                : 'text-white/40 hover:text-accent'
                                }`}
                            style={isFinale ? {
                                background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                                boxShadow: '0 0 20px rgba(255,215,0,0.3)',
                            } : {}}
                        >
                            🏆 Grand Finale
                        </button>
                    </motion.div>

                    <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Left Column: Participants */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-3 h-[600px]"
                        >
                            <ParticipantManager
                                participants={participants}
                                setParticipants={setParticipants}
                                onAddClick={playSoundIfEnabled(sounds.playClick)}
                            />
                        </motion.div>

                        {/* Center Column: Wheel or Timer */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="lg:col-span-9 flex flex-col items-center justify-center min-h-[600px] glass rounded-3xl border border-white/5 relative overflow-hidden"
                        >
                            {/* Halo */}
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none transition-all duration-1000"
                                style={{
                                    background: isFinale
                                        ? 'radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)'
                                        : 'radial-gradient(circle, rgba(75,0,130,0.1) 0%, transparent 70%)',
                                }}
                            />

                            <AnimatePresence mode="wait">
                                {!showTimer ? (
                                    <motion.div
                                        key="wheel"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.4 }}
                                        className="py-16"
                                    >
                                        <SpinWheel
                                            participants={participants}
                                            onSpinEnd={handleSpinEnd}
                                            isSpinning={isSpinning}
                                            setIsSpinning={setIsSpinning}
                                            onSpinStart={playSoundIfEnabled(sounds.playSpin)}
                                            isFinaleMode={isFinale}
                                        />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="timer"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.4 }}
                                        className="flex flex-col items-center w-full py-12"
                                    >
                                        <Timer
                                            initialTime={60}
                                            onTick={playSoundIfEnabled(sounds.playTick)}
                                            onEnd={playSoundIfEnabled(sounds.playBell)}
                                            onComplete={handleTimerComplete}
                                        />
                                        <div className="mt-10 text-center">
                                            <p className="text-xs font-mono tracking-[0.3em] text-white/30 uppercase mb-2">Speaking Now</p>
                                            <h2 className="text-3xl font-heading font-bold text-accent">{winner?.name}</h2>
                                            <p className="text-lg text-white/50 mt-2 max-w-md px-4 italic">"{topic}"</p>
                                            <motion.button
                                                onClick={() => {
                                                    setShowTimer(false);
                                                    if (soundEnabled) sounds.playClick();
                                                }}
                                                whileHover={{ scale: 1.05 }}
                                                className="mt-8 text-xs text-white/20 hover:text-accent transition-colors font-mono tracking-wider glass px-6 py-2 rounded-full border border-white/10"
                                            >
                                                ← Back to Wheel
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                    </div>
                </section>

                {/* Footer with keyboard shortcuts */}
                <footer className="py-8 text-center relative z-10">
                    <div className="mx-auto mb-4 h-px w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <p className="text-white/20 text-xs font-mono tracking-[0.2em] mb-2">
                        YATRA 2026 • Rajalakshmi Institute of Technology
                    </p>
                    <p className="text-white/10 text-[10px] font-mono">
                        Shortcuts: F = Fullscreen • M = Mute/Unmute • ESC = Close Popup
                    </p>
                </footer>

                {/* Result Popup */}
                <ResultPopup
                    isOpen={showResult}
                    winner={winner}
                    topic={topic}
                    onClose={closeResult}
                    onTimerStart={startSpeakerTimer}
                />
            </main>
        </>
    );
}

export default App;
