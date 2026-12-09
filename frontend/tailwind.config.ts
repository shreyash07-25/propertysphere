import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16302b",      // deep pine: sidebar and headings
        pine: "#1f4d43",
        brass: "#b8873b",    // brass accent: active nav, primary buttons
        stone: "#f5f4f0",    // page background
        line: "#e3e0d8",     // borders
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "-apple-system", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
