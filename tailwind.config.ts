import type { Config } from "tailwindcss";
import { colors, fonts, gradients, radius, shadow, motion, layout } from "./src/theme/tokens";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "480px", md: "768px", lg: "1024px", xl: "1200px", "2xl": "1440px" },
    extend: {
      colors: { ...colors },
      fontFamily: { display: [...fonts.display], sans: [...fonts.sans] },
      borderRadius: { ...radius },
      boxShadow: { ...shadow },
      backgroundImage: { ...gradients },
      spacing: { gutter: layout.gutterMobile, "gutter-lg": layout.gutterDesktop, ticker: layout.tickerHeight, header: layout.headerHeight },
      maxWidth: { content: layout.maxContent, prose: layout.prose },
      transitionTimingFunction: { header: motion.header.easing, drawer: motion.drawer.easing },
      transitionDuration: { header: motion.header.duration, drawer: motion.drawer.duration, overlay: motion.overlay.duration },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "toast-in": { from: { opacity: "0", transform: "translateY(-8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "toast-in": "toast-in 250ms ease-out",
        "fade-in": "fade-in 300ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
