// Web Audio API Sound Manager
class SoundManager {
    constructor() {
        this.sounds = {};
        this.audioContext = null;
    }

    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // Generate a simple beep tone
    playTone(frequency, duration, type = 'sine') {
        this.init();
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    playSpin() {
        // Spinning wheel sound (rising tone)
        this.init();
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.5);
        oscillator.type = 'sawtooth';

        gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.5);
    }

    playWin() {
        // Victory sound (triumphant chord)
        this.init();
        const now = this.audioContext.currentTime;

        // Play a chord (C major: C, E, G)
        [523.25, 659.25, 783.99].forEach((freq, index) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.frequency.value = freq;
            osc.type = 'triangle';

            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 1.5);

            osc.start(now + index * 0.05);
            osc.stop(now + 1.5);
        });
    }

    playTick() {
        // Clock tick (short click)
        this.playTone(800, 0.05, 'square');
    }

    playBell() {
        // Bell sound (multiple harmonics)
        this.init();
        const now = this.audioContext.currentTime;

        [1000, 1500, 2000].forEach((freq, index) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.frequency.value = freq;
            osc.type = 'sine';

            gain.gain.setValueAtTime(0.2 / (index + 1), now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 2);

            osc.start(now);
            osc.stop(now + 2);
        });
    }

    playClick() {
        // UI click
        this.playTone(400, 0.08, 'square');
    }
}

const soundManager = new SoundManager();

export const useGameSounds = () => {
    return {
        playSpin: () => soundManager.playSpin(),
        playTick: () => soundManager.playTick(),
        playWin: () => soundManager.playWin(),
        playBell: () => soundManager.playBell(),
        playClick: () => soundManager.playClick(),
    };
};
