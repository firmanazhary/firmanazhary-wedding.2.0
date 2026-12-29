import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        script: ["var(--font-script)", "cursive"],
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#F9F4EC",
          200: "#EFE6D8",
          300: "#E2D4C0",
        },
        sage: {
          100: "#EAEFE7",
          200: "#D5DFCE",
          400: "#8FA382",
          600: "#5F7453",
          700: "#4A5C40",
        },
        mauve: {
          100: "#F4ECF0",
          300: "#D8BFD0",
          500: "#9E7B90",
          700: "#6E5263",
        },
        taupe: {
          600: "#6D625B",
          700: "#544A44",
          800: "#3D3530",
        },
      },
    },
  },
  plugins: [],
};

export default config;
