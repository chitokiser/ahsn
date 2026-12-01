import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF2FA",
          100: "#D6DFF1",
          600: "#1A3A7C",
          700: "#14306A",
          800: "#0F2557",
          900: "#0A1A3E",
        },
        gold: {
          50: "#FBF6E8",
          100: "#F4E7C1",
          500: "#C59B27",
          600: "#A8821C",
        },
        accent: { red: "#C8102E" },
      },
      fontFamily: {
        sans: ["Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
