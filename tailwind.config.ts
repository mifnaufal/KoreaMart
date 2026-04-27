import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#C8410A",
        primaryLight: "#F4632A",
        accent: "#E8B84B",
        success: "#2E7D32",
        bg: "#FFFBF5",
        surface: "#FFF4E8",
        border: "#E8D5B7",
        text: "#1A0F00",
      },
    },
  },
  plugins: [],
};

export default config;
