/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        ink: "var(--ink)",
        "ink-dim": "var(--ink-dim)",
        accent: "var(--accent)",
        "accent-2": "var(--accent-2)",
        teal: "var(--teal)",
        sand: "var(--sand)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
      },
      fontFamily: {
        display: ["Unbounded", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};
