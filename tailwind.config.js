/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#4B0082", // Indigo/Purple
                accent: "#FFD700",  // Gold
                highlight: "#39FF14", // Neon Green
                dark: "#1A0B2E",    // Dark Purple Background
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Orbitron', 'sans-serif'],
            },
            animation: {
                'spin-slow': 'spin 3s linear infinite',
                'pulse-fast': 'pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
