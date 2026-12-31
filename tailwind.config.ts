import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const color = (name: string) => `hsl(var(--${name}))`;

const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      colors: {
        border: color("border"),
        ring: color("ring"),
        background: color("background"),
        foreground: color("foreground"),
        card: { DEFAULT: color("card"), foreground: color("card-foreground") },
        muted: {
          DEFAULT: color("muted"),
          foreground: color("muted-foreground"),
        },
        primary: {
          DEFAULT: color("primary"),
          foreground: color("primary-foreground"),
        },
        sign: { DEFAULT: color("sign"), foreground: color("sign-foreground") },
      },
      boxShadow: {
        float: "var(--shadow-float)",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;

export default config;
