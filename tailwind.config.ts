import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4ECE0",
        ink: "#14110F",
        teal: { DEFAULT: "#369C87", deep: "#1F6F5F" },
        ember: "#ED5220",
        tan: "#EFBD97",
        blush: "#F2B8C6",
      },
      fontFamily: {
        display: ["Arial Black", "Archivo Black", "system-ui", "sans-serif"],
        body: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        poster: "10px 10px 0 #14110F",
        posterSm: "6px 6px 0 #14110F",
      },
    },
  },
  plugins: [],
};
export default config;
