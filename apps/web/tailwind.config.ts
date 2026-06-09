import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202A",
        paper: "#F7F8FA",
        park: {
          green: "#0B7A5A",
          mint: "#DDF7EA",
          blue: "#2563EB",
          gold: "#B7791F",
          coral: "#DB5A42"
        }
      },
      boxShadow: {
        soft: "0 14px 35px rgba(23, 32, 42, 0.08)"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};

export default config;
