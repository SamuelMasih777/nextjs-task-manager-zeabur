/** @type {import('tailwindcss').Config} */
<<<<<<< HEAD
const config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
=======
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
>>>>>>> b29ae4e (Initial commit from Madeline Vibe Coding Platform)
  ],
  theme: {
    extend: {
      colors: {
<<<<<<< HEAD
        bg: {
          DEFAULT: "#0b1220",
          2: "#0f172a"
        },
        card: "#0b1220",
        border: "rgba(148,163,184,0.18)"
      },
      boxShadow: {
        soft: "0 1px 0 rgba(255,255,255,0.04), 0 12px 32px rgba(0,0,0,0.35)"
=======
        surface: {
          1: "#0b1220",
          2: "#0f172a",
          3: "#111c33"
        },
        border: "rgba(148, 163, 184, 0.18)"
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0,0,0,.35)"
>>>>>>> b29ae4e (Initial commit from Madeline Vibe Coding Platform)
      }
    }
  },
  plugins: []
};
<<<<<<< HEAD

export default config;
=======
>>>>>>> b29ae4e (Initial commit from Madeline Vibe Coding Platform)
