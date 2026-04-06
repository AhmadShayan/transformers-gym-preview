import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          300: "#fdd96a",
          400: "#f9c846",
          500: "#f5b301",  // primary gold
          600: "#d19800",
          700: "#9b7000",
        },
        night: "#0a0a0a",
        carbon: "#141414",
        iron: "#1f1f1f",
        ash: "#2d2d2d",
        bone: "#fafafa",
      },
      fontFamily: {
        display: ['"Anton"', 'Impact', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        "rise": "rise 0.9s ease-out forwards",
        "pulse-gold": "pulseGold 2.5s ease-in-out infinite",
      },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(40px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pulseGold: { "0%,100%": { boxShadow: "0 0 0 0 rgba(245,179,1,0.5)" }, "50%": { boxShadow: "0 0 0 14px rgba(245,179,1,0)" } },
      },
    },
  },
  plugins: [],
};

export default config;
