/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        yume: {
          background: "#F3F3F7",
          ink: "#26232A",
          line: "#ECEBF0",
          muted: "#8D8B95",
          pink: "#E52851",
          surface: "#FFFFFF",
        },
      },
      fontFamily: {
        inter: ["Inter"],
      },
    },
  },
  plugins: [],
}

