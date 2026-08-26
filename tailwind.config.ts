import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Verde gasolina oscuro — color principal de la identidad de marca
        brand: {
          50: "#eefbf3",
          100: "#d6f5e1",
          200: "#aeebc7",
          300: "#79d9a7",
          400: "#45bf84",
          500: "#22a568",
          600: "#158354",
          700: "#106846",
          800: "#0f5239",
          900: "#0d4330",
          950: "#062b1e",
        },
        // Ámbar/naranja — precios, CTA y acentos de "combustible"
        fuel: {
          50: "#fffaeb",
          100: "#fff0c6",
          200: "#ffe088",
          300: "#ffc94a",
          400: "#ffb020",
          500: "#f99107",
          600: "#dd6d02",
          700: "#b74c06",
          800: "#943a0c",
          900: "#7a300e",
        },
        // Gris carbón — textos y superficies oscuras (asfalto/carretera)
        carbon: {
          50: "#f6f7f7",
          100: "#e3e5e6",
          200: "#c7cbcd",
          300: "#a1a7ab",
          400: "#767f84",
          500: "#5c656a",
          600: "#4b5257",
          700: "#3e4448",
          800: "#2a2f32",
          900: "#1a1d1f",
          950: "#0e1011",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(14, 16, 17, 0.06)",
        softer: "0 12px 32px rgba(14, 16, 17, 0.10)",
        glow: "0 0 0 1px rgba(21, 131, 84, 0.10), 0 8px 24px rgba(21, 131, 84, 0.14)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        "road-line": "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 28px, transparent 28px, transparent 56px)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
        "fade-up": "fade-up 0.35s ease-out both",
        "fade-in": "fade-in 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
