import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coast: { DEFAULT: "#1a4d5c", light: "#2d6f82" },
        forest: { DEFAULT: "#2d4a3e", muted: "#4a6b5a" },
        sand: { DEFAULT: "#e8dfd3", dark: "#d4c8b8" },
        terracotta: { DEFAULT: "#c45c3e", dark: "#9e452c" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
