import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050506",
          soft: "#0a0a0c",
          raised: "#101014",
        },
        ink: {
          DEFAULT: "#f6f7fb",
          muted: "#a4abbd",
          faint: "#6b7185",
        },
        brand: {
          violet: "#4f8fd4",
          indigo: "#5a708f",
          cyan: "#5bbcd0",
          emerald: "#34c48a",
          amber: "#d3a341",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)",
        "brand-gradient":
          "linear-gradient(135deg, #5b9bd8 0%, #4f7fb0 55%, #3f6690 100%)",
        "brand-radial":
          "radial-gradient(120% 120% at 50% 0%, rgba(79,143,212,0.12) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.05), 0 24px 70px -28px rgba(0,0,0,0.85)",
        "glow-cyan": "0 0 36px -14px rgba(91,188,208,0.32)",
        "glow-violet": "0 0 34px -14px rgba(79,143,212,0.34)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 30px 70px -36px rgba(0,0,0,0.95)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "60px 60px" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "grid-pan": "grid-pan 24s linear infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
