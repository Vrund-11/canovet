import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          orange: "#FF6B35",
          "orange-light": "#FFF0E6",
          blue: "#2D8EFF",
          "blue-light": "#E6F2FF",
          peach: "#FFF8F3",
          dark: "#111827",
        }
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Quicksand", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;