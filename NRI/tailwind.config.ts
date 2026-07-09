import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      boxShadow: {
        soft: "0 12px 30px rgba(15, 23, 42, 0.08)",
        glass: "0 8px 32px rgba(15, 61, 145, 0.12)",
        card: "0 2px 20px rgba(15, 61, 145, 0.08)",
        premium: "0 20px 60px rgba(15, 61, 145, 0.15)",
      },
      colors: {
        primary: {
          50: "#eef4ff",
          100: "#d9e5ff",
          200: "#bccdff",
          300: "#8eaaff",
          400: "#5a7dfc",
          500: "#0F3D91",
          600: "#0c3277",
          700: "#092760",
          800: "#071d4a",
          900: "#041333",
          950: "#020a1a",
        },
        secondary: {
          50: "#fffdf0",
          100: "#fff9d6",
          200: "#fff3ad",
          300: "#ffe973",
          400: "#F6B100",
          500: "#d99c00",
          600: "#b38200",
          700: "#8c6600",
          800: "#664a00",
          900: "#403000",
          950: "#1a1300",
        },
        accent: {
          gold: "#F6B100",
          navy: "#0F3D91",
        },
      },
      fontFamily: {
        heading: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-down": "slideDown 0.4s ease-out forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "counter": "counter 2s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-pattern":
          "linear-gradient(135deg, rgba(15,61,145,0.95) 0%, rgba(15,61,145,0.7) 50%, rgba(15,61,145,0.4) 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;