/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F7F7",
        ink: "#111111",
        muted: "#5F5F5F",
        accent: "var(--color-accent, #255DE0)",
        surface: "#FFFFFF",
        pill: "#C9C9C9",
        "grid-line": "#E5E5E5",
        "border-dark": "#111111",
        "border-light": "#E5E5E5",
        "surface-dim": "#dadada",
        "surface-container-low": "#f3f3f3",
        "surface-container": "#eeeeee",
        "surface-container-high": "#e8e8e8",
        "surface-container-highest": "#e2e2e2",
        error: "#ba1a1a",
      },
      fontFamily: {
        headline: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderWidth: {
        '1.5': '1.5px',
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2.5rem',
        'space-2xl': '4rem',
        'space-3xl': '6rem',
        'margin': '2rem',
        'margin-mobile': '1rem',
      },
      borderRadius: {
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
};
