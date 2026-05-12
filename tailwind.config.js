/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
         red:   "#C8102E",
  dark:  "#0d1117",   // ← updated
  dark2: "#0d1117",
  dark3: "#161b22",   // ← GitHub-style surface
  card:  "#1c2128",   // ← card bg
      },
      fontFamily: {
        bebas: ["'Bebas Neue'", "sans-serif"],
        raj:   ["'Rajdhani'", "sans-serif"],
        inter: ["'Inter'", "sans-serif"],
      },
      animation: {
        "fade-up":   "fadeUp 0.8s ease forwards",
        "fade-in":   "fadeIn 0.5s ease forwards",
        "ping-slow": "ping 2.5s cubic-bezier(0,0,0.2,1) infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        fadeUp: { "0%": { opacity: 0, transform: "translateY(30px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
      },
    },
  },
  plugins: [],
};