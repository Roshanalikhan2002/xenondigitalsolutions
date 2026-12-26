import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A0A0A",
          950: "#050505",
          900: "#0A0A0A",
          800: "#141414",
          700: "#1C1C1C",
          600: "#2A2A2A",
        },
        ink: "#FFFFFF",
        paper: "#111111",
        mist: "#E8E2DC",
        muted: "#B5AFA8",
        line: "#2E2E2E",
        accent: {
          DEFAULT: "#F97023",
          50: "#FDF1EA",
          100: "#F8D9CC",
          600: "#DB5510",
        },
        cyan: {
          DEFAULT: "#F97023",
          50: "#FDF1EA",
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
        card: "0 1px 2px rgba(0,0,0,0.05), 0 12px 32px rgba(0,0,0,0.06)",
        nav: "0 8px 30px rgba(0,0,0,0.12)",
      },
      letterSpacing: {
        tightish: "-0.03em",
      },
    },
  },
  plugins: [],
};

export default config;
