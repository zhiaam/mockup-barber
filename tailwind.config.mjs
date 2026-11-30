/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    container: {
      center: true,
      padding: "15px",
    },

    screens: {
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },

    fontFamily: {
      primary: "var(--font-dmSans)",
      secondary: "var(--font-barlow)",
    },

    extend: {
      colors: {
        primary: "#111111",      // deep black
        secondary: "#9CA3AF",   // muted gray text
        accent: "#C19A6B",      // warm gold / bronze
        background: "#F5F5F4",  // warm light background
        surface: "#FFFFFF",
        border: "#262626",
      },

      boxShadow: {
        custom: "0px 4px 40px rgba(0,0,0,0.08)",
      },

      backgroundImage: {
        hero: "url('/assets/img/hero/bg.jpg')",
      },
    },
  },

  plugins: [require("tailwindcss-animate")],
};