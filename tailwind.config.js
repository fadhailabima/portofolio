const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", md: "2rem" }
    },
    extend: {
      colors: {
        // Muted body text
        primary: "#A1A1AA",
        // Headings / strong text
        secondary: "#F4F4F5",
        // Single accent, used sparingly
        accent: "#7DD3FC",
        base_col: "#0B0B0D",
        base_col_darker: "#121215",
        line: "#232327"
      },
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono]
      },
      maxWidth: {
        site: "68rem"
      }
    }
  },
  plugins: []
};
