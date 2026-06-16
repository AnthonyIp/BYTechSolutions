import type { Config } from "tailwindcss";

/**
 * Design tokens come from CSS variables defined in globals.css (ported 1:1 from the
 * Claude Design maquette). Tailwind maps them so components can use `bg-surface`,
 * `text-text-2`, `border-border`, etc. while theming stays driven by `data-theme`.
 */
const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-2": "var(--bg-2)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        text: "var(--text)",
        "text-2": "var(--text-2)",
        "text-3": "var(--text-3)",
        border: "var(--border)",
        "border-2": "var(--border-2)",
        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        "accent-soft": "var(--accent-soft)",
        mint: "var(--mint)",
        "on-accent": "var(--on-accent)",
        glass: "var(--glass)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-ibm-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "ds-sm": "var(--shadow-sm)",
        ds: "var(--shadow)",
        "ds-lg": "var(--shadow-lg)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      maxWidth: {
        site: "1240px",
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        floaty2: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(12px)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "pulse-ring": {
          "0%": { transform: "scale(.85)", opacity: "0.7" },
          "70%": { transform: "scale(1.4)", opacity: "0" },
          "100%": { opacity: "0" },
        },
        shimmer: { "0%": { backgroundPosition: "-468px 0" }, "100%": { backgroundPosition: "468px 0" } },
        scrolldot: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "80%": { transform: "translateY(14px)", opacity: "0" },
          "100%": { opacity: "0" },
        },
        loaderbar: { "0%": { left: "-45%" }, "100%": { left: "100%" } },
        popin: {
          "0%": { transform: "scale(.6)", opacity: "0" },
          "60%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        floaty2: "floaty2 7s ease-in-out infinite",
        "spin-slow": "spin-slow .9s linear infinite",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite",
        shimmer: "shimmer 1.5s linear infinite",
        scrolldot: "scrolldot 2s ease-in-out infinite",
        loaderbar: "loaderbar 1.1s ease-in-out infinite",
        popin: "popin .5s cubic-bezier(.22,1,.36,1)",
        "accordion-down": "accordion-down 0.3s cubic-bezier(.22,1,.36,1)",
        "accordion-up": "accordion-up 0.3s cubic-bezier(.22,1,.36,1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
