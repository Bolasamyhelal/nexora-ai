import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#03050a",
        platinum: "#e8eefc",
        aurora: "#62f5ff",
        venom: "#9cff6a",
        gold: "#d6b15e",
        danger: "#ff5570"
      },
      boxShadow: {
        glow: "0 0 40px rgba(98,245,255,0.22)",
        gold: "0 0 50px rgba(214,177,94,0.18)"
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"]
      }
    }
  },
  plugins: []
};

export default config;
