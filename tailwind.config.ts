import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0C1424",
          950: "#080E18",
          900: "#0C1424",
          800: "#121C30",
          700: "#1B2944",
          600: "#2A3D5C",
        },
        ink: "#141A24",
        paper: "#F4F2ED",
        mist: "#E7E4DD",
        muted: "#5C6573",
        line: "#D8D4CB",
        accent: {
          DEFAULT: "#1F6FEB",
          50: "#EAF2FE",
          100: "#D4E4FC",
          600: "#1859C4",
        },
        cyan: {
          DEFAULT: "#1AA7C2",
          50: "#E6F7FB",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "72rem",
        prose: "40rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(12,20,36,0.05), 0 12px 32px rgba(12,20,36,0.06)",
        nav: "0 8px 30px rgba(12,20,36,0.12)",
      },
      letterSpacing: {
        tightish: "-0.03em",
      },
    },
  },
  plugins: [],
};

export default config;
