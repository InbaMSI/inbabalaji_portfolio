module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { 900: "#0f1724", 800: "#111827" },
        teal: { 400: "#2dd4bf", 300: "#34d399" }
      }
    },
  },
  plugins: [],
}