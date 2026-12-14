import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: "#06201C",
          900: "#0A2E28",
          800: "#0F3D35",
          700: "#16524A",
          600: "#1E6B60",
        },
        gold: {
          300: "#E8D29A",
          400: "#D9BA72",
          500: "#C9A24B",
          600: "#A9832F",
        },
        ivory: { 50: "#FFFDF8", 100: "#FAF6EC", 200: "#F0E9D6" },
        ink: "#10201D",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter Variable", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxe: "0 10px 40px -12px rgba(6,32,28,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
