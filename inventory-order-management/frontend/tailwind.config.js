/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C1B1F",
        paper: "#F7F7F4",
        surface: "#FFFFFF",
        border: "#E4E2DA",
        primary: {
          DEFAULT: "#34306B",
          dark: "#241F52",
          light: "#544FA0",
        },
        accent: {
          DEFAULT: "#C8762A",
          light: "#E6A155",
        },
        success: "#1E7A4C",
        danger: "#B3261E",
        warn: "#B3261E",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,27,31,0.06), 0 1px 1px rgba(28,27,31,0.04)",
      },
    },
  },
  plugins: [],
};
