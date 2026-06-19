/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1A1F1C",
        paper: "#F5F4EF",
        surface: "#FFFFFF",
        border: "#E2DFD2",
        primary: {
          DEFAULT: "#1E3A2F",
          dark: "#142A21",
          light: "#2F5743",
        },
        accent: {
          DEFAULT: "#B08D45",
          light: "#D1AD68",
          dark: "#8C6F35",
        },
        success: "#1F8A55",
        danger: "#A6342B",
        warn: "#B08D45",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(26,31,22,0.06), 0 1px 1px rgba(26,31,22,0.05)",
        lifted: "0 4px 16px rgba(26,31,22,0.08), 0 1px 2px rgba(26,31,22,0.06)",
      },
    },
  },
  plugins: [],
};
