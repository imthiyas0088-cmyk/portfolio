/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#EA580C",
        secondary: "#F97316",
        accent: "#FB923C",
        background: "#0F172A",
        cards: "#1E293B",
        text: "#F8FAFC",
        mutedText: "#94A3B8",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        space: ["Space Grotesk", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 3s',
        'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'typing': 'typing 3.5s steps(40, end), blink-caret .75s step-end infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(5deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 0.2, filter: 'blur(40px)' },
          '50%': { opacity: 0.5, filter: 'blur(60px)' },
        }
      }
    },
  },
  plugins: [],
}
