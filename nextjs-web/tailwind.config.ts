import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#092c6c",
          blue: "#1558c0",
          sky: "#1d6fe8",
          tint: "#f3f7ff"
        }
      }
    }
  },
  plugins: []
};
export default config;
