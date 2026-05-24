/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FAF9F7",
          100: "#F5F2ED",
          200: "#EBE4DA",
          300: "#DDD4C6",
        },
        stone: {
          850: "#3D3A36",
          900: "#2C2A27",
          950: "#1A1917",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.2em",
      },
      boxShadow: {
        soft: "0 24px 80px -20px rgba(26, 25, 23, 0.12)",
        glass: "0 8px 32px rgba(26, 25, 23, 0.06)",
      },
      backdropBlur: {
        glass: "20px",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        "fade-up": "fadeUp 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
