import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Al-Mumtaz brand palette, sampled from the crest.
        emerald: { DEFAULT: "#02722E", dark: "#025624", bright: "#17A845" },
        lime: { DEFAULT: "#D6F27A", soft: "#EAF7C2" },
        gold: { DEFAULT: "#D4A526" },
        crimson: { DEFAULT: "#D4131B" },
        ink: { DEFAULT: "#04150B" },
        cream: { DEFAULT: "#F4F8EC" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      screens: { xs: "375px" },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "sun-rise": {
          "0%": { transform: "translateY(60px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "ray-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0) rotate(-4deg)" },
          "50%": { transform: "translateY(-10px) rotate(4deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s ease-out both",
        "sun-rise": "sun-rise 1.6s ease-out both",
        "ray-spin": "ray-spin 60s linear infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
