/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // === Brand colours from the Sithuwillata Athwelak brand articulation ===
        brand: {
          maroon: "#5E1118", // primary — headings, buttons, accents
          "maroon-deep": "#480D12", // hover states, dark surfaces
          ink: "#2F0A0D", // deepest — photo overlays, darkest text
          cream: "#FBF5F1", // warm off-white page background
          "cream-deep": "#F4E9E2", // deeper cream for image placeholders
          blush: "#F8EEEA", // soft blush card fill
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        // One clean grotesque for headings and body — calm, editorial
        display: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
        // Quiet serif reserved for the wordmark and select accents
        serif: ['"Source Serif 4"', "Georgia", "serif"],
      },
      maxWidth: {
        container: "1280px",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        // Soft, warm maroon-tinted shadows — never harsh grey drops
        soft: "0 10px 32px rgba(94, 17, 24, 0.06)",
        lift: "0 20px 56px rgba(94, 17, 24, 0.12)",
        card: "0 1px 3px rgba(94,17,24,0.04), 0 14px 40px rgba(94,17,24,0.06)",
        glass: "0 12px 40px rgba(94, 17, 24, 0.10)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};
