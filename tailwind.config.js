/** @type {import('tailwindcss').Config} */
// Design tokens (colours, spacing, type scale) are taken from the original site.
// Only change: `rounded-full` is now a real circle/pill (the original value was 0.75rem).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      "colors": {
            "surface-variant": "#e3e2df",
            "surface-container-lowest": "#ffffff",
            "inverse-primary": "#ffb3b4",
            "outline": "#877272",
            "error": "#ba1a1a",
            "on-primary": "#ffffff",
            "secondary": "#775a00",
            "outline-variant": "#dac0c0",
            "on-primary-fixed": "#40000b",
            "on-tertiary-container": "#e97230",
            "primary": "#390009",
            "on-secondary-fixed-variant": "#5a4300",
            "inverse-on-surface": "#f2f1ed",
            "secondary-container": "#fece57",
            "primary-fixed": "#ffdada",
            "surface-container-low": "#f4f4f0",
            "on-error": "#ffffff",
            "on-primary-container": "#db767b",
            "tertiary-container": "#501d00",
            "surface-container": "#efeeea",
            "on-tertiary-fixed-variant": "#7a3000",
            "error-container": "#ffdad6",
            "surface-container-highest": "#e3e2df",
            "on-secondary": "#ffffff",
            "on-primary-fixed-variant": "#7b2c32",
            "on-background": "#1b1c1a",
            "on-tertiary": "#ffffff",
            "secondary-fixed": "#ffdf98",
            "tertiary": "#2f0e00",
            "tertiary-fixed": "#ffdbcb",
            "on-tertiary-fixed": "#341000",
            "secondary-fixed-dim": "#eec14b",
            "inverse-surface": "#2f312e",
            "on-error-container": "#93000a",
            "surface": "#faf9f5",
            "background": "#faf9f5",
            "primary-fixed-dim": "#ffb3b4",
            "on-secondary-container": "#735700",
            "on-surface": "#1b1c1a",
            "surface-dim": "#dbdad6",
            "surface-bright": "#faf9f5",
            "surface-container-high": "#e9e8e4",
            "on-surface-variant": "#554242",
            "on-secondary-fixed": "#251a00",
            "primary-container": "#58111a",
            "surface-tint": "#994348",
            "tertiary-fixed-dim": "#ffb693"
      },
      "borderRadius": {
            "DEFAULT": "0.125rem",
            "lg": "0.25rem",
            "xl": "0.5rem",
            "full": "9999px"
      },
      "spacing": {
            "margin-tablet": "2rem",
            "margin": "4rem",
            "space-lg": "1.75rem",
            "space-sm": "0.5rem",
            "space-xl": "3rem",
            "space-md": "1rem",
            "gutter": "1.5rem",
            "gutter-mobile": "1rem",
            "space-xs": "0.25rem",
            "margin-mobile": "1.25rem"
      },
      "fontFamily": {
            "headline-lg": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "body-md": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ],
            "headline-lg-mobile": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "label-sm": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ],
            "label-md": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ],
            "headline-md": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "display-hero": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "display-hero-mobile": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "headline-sm": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "label-lg": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ],
            "body-lg": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ],
            "body-sm": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ],
            "serif": [
                  "Playfair Display Variable",
                  "Playfair Display",
                  "Georgia",
                  "serif"
            ],
            "sans": [
                  "Plus Jakarta Sans Variable",
                  "Plus Jakarta Sans",
                  "system-ui",
                  "sans-serif"
            ]
      },
      "fontSize": {
            "headline-lg": [
                  "40px",
                  {
                        "lineHeight": "48px",
                        "letterSpacing": "-0.01em",
                        "fontWeight": "600"
                  }
            ],
            "body-md": [
                  "16px",
                  {
                        "lineHeight": "26px",
                        "letterSpacing": "0em",
                        "fontWeight": "400"
                  }
            ],
            "headline-lg-mobile": [
                  "28px",
                  {
                        "lineHeight": "36px",
                        "letterSpacing": "0em",
                        "fontWeight": "600"
                  }
            ],
            "label-sm": [
                  "11px",
                  {
                        "lineHeight": "16px",
                        "letterSpacing": "0.1em",
                        "fontWeight": "700"
                  }
            ],
            "label-md": [
                  "12px",
                  {
                        "lineHeight": "18px",
                        "letterSpacing": "0.08em",
                        "fontWeight": "600"
                  }
            ],
            "headline-md": [
                  "28px",
                  {
                        "lineHeight": "36px",
                        "letterSpacing": "0em",
                        "fontWeight": "500"
                  }
            ],
            "display-hero": [
                  "56px",
                  {
                        "lineHeight": "68px",
                        "letterSpacing": "-0.02em",
                        "fontWeight": "600"
                  }
            ],
            "display-hero-mobile": [
                  "36px",
                  {
                        "lineHeight": "44px",
                        "letterSpacing": "-0.01em",
                        "fontWeight": "600"
                  }
            ],
            "headline-sm": [
                  "22px",
                  {
                        "lineHeight": "30px",
                        "letterSpacing": "0.01em",
                        "fontWeight": "500"
                  }
            ],
            "label-lg": [
                  "14px",
                  {
                        "lineHeight": "20px",
                        "letterSpacing": "0.06em",
                        "fontWeight": "600"
                  }
            ],
            "body-lg": [
                  "18px",
                  {
                        "lineHeight": "28px",
                        "letterSpacing": "0em",
                        "fontWeight": "400"
                  }
            ],
            "body-sm": [
                  "14px",
                  {
                        "lineHeight": "22px",
                        "letterSpacing": "0.01em",
                        "fontWeight": "400"
                  }
            ]
      },
      "keyframes": {
            "fadeUp": {
                  "0%": {
                        "opacity": "0",
                        "transform": "translateY(18px)"
                  },
                  "100%": {
                        "opacity": "1",
                        "transform": "translateY(0)"
                  }
            },
            "fadeIn": {
                  "0%": {
                        "opacity": "0"
                  },
                  "100%": {
                        "opacity": "1"
                  }
            },
            "zoomIn": {
                  "0%": {
                        "opacity": "0",
                        "transform": "scale(.96)"
                  },
                  "100%": {
                        "opacity": "1",
                        "transform": "scale(1)"
                  }
            }
      },
      "animation": {
            "fade-up": "fadeUp .7s cubic-bezier(.22,1,.36,1) both",
            "fade-in": "fadeIn .4s ease both",
            "zoom-in": "zoomIn .3s ease both"
      }
},
  },
  plugins: [],
};
