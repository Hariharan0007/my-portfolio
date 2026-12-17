/** @type {import('tailwindcss').Config} */

// The whole site uses the `cyan` scale as "the accent". Mapping it to CSS
// variables lets the runtime theme switcher recolour every component.
const accent = "rgb(var(--accent-rgb) / <alpha-value>)";
const accentSoft = "rgb(var(--accent-soft-rgb) / <alpha-value>)";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cyan: {
          100: accentSoft,
          200: accentSoft,
          300: accentSoft,
          400: accent,
          500: accent,
          600: accent,
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Archivo", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
