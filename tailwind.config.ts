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
        ink: "#111111",
        paper: "#F6F3F0",
        mist: "#E8E2DC",
        muted: "#5C564F",
        line: "#E3DBD3",
        accent: {
          DEFAULT: "#C4420C",
          50: "#FDF1EA",
          100: "#F8D9CC",
          600: "#9E350A",
        },
        cyan: {
          DEFAULT: "#C4420C",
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
