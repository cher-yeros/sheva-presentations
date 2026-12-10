/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#17304D",
          deep: "#0F2136",
        },
        sheva: {
          DEFAULT: "#0168FD",
          soft: "#E8F1FF",
        },
        gold: {
          DEFAULT: "#D4A02C",
          soft: "#F7EFD9",
        },
        slate: "#5B7083",
        panel: "#EEF2F7",
        border: "#DDE3EA",
        muted: "#8FA3B8",
        green: "#1F8A70",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(23, 48, 77, 0.06), 0 1px 2px rgba(23, 48, 77, 0.04)",
        elevated:
          "0 12px 40px rgba(23, 48, 77, 0.12), 0 2px 8px rgba(23, 48, 77, 0.06)",
        glow: "0 0 0 1px rgba(1, 104, 253, 0.12), 0 8px 28px rgba(1, 104, 253, 0.15)",
      },
      letterSpacing: {
        eyebrow: "0.2em",
      },
      fontSize: {
        eyebrow: ["22px", { lineHeight: "1.2", letterSpacing: "0.2em" }],
        body: ["30px", { lineHeight: "1.35" }],
        "card-title": ["38px", { lineHeight: "1.2" }],
        "slide-title": ["64px", { lineHeight: "1.12" }],
        hero: ["88px", { lineHeight: "1.05" }],
        caption: ["24px", { lineHeight: "1.35" }],
      },
      backgroundImage: {
        "sheva-mesh":
          "radial-gradient(at 0% 0%, rgba(1,104,253,0.18) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(212,160,44,0.14) 0px, transparent 45%)",
      },
    },
  },
  plugins: [],
};
