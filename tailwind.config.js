module.exports = {
  content: [
    "./src/**/*.{tsx,ts}",
    "./components/**/*.{tsx,ts}",
    "./modules/**/*",
    "./src/...",
  ],
  darkMode: "class", // or 'media' or 'class'
  theme: {
    extend: {
      
     
      spacing: {
        65: "17.5rem",
      },
    },
    fontFamily: {
      // sans: ["Inter", "sans-serif"],
      // poppins: ["Poppins", "Inter", "sans-serif"],
      // avantBold: ["AvantBold"],
      // inkFree: ["inkFree"],
    },
    screens: {
      customScreen: "320px",
      xxs: "350px",
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "2k": "2530px",
      "4k": "3500px",
      tall: { raw: "(min-height: 900px)" },
    },
  },
  variants: {
    extend: {},
  },
  // eslint-disable-next-line global-require
  plugins: [],
};