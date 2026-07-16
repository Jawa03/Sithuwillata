/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // === Brand colours derived from the Sithuwillata Athwelak logo ===
        brand: {
          yellow: "#F4B400", // primary logo yellow
          "yellow-soft": "#F8C53A",
          "yellow-deep": "#D99A00",
          // Darkened golden-brown for small text on cream/white (≥4.5:1 contrast)
          ochre: "#8A6400",
          charcoal: "#4A4A48", // logo charcoal grey — headings & body
          "charcoal-deep": "#33332F", // hover states, dark surfaces
          ink: "#2A2A28", // deepest — photo overlays, darkest text
          cream: "#FFF8E5", // soft warm page background
          "cream-deep": "#FCEFC9", // deeper cream for card fills / placeholders
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        // Clean editorial serif for headings (even, upright letterforms)
        display: ['"Lora"', "Georgia", "serif"],
        // Clean sans for body / UI
        sans: ['"Inter"', "system-ui", "sans-serif"],
        // Serif accents (wordmark, italic highlights) share the display face
        serif: ['"Lora"', "Georgia", "serif"],
      },
      maxWidth: {
        container: "1280px",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        // Soft, warm charcoal-tinted shadows — never harsh grey drops
        soft: "0 10px 32px rgba(74, 74, 72, 0.08)",
        lift: "0 20px 56px rgba(74, 74, 72, 0.14)",
        card: "0 1px 3px rgba(74,74,72,0.04), 0 14px 40px rgba(74,74,72,0.07)",
        glow: "0 12px 40px rgba(244, 180, 0, 0.35)",
        glass: "0 12px 40px rgba(74, 74, 72, 0.10)",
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
