import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0A1322",
          900: "#101C32",
          800: "#17243B",
          700: "#20314F",
          600: "#2D4268",
        },
        emergency: {
          DEFAULT: "#E53945",
          hover: "#C92A35",
          light: "#FDECEC",
        },
        medical: {
          DEFAULT: "#16A36A",
          hover: "#128757",
          light: "#E8F8F0",
        },
        surface: {
          light: "#F3F5F8",
          card: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#253248",
          muted: "#5A6B85",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(16, 28, 50, 0.06), 0 2px 6px -1px rgba(16, 28, 50, 0.04)",
        "card-dark": "0 4px 20px -2px rgba(0, 0, 0, 0.35)",
        emergency: "0 8px 24px -4px rgba(229, 57, 69, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
