/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /*
         * Brand colours derived from the Sithuwillata Athwelak logo.
         *
         * Contrast rules this palette is built to keep:
         *   - charcoal on cream is 10.4:1, so body copy stays legible even at
         *     75% opacity (4.9:1).
         *   - ochre is the ONLY yellow-family tone allowed on light surfaces
         *     for text (6.2:1). Raw yellow on cream is 1.7:1, effectively
         *     invisible, so it is reserved for dark surfaces and solid fills.
         *   - cream is deliberately less saturated than the logo yellow so
         *     white cards separate from the page instead of blending into it.
         */
        brand: {
          yellow: "#F4B400", // logo yellow: fills and dark-surface accents only
          "yellow-soft": "#FBD979",
          "yellow-deep": "#C98A00", // hover, and yellow that must carry weight
          ochre: "#7A5600", // small accent text on light surfaces
          charcoal: "#3A3A37", // headings and body
          "charcoal-deep": "#2A2A27", // dark surfaces
          ink: "#1C1C1A", // deepest: photo overlays, darkest text
          cream: "#FCF8F0", // warm page background
          "cream-deep": "#F4EBDA", // tinted bands and placeholders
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
        // Soft, warm charcoal-tinted shadows, never harsh grey drops
        soft: "0 10px 32px rgba(58, 58, 55, 0.07)",
        lift: "0 20px 56px rgba(58, 58, 55, 0.13)",
        card: "0 1px 2px rgba(58,58,55,0.05), 0 14px 40px rgba(58,58,55,0.07)",
        glow: "0 10px 30px rgba(201, 138, 0, 0.28)",
        glass: "0 12px 40px rgba(58, 58, 55, 0.10)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Slow drift for the soft blooms behind dark statement panels.
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(3%, -4%, 0) scale(1.08)" },
        },
        // Sheen that sweeps a button once on hover.
        sheen: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        drift: "drift 18s ease-in-out infinite",
        "drift-slow": "drift 26s ease-in-out infinite reverse",
        sheen: "sheen 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
