/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cinema: {
          "black": "rgb(var(--bg) / <alpha-value>)",
          "dark": "rgb(var(--bg2) / <alpha-value>)",
          "card": "rgb(var(--card) / <alpha-value>)",
          "border": "rgb(var(--line) / <alpha-value>)",
          "gold": "rgb(var(--accent) / <alpha-value>)",
          "gold-light": "rgb(var(--accent2) / <alpha-value>)",
          "gold-dark": "rgb(var(--accent3) / <alpha-value>)",
          "cream": "rgb(var(--ink) / <alpha-value>)",
          "muted": "rgb(var(--mute) / <alpha-value>)",
          red: "#c0392b",
        },
      },
      fontFamily: {
        display: ["Bodoni Moda", "Georgia", "serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        accent: ["Italiana", "serif"],
      },
      letterSpacing: {
        cinematic: "0.25em",
        ultra: "0.4em",
      },
      backgroundImage: {
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        marquee: "marquee 45s linear infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        marquee: {
          from: { transform: "translateX(0%)" },
          to: { transform: "translateX(-50%)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
    },
  },
  plugins: [],
};
