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
        "primary-cyan": "#0AD5DD",
        "primary-blue": "#26a9d9",
        "primary-tosca": "#50EEC8",
      },
      backgroundImage: {
        "auth-bg": "url(/images/auth-bg.jpg)",
        "main-bg-1": "url(/images/main-bg-1.png)",
        "main-bg-2": "url(/images/main-bg-2.png)",
        "main-bg-3": "url(/images/main-bg-3.png)",
        "profile-bg": "url(/images/profile-bg.png)",
        "about1": "url(/images/about1.png)",
        "aboutlin": "url(/images/aboutlin.png"
      },
    },
  },
  plugins: [],
};
export default config;
