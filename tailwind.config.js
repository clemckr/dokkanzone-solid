/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        light: {
          primary: "#6750A4",
          "on-primary": "#FFFFFF",
          "primary-container": "#EADDFF",
          "on-primary-container": "#21005D",
          secondary: "#625B71",
          "on-secondary": "#FFFFFF",
          "secondary-container": "#E8DEF8",
          "on-secondary-container": "#1D192B",
          tertiary: "#7D5260",
          "on-tertiary": "#FFFFFF",
          "tertiary-container": "#FFD8E4",
          "on-tertiary-container": "#31111D",
          error: "#B3261E",
          "on-error": "#FFFFFF",
          "error-container": "#F9DEDC",
          "on-error-container": "#410E0B",
          outline: "#79747E",
          background: "#FFFBFE",
          "on-background": "#1C1B1F",
          surface: "#FFFBFE",
          "on-surface": "#1C1B1F",
          "surface-variant": "#E7E0EC",
          "on-surface-variant": "#49454F",
          "inverse-surface": "#313033",
          "inverse-on-surface": "#F4EFF4",
          "inverse-primary": "#D0BCFF",
          shadow: "#000000",
          "surface-tint": "#6750A4",
          "outline-variant": "#CAC4D0",
          scrim: "#000000",
        },
        dark: {
          primary: "#D0BCFF",
          "on-primary": "#381E72",
          "primary-container": "#4F378B",
          "on-primary-container": "#EADDFF",
          secondary: "#CCC2DC",
          "on-secondary": "#332D41",
          "secondary-container": "#4A4458",
          "on-secondary-container": "#E8DEF8",
          tertiary: "#EFB8C8",
          "on-tertiary": "#492532",
          "tertiary-container": "#633B48",
          "on-tertiary-container": "#FFD8E4",
          error: "#F2B8B5",
          "on-error": "#601410",
          "error-container": "#8C1D18",
          "on-error-container": "#F9DEDC",
          outline: "#938F99",
          background: "#1C1B1F",
          "on-background": "#E6E1E5",
          surface: "#1C1B1F",
          "on-surface": "#E6E1E5",
          "surface-variant": "#49454F",
          "on-surface-variant": "#CAC4D0",
          "inverse-surface": "#E6E1E5",
          "inverse-on-surface": "#313033",
          "inverse-primary": "#6750A4",
          shadow: "#000000",
          "surface-tint": "#D0BCFF",
          "outline-variant": "#49454F",
          scrim: "#000000",
        },
      },
      fontSize: {
        "body-small": [
          "0.75rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.025rem",
            fontWeight: "400",
          },
        ],
        "body-medium": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.015625rem",
            fontWeight: "400",
          },
        ],
        "body-large": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.03125rem",
            fontWeight: "400",
          },
        ],
        "label-small": [
          "0.6875rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "500",
          },
        ],
        "label-medium": [
          "0.75rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "500",
          },
        ],
        "label-large": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "500",
          },
        ],
        "title-small": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "500",
          },
        ],
        "title-medium": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.009375rem",
            fontWeight: "500",
          },
        ],
        "title-large": [
          "1.375rem",
          {
            lineHeight: "1.75rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
        "headline-small": [
          "1.5rem",
          {
            lineHeight: "2rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
        "headline-medium": [
          "1.75rem",
          {
            lineHeight: "2.25rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
        "headline-large": [
          "2rem",
          {
            lineHeight: "2.5rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
        "display-small": [
          "2.25rem",
          {
            lineHeight: "2.75rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
        "display-medium": [
          "2.8125rem",
          {
            lineHeight: "3.25rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
        "display-large": [
          "3.5625rem",
          {
            lineHeight: "4rem",
            letterSpacing: "0rem",
            fontWeight: "400",
          },
        ],
      },
      boxShadow: {
        "elevation-1":
          "0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)",
        "elevation-2":
          "0px 1px 2px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)",
        "elevation-3":
          "0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px rgba(0, 0, 0, 0.3)",
        "elevation-4":
          "0px 6px 10px 4px rgba(0, 0, 0, 0.15), 0px 2px 3px rgba(0, 0, 0, 0.3)",
        "elevation-5":
          "0px 8px 12px 6px rgba(0, 0, 0, 0.15), 0px 4px 4px rgba(0, 0, 0, 0.3)",
      },
      backgroundImage: ({ theme }) => {
        const lightPrimary = theme("colors.light.primary");
        const lightSurface = theme("colors.light.surface");
        const darkPrimary = theme("colors.dark.primary");
        const darkSurface = theme("colors.dark.surface");

        const getValue = (theme, opacity) => {
          const primary = theme === "light" ? lightPrimary : darkPrimary;
          const surface = theme === "light" ? lightSurface : darkSurface;
          return `linear-gradient(${primary}${opacity}, ${primary}${opacity}), linear-gradient(${surface}, ${surface})`;
        };

        return {
          "light-surface-1": getValue("light", "0D"),
          "light-surface-2": getValue("light", "14"),
          "light-surface-3": getValue("light", "1C"),
          "light-surface-4": getValue("light", "1F"),
          "light-surface-5": getValue("light", "24"),
          "dark-surface-1": getValue("dark", "0D"),
          "dark-surface-2": getValue("dark", "14"),
          "dark-surface-3": getValue("dark", "1C"),
          "dark-surface-4": getValue("dark", "1F"),
          "dark-surface-5": getValue("dark", "24"),
        };
      },
      transitionDuration: {
        short1: "50ms",
        short2: "100ms",
        short3: "150ms",
        short4: "200ms",
        medium1: "250ms",
        medium2: "300ms",
        medium3: "350ms",
        medium4: "400ms",
        long1: "450ms",
        long2: "500ms",
        long3: "550ms",
        long4: "600ms",
        "extra-long1": "700ms",
        "extra-long2": "800ms",
        "extra-long3": "900ms",
        "extra-long4": "1000ms",
      },
      transitionTimingFunction: {
        linear: "cubic-bezier(0, 0, 1, 1)",
        standard: "cubic-bezier(0.2, 0, 0, 1)",
        "standard-decelerate": "cubic-bezier(0, 0, 0, 1)",
        "standard-accelerate": "cubic-bezier(0.3, 0, 1, 1)",
        emphasized: "cubic-bezier(0.2, 0, 0, 1)",
        "emphasized-decelerate": "cubic-bezier(0.05, 0.7, 0.1, 1)",
        "emphasized-accelerate": "cubic-bezier(0.3, 0, 0.8, 0.15)",
      },
      gridTemplateColumns: (theme) => {
        const widths = theme("width");
        return Object.keys(widths).reduce((acc, key) => {
          return {
            ...acc,
            [`fill-${key}`]: `repeat(auto-fill, minmax(${widths[key]}, 1fr))`,
          };
        }, {});
      },
    },
  },
  plugins: [],
};
