/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        hitGlow: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '1' },
          '100%': { transform: 'scale(1.1)', opacity: '0' },
        },
        beatPulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
        },
        missShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-8px)' },
          '75%': { transform: 'translateX(8px)' },
        },
        screenFlash: {
          '0%': { opacity: '0' },
          '20%': { opacity: '0.25' },
          '100%': { opacity: '0' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-60px)', opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        hitGlow: 'hitGlow 0.35s ease-out forwards',
        beatPulse: 'beatPulse 0.25s ease-in-out',
        missShake: 'missShake 0.3s ease-in-out',
        screenFlash: 'screenFlash 0.3s ease-out forwards',
        floatUp: 'floatUp 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}
