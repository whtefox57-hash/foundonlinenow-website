import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Urban Nova" structure, blue palette.
        brand: {
          DEFAULT: "#2563EB", // primary blue
          deep: "#1D4ED8", // CTA hover / deeper blue
          soft: "#DBEAFE", // light fill
          softer: "#BFDBFE", // light accent
          whisper: "#6366F1", // sparing indigo accent
        },
        ink: "#0F172A",
        muted: "#64748B",
        canvas: "#F8FAFC",
        night: "#050D1E", // dark chapter (door reveal, finale)
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06)",
        lifted:
          "0 2px 4px rgba(15, 23, 42, 0.05), 0 16px 48px rgba(37, 99, 235, 0.12)",
        card: "0 1px 3px rgba(15, 23, 42, 0.05), 0 12px 32px rgba(15, 23, 42, 0.07)",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "float-delayed": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float-delayed 7s ease-in-out 1.2s infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
