# 🎤 YATRA 2026 JAM Interactive Web System

An immersive, feature-rich web application for conducting **JAM (Just A Minute)** speaking competitions with stunning visual effects, intelligent topic selection, and Grand Finale mode.

![YATRA 2026](https://img.shields.io/badge/YATRA-2026-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-purple?style=for-the-badge&logo=vite)

## ✨ Features

### 🎨 Visual Excellence
- **Dual Modes**: Standard (multi-color) and Grand Finale (golden theme)
- **3D Spin Wheel**: Canvas-based rendering with smooth animations
- **Vintage Notice Board**: Cork texture UI for rules display
- **Custom Cursor**: Gold/green ring cursor with smooth tracking
- **Particle Effects**: Sparkles and confetti for celebrations

### 🎯 Smart Topic Management
- **20 Standard Topics**: Fun, engaging questions for early rounds
- **5 Priority Topics**: Automatically activated for final 3 participants
  - Racism & Society
  - Anime & Cartoons
  - Cricket Idol
  - Football Star
  - Education System
- **6 Grand Finale Topics**: Deep philosophical questions
- **Auto-deduplication**: No topic repeats

### 🎮 Interactive Features
- **Speaker Management**: Add, edit (double-click), remove participants
- **Auto-removal**: Speakers removed from wheel after their turn
- **Position Shuffling**: Randomized wheel positions after each spin
- **60-Second Timer**: Visual countdown with color transitions
- **Sound System**: Web Audio API with mute control

### ⌨️ Keyboard Shortcuts
- `F` - Toggle fullscreen
- `M` - Mute/unmute sounds
- `ESC` - Close popup

### 🏆 Grand Finale Mode
- 8-second spin duration (vs 6s standard)
- Golden color scheme throughout
- Enhanced sparkle particles
- Lightning flash effects
- Dramatic 3D tilt animations
- Trophy button icon

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/yatra-2026-jam.git
cd yatra-2026-jam

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the app in action!

### Build for Production

```bash
npm run build
npm run preview
```

## 🎯 How to Use

1. **Add Participants**: Enter names in the participant manager
2. **Choose Mode**: Standard or 🏆 Grand Finale
3. **Spin the Wheel**: Click the SPIN button
4. **View Winner**: See confetti animation and assigned topic
5. **Start Timer**: 60-second countdown begins
6. **Repeat**: Winner is auto-removed, wheel reshuffles

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite 5** - Build tool
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Canvas API** - Wheel rendering
- **Web Audio API** - Sound effects

## 📁 Project Structure

```
event/
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx
│   │   ├── RulesSection.jsx
│   │   ├── ParticipantManager.jsx
│   │   ├── SpinWheel.jsx
│   │   ├── Timer.jsx
│   │   ├── ResultPopup.jsx
│   │   └── SoundEffects.js
│   ├── data/
│   │   ├── participants.js
│   │   └── topics.js
│   ├── utils/
│   │   └── randomizer.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── images/
│       └── jam-poster.jpeg
└── package.json
```

## 🎨 Customization

### Adding Topics
Edit `src/data/topics.js`:
- `standardTopics` - Regular questions
- `priorityTopics` - Reserved for final 3
- `finaleTopics` - Grand Finale mode

### Changing Colors
Edit `tailwind.config.js` or `src/index.css`

### Adjusting Timer
Modify `initialTime` prop in `App.jsx` (default: 60 seconds)

## 🌐 Browser Support

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ⚠️ Mobile (touch-optimized, limited fullscreen)

## 📝 License

MIT License - feel free to use for your events!

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📧 Contact

For questions or support, reach out to the YATRA 2026 team.

---

**Built with ❤️ for YATRA 2026**
"# yatra-2026-jam" 
