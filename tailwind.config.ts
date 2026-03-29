import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10233E",
        mist: "#F4F7FB",
        line: "#D8E0EA",
        success: "#1F7A5A",
        danger: "#C33C36",
        accent: "#225C9E"
      },
      boxShadow: {
        panel: "0 18px 45px -24px rgba(16, 35, 62, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
