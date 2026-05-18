import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        coral: "#ff6b57",
        sand: "#f8efe5",
        gold: "#f6c453",
        teal: "#9fe3d7",
      },
      boxShadow: {
        card: "0 20px 60px rgba(15, 23, 42, 0.12)",
      },
      backgroundImage: {
        "mesh-radial":
          "radial-gradient(circle at top left, rgba(246,196,83,0.22), transparent 26%), radial-gradient(circle at 80% 10%, rgba(159,227,215,0.2), transparent 28%), radial-gradient(circle at bottom right, rgba(255,107,87,0.16), transparent 30%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 12s linear infinite",
      },
      fontFamily: {
        display: ['"Avenir Next"', '"Segoe UI"', "sans-serif"],
        body: ['"Avenir Next"', '"Helvetica Neue"', '"Segoe UI"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
