/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1f1a17",
        paper: "#f6efe7",
        sand: "#efe4d4",
        accent: "#1d5b72",
        coral: "#e76f51",
      },
      boxShadow: {
        soft: "0 20px 60px -35px rgba(31, 26, 23, 0.5)",
      },
      borderRadius: {
        xl: "1.1rem",
      },
    },
  },
  plugins: [],
};
