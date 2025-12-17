/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        float2: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(8px, 6px)" },
        },
      },
      animation: {
        float: "float 3.5s ease-in-out infinite",
        float2: "float2 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
