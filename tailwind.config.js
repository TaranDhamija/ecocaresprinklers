export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#DDE5D8",
        secondary: "#FAF8F3",
        accent: "#C2A878",
        background: "#FFFFFF",
        text: "#2B2B2B",
        highlight: "#EEF1EC",
        forest: {
          50: "#FAF8F3",
          200: "#DDE5D8",
          500: "#C2A878",
          700: "#A98F61",
          900: "#2B2B2B",
        },
        sage: {
          500: "#7B7367",
          600: "#6E675D",
          700: "#5F584F",
        },
      },
      fontFamily: {
        display: ["Georgia", "ui-serif", "serif"],
      },
    },
  },
  plugins: [],
};
