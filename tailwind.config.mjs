/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0b1220",
          2: "#0f172a"
        },
        card: "#0b1220",
        border: "rgba(148,163,184,0.18)"
      },
      boxShadow: {
        soft: "0 1px 0 rgba(255,255,255,0.04), 0 12px 32px rgba(0,0,0,0.35)"
      }
    }
  },
  plugins: []
};

export default config;
