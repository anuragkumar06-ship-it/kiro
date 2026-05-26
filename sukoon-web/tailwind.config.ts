import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Brand palette derived from the Sukoon logo
        teal: {
          50: "#EEF6F3",
          100: "#D6EAE2",
          200: "#A6D0C0",
          300: "#74B49B",
          400: "#3F8E72",
          500: "#1B7A66",
          600: "#0E5C4E", // Primary
          700: "#0A4A3E",
          800: "#073A30",
          900: "#042822",
        },
        saffron: {
          50: "#FBF3E3",
          100: "#F6E3BD",
          200: "#EFCB85",
          300: "#E5AE4D",
          400: "#D58F1E", // Accent
          500: "#B5751A",
          600: "#8E5A14",
          700: "#6B430F",
        },
        cream: {
          50: "#FBF8F1",
          100: "#FAF6EE",
          200: "#F2EBD9",
          300: "#E8DFC9",
        },
        ink: {
          50: "#F4F2EE",
          100: "#E5E1DA",
          200: "#C9C4BB",
          300: "#9A9388",
          400: "#6B655B",
          500: "#3D3934",
          600: "#23201D",
          700: "#1A1815", // Body text
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        devanagari: ["var(--font-tiro)", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6vw, 4.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4.8vw, 3.75rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.875rem, 3.6vw, 2.75rem)", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20, 16, 10, 0.04), 0 8px 24px -12px rgba(20, 16, 10, 0.10)",
        card: "0 1px 0 rgba(20,16,10,0.04), 0 12px 40px -16px rgba(20,16,10,0.16)",
        ring: "0 0 0 1px rgba(14, 92, 78, 0.12)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.06 0 0 0 0 0.05 0 0 0 0 0.04 0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-in": "fade-in 0.7s ease-out both",
        "marquee": "marquee 40s linear infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
