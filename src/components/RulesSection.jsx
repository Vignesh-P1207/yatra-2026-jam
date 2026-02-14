import { motion } from 'framer-motion';
import { useState } from 'react';

const RulesSection = () => {
    const [hoveredCard, setHoveredCard] = useState(null);

    const rules = [
        {
            id: 1,
            icon: "👤",
            title: "Individual Participation",
            text: "Participation is individual only.",
            color: "#FFE5B4",
            rotation: -2,
            pinColor: "#DC143C",
        },
        {
            id: 2,
            icon: "🎯",
            title: "Random Topics",
            text: "Each participant will be given one random topic on the spot.",
            color: "#FFD4D4",
            rotation: 1,
            pinColor: "#FFD700",
        },
        {
            id: 3,
            icon: "⏱️",
            title: "60 Second Rule",
            text: "The speaking time is exactly 1 minute without pauses or repetition.",
            color: "#D4E5FF",
            rotation: -1,
            pinColor: "#4169E1",
        },
        {
            id: 4,
            icon: "⚠️",
            title: "No Deviations",
            text: "Use of fillers, long pauses, or deviation from the topic may lead to penalties.",
            color: "#E5FFD4",
            rotation: 2,
            pinColor: "#32CD32",
        },
        {
            id: 5,
            icon: "🎤",
            title: "Continuous Speech",
            text: "Participants must speak continuously; interruptions or prompts are not allowed.",
            color: "#FFE5D4",
            rotation: -1,
            pinColor: "#FF6347",
        },
        {
            id: 6,
            icon: "✅",
            title: "Respectful Content",
            text: "Content must be appropriate and respectful.",
            color: "#E5D4FF",
            rotation: 1,
            pinColor: "#9370DB",
        },
        {
            id: 7,
            icon: "🚫",
            title: "No Plagiarism",
            text: "Any form of plagiarism or prepared speech is not permitted.",
            color: "#FFE5F0",
            rotation: -2,
            pinColor: "#FF1493",
        },
        {
            id: 8,
            icon: "⭐",
            title: "Judging Criteria",
            text: "Judges will evaluate based on fluency, relevance, confidence, vocabulary, and presence of mind.",
            color: "#F0FFE5",
            rotation: 2,
            pinColor: "#FFD700",
        },
        {
            id: 9,
            icon: "⚖️",
            title: "Final Decision",
            text: "The judges' decision is final and binding.",
            color: "#FFE5E5",
            rotation: -1,
            pinColor: "#DC143C",
        },
        {
            id: 10,
            icon: "💰",
            title: "Entry Fee",
            text: "Entry fee: ₹150 per person",
            color: "#FFFACD",
            rotation: 1,
            pinColor: "#FFD700",
        },
    ];

    return (
        <section className="min-h-screen py-20 px-4 md:px-12 relative overflow-hidden">

            {/* Cork board texture background */}
            <div
                className="absolute inset-0"
                style={{
                    background: '#C19A6B',
                    backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(139,90,43,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(160,110,60,0.15) 0%, transparent 50%),
            repeating-linear-gradient(45deg, transparent 0px, transparent 2px, rgba(101,67,33,0.03) 2px, rgba(101,67,33,0.03) 4px)
          `,
                }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050010]/60 via-transparent to-[#050010]/60" />

            {/* Wooden frame with nails */}
            <div className="absolute inset-0 border-[24px] shadow-[inset_0_0_60px_rgba(0,0,0,0.8)] pointer-events-none z-10"
                style={{
                    borderImage: 'linear-gradient(135deg, #3E2723, #5D4037, #4E342E, #3E2723) 1',
                    boxShadow: 'inset 0 0 60px rgba(0,0,0,0.8), 0 0 0 4px #2C1810'
                }}
            >
                {/* Corner nails */}
                {[
                    { top: '12px', left: '12px' },
                    { top: '12px', right: '12px' },
                    { bottom: '12px', left: '12px' },
                    { bottom: '12px', right: '12px' },
                ].map((pos, i) => (
                    <div key={i} className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 shadow-lg" style={pos} />
                ))}
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* JAM Poster as pinned element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
                    viewport={{ once: true }}
                    className="mb-16 flex justify-center"
                >
                    <div className="relative">
                        {/* Red push pins */}
                        <div className="absolute -top-5 left-12 w-7 h-7 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-2xl border-3 border-red-900 z-20"
                            style={{ boxShadow: '0 4px 10px rgba(0,0,0,0.5), inset 0 -2px 5px rgba(0,0,0,0.3)' }}
                        />
                        <div className="absolute -top-5 right-12 w-7 h-7 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-2xl border-3 border-red-900 z-20"
                            style={{ boxShadow: '0 4px 10px rgba(0,0,0,0.5), inset 0 -2px 5px rgba(0,0,0,0.3)' }}
                        />

                        {/* Banner with aged paper effect */}
                        <div className="relative px-12 py-8 shadow-2xl transform hover:rotate-0 transition-all duration-500"
                            style={{
                                background: 'linear-gradient(135deg, #FFFACD 0%, #FFEAA7 100%)',
                                boxShadow: '12px 12px 30px rgba(0,0,0,0.5), inset -2px -2px 10px rgba(0,0,0,0.1)',
                            }}
                        >
                            {/* Paper texture overlay */}
                            <div className="absolute inset-0 opacity-20"
                                style={{
                                    backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noise)" opacity="0.15" /%3E%3C/svg%3E")',
                                }}
                            />

                            {/* Coffee stain */}
                            <div className="absolute top-4 right-8 w-16 h-16 rounded-full opacity-10"
                                style={{ background: 'radial-gradient(circle, #8B4513 0%, transparent 70%)' }}
                            />

                            <h2 className="relative text-5xl md:text-6xl font-heading font-black text-center uppercase tracking-wider"
                                style={{
                                    color: '#8B4513',
                                    textShadow: '4px 4px 0px rgba(0,0,0,0.1), 2px 2px 0px rgba(255,215,0,0.2)',
                                }}
                            >
                                📋 Rules & Regulations
                            </h2>
                            <p className="relative text-center text-[#8B4513] font-mono text-sm mt-3 tracking-widest opacity-80">
                                JAM (JUST A MINUTE)
                            </p>

                            {/* Vintage stamp effect */}
                            <div className="absolute bottom-4 right-6 border-3 border-red-600 rounded px-3 py-1 transform rotate-12 opacity-60">
                                <span className="text-red-600 font-bold text-xs tracking-wider">OFFICIAL</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Notice board with pinned rule cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-12">
                    {rules.map((rule, index) => (
                        <motion.div
                            key={rule.id}
                            initial={{ opacity: 0, scale: 0.5, rotate: rule.rotation * 5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: rule.rotation }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, type: "spring", damping: 12, stiffness: 100 }}
                            onMouseEnter={() => setHoveredCard(rule.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                            className="relative group"
                        >
                            {/* Push pin with 3D effect */}
                            <motion.div
                                animate={hoveredCard === rule.id ? { y: -3, scale: 1.1 } : { y: 0, scale: 1 }}
                                className="absolute -top-4 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full shadow-2xl z-20"
                                style={{
                                    background: `radial-gradient(circle at 30% 30%, ${rule.pinColor}dd, ${rule.pinColor})`,
                                    border: '2px solid rgba(0,0,0,0.4)',
                                    boxShadow: `0 6px 15px rgba(0,0,0,0.4), inset 0 -2px 5px rgba(0,0,0,0.3), 0 0 20px ${rule.pinColor}40`,
                                }}
                            >
                                {/* Pin highlight */}
                                <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white opacity-60" />
                            </motion.div>

                            {/* Shadow under card */}
                            <div className="absolute inset-0 bg-black/20 blur-lg transform translate-y-2" style={{ rotate: `${rule.rotation}deg` }} />

                            {/* Sticky note card */}
                            <motion.div
                                animate={hoveredCard === rule.id ? {
                                    scale: 1.08,
                                    rotate: 0,
                                    y: -8,
                                    boxShadow: '15px 15px 40px rgba(0,0,0,0.5)',
                                } : {
                                    rotate: rule.rotation,
                                    y: 0,
                                }}
                                transition={{ type: "spring", stiffness: 250, damping: 18 }}
                                className="relative p-7 cursor-pointer"
                                style={{
                                    background: `linear-gradient(135deg, ${rule.color} 0%, ${rule.color}ee 100%)`,
                                    boxShadow: '10px 10px 25px rgba(0,0,0,0.4), inset -3px -3px 12px rgba(0,0,0,0.1), inset 3px 3px 8px rgba(255,255,255,0.3)',
                                    minHeight: '220px',
                                    border: '1px solid rgba(0,0,0,0.1)',
                                }}
                            >
                                {/* Crumpled paper texture */}
                                <div className="absolute inset-0 opacity-5"
                                    style={{
                                        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="200" height="200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="crumple"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="5" /%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23crumple)" /%3E%3C/svg%3E")',
                                    }}
                                />

                                {/* Scotch tape effect */}
                                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-20 h-7 opacity-25"
                                    style={{
                                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8) 20%, rgba(255,255,255,0.6) 80%, transparent)',
                                        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)',
                                    }}
                                />

                                {/* Icon with shadow */}
                                <div className="text-5xl mb-4 text-center drop-shadow-lg">
                                    {rule.icon}
                                </div>

                                {/* Title with handwritten font style */}
                                <h3 className="font-heading font-black text-xl mb-4 text-center text-[#2C1810] uppercase tracking-wide leading-tight"
                                    style={{ textShadow: '1px 1px 0px rgba(255,255,255,0.5)' }}
                                >
                                    {rule.title}
                                </h3>

                                {/* Rule text */}
                                <p className="text-sm text-[#3E2723] leading-relaxed text-center font-semibold px-2">
                                    {rule.text}
                                </p>

                                {/* Handwritten-style number with ink effect */}
                                <div className="absolute bottom-3 right-4 text-4xl font-black text-[#8B4513] opacity-15 italic transform -rotate-12">
                                    #{rule.id}
                                </div>

                                {/* Corner fold effect */}
                                <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-b-[20px] opacity-30"
                                    style={{ borderBottomColor: rule.color.replace(')', ', 0.5)').replace('rgb', 'rgba') }}
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Footer warning note with paperclip */}
                <motion.div
                    initial={{ opacity: 0, rotate: -2 }}
                    whileInView={{ opacity: 1, rotate: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 flex justify-center"
                >
                    <div className="relative">
                        {/* Paperclip */}
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-20 border-4 border-gray-400 rounded-full rounded-br-none opacity-60"
                            style={{
                                clipPath: 'polygon(0% 30%, 50% 30%, 50% 0%, 100% 0%, 100% 70%, 50% 70%, 50% 100%, 0% 100%)',
                                boxShadow: '2px 2px 5px rgba(0,0,0,0.3)'
                            }}
                        />

                        <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 px-10 py-5 shadow-2xl transform border-l-4 border-yellow-600"
                            style={{ boxShadow: '8px 8px 20px rgba(0,0,0,0.3)' }}
                        >
                            <p className="text-sm font-bold text-yellow-900 text-center tracking-wide">
                                ⚠️ <strong className="underline">IMPORTANT:</strong> Any violation of rules will result in immediate disqualification.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default RulesSection;
