/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // STEPORA design system
        navy: "#111827", // primary / dark sections
        ivory: "#E8E5DF", // warm ivory
        champagne: "#B8A58A", // accent beige
        bg: "#F8F7F4", // page background
        ink: "#292929", // primary text
        ink2: "#777777", // secondary text
        terra: "#D97745", // highlight / accent
        line: "rgba(17,24,39,0.10)", // hairline dividers
      },
      fontFamily: {
        heading: ['"Manrope"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1600px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
