import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ParticipantManager = ({ participants, setParticipants, onAddClick }) => {
    const [newName, setNewName] = useState("");
    const [isEditing, setIsEditing] = useState(null);
    const [editName, setEditName] = useState("");

    const addParticipant = (e) => {
        e.preventDefault();
        if (!newName.trim()) return;
        const newId = participants.length > 0 ? Math.max(...participants.map(p => p.id)) + 1 : 1;
        setParticipants([...participants, { id: newId, name: newName.trim() }]);
        setNewName("");
        if (onAddClick) onAddClick();
    };

    const removeParticipant = (id) => {
        setParticipants(participants.filter(p => p.id !== id));
        if (onAddClick) onAddClick();
    };

    const startEdit = (participant) => {
        setIsEditing(participant.id);
        setEditName(participant.name);
    };

    const saveEdit = (id) => {
        if (editName.trim()) {
            setParticipants(participants.map(p =>
                p.id === id ? { ...p, name: editName.trim() } : p
            ));
        }
        setIsEditing(null);
        setEditName("");
        if (onAddClick) onAddClick();
    };

    const cancelEdit = () => {
        setIsEditing(null);
        setEditName("");
    };

    const clearAll = () => {
        setParticipants([]);
        if (onAddClick) onAddClick();
    };

    return (
        <div className="glass-strong rounded-2xl p-5 h-full flex flex-col gradient-border relative overflow-hidden hover-lift">
            {/* Shimmer overlay */}
            <div className="absolute inset-0 shimmer pointer-events-none rounded-2xl" />

            <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="font-heading text-sm tracking-widest text-accent uppercase">
                    Speakers
                </h3>
                <motion.span
                    key={participants.length}
                    initial={{ scale: 1.3 }}
                    animate={{ scale: 1 }}
                    className="text-xs font-mono text-white/40 bg-white/5 px-3 py-1 rounded-full"
                >
                    {participants.length}
                </motion.span>
            </div>

            <form onSubmit={addParticipant} className="flex gap-2 mb-4 relative z-10">
                <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Add speaker..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:bg-white/8 transition-all duration-300"
                />
                <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-accent/20 hover:bg-accent/30 text-accent px-4 py-2 rounded-lg font-bold transition-colors duration-300 border border-accent/30"
                >
                    +
                </motion.button>
            </form>

            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1.5 pr-1 relative z-10">
                <AnimatePresence mode="popLayout">
                    {participants.map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, x: -30, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 30, scale: 0.9 }}
                            transition={{ type: "spring", damping: 20 }}
                            layout
                            className="flex justify-between items-center bg-white/[0.03] hover:bg-white/[0.07] p-3 rounded-lg group transition-all duration-200 border border-transparent hover:border-white/10"
                        >
                            <div className="flex items-center gap-3 flex-1">
                                <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-mono text-white/30 border border-white/10 flex-shrink-0">
                                    {i + 1}
                                </span>

                                {isEditing === p.id ? (
                                    <input
                                        type="text"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        onBlur={() => saveEdit(p.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') saveEdit(p.id);
                                            if (e.key === 'Escape') cancelEdit();
                                        }}
                                        autoFocus
                                        className="flex-1 bg-white/10 border border-accent/50 rounded px-2 py-1 text-sm text-white focus:outline-none"
                                    />
                                ) : (
                                    <span
                                        className="font-medium text-sm text-white/80 group-hover:text-white transition-colors flex-1"
                                        onDoubleClick={() => startEdit(p)}
                                        title="Double-click to edit"
                                    >
                                        {p.name}
                                    </span>
                                )}
                            </div>

                            <div className="flex gap-2">
                                {isEditing !== p.id && (
                                    <motion.button
                                        onClick={() => startEdit(p)}
                                        whileHover={{ scale: 1.2 }}
                                        className="text-white/20 hover:text-accent transition-colors text-xs opacity-0 group-hover:opacity-100"
                                        title="Edit"
                                    >
                                        ✏️
                                    </motion.button>
                                )}
                                <motion.button
                                    onClick={() => removeParticipant(p.id)}
                                    whileHover={{ scale: 1.2, rotate: 90 }}
                                    className="text-white/20 hover:text-red-400 transition-colors text-sm"
                                    title="Remove"
                                >
                                    ✕
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {participants.length > 0 && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={clearAll}
                    className="mt-3 text-xs text-white/20 hover:text-red-400 transition-colors relative z-10 font-mono tracking-wider"
                >
                    Clear All
                </motion.button>
            )}
        </div>
    );
};

export default ParticipantManager;
