import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#050b12", 900: "#071019", 800: "#0b1622", 700: "#101f2e", 600: "#172b3d" },
        brand: { DEFAULT: "#12b0ea", bright: "#26c6ff", deep: "#0a7fb5" },
        gold: { DEFAULT: "#f5a623", soft: "#ffc45c" }
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
      boxShadow: {
        glow: "0 0 0 1px rgba(18,176,234,.35), 0 20px 60px -20px rgba(18,176,234,.45)",
        card: "0 20px 50px -30px rgba(0,0,0,.9)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(60% 70% at 70% 40%, rgba(18,176,234,.16), transparent 70%)"
      }
    }
  },
  plugins: []
};

export default config;
