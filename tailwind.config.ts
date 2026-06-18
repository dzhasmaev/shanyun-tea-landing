import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#03111f",
        section: "#061827",
        card: "#071d2d",
        gold: "#c99a5b",
        "gold-light": "#f0c987",
        cream: "#f8efe0",
        mist: "#aab6c3",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        gold: "0 18px 60px rgba(201, 154, 91, 0.14)",
        dusk: "0 24px 80px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "radial-gold": "radial-gradient(circle at 50% 0%, rgba(201,154,91,0.16), transparent 45%)",
      },
    },
  },
  plugins: [],
};

export default config;
