// Configuration Tailwind partagée — chargée APRÈS le CDN
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary":                  "#406840",
        "tertiary-fixed":             "#dae8be",
        "on-tertiary":                "#ffffff",
        "outline-variant":            "#c2c8bf",
        "on-tertiary-container":      "#becca3",
        "on-tertiary-fixed-variant":  "#3f4b2c",
        "secondary-fixed-dim":        "#a5d2a2",
        "surface-container":          "#f1eee3",
        "primary-fixed":              "#c7ecca",
        "background":                 "#fdf9ef",
        "surface-dim":                "#dddad0",
        "on-surface":                 "#1c1c16",
        "on-secondary-fixed-variant": "#284f2a",
        "on-primary-fixed-variant":   "#2e4e35",
        "tertiary":                   "#344022",
        "surface":                    "#fdf9ef",
        "on-primary":                 "#ffffff",
        "on-primary-container":       "#acd0af",
        "on-secondary-fixed":         "#002106",
        "inverse-primary":            "#abd0af",
        "on-secondary":               "#ffffff",
        "outline":                    "#727971",
        "surface-bright":             "#fdf9ef",
        "surface-tint":               "#45664b",
        "inverse-surface":            "#31312a",
        "error":                      "#ba1a1a",
        "on-error":                   "#ffffff",
        "secondary-container":        "#beecb9",
        "on-primary-fixed":           "#02210c",
        "secondary-fixed":            "#c1eebc",
        "tertiary-container":         "#4b5737",
        "on-surface-variant":         "#424842",
        "on-tertiary-fixed":          "#141f05",
        "on-secondary-container":     "#446c44",
        "inverse-on-surface":         "#f4f1e6",
        "error-container":            "#ffdad6",
        "primary-fixed-dim":          "#abd0af",
        "on-background":              "#1c1c16",
        "primary-container":          "#3a5a40",
        "surface-container-highest":  "#e6e2d8",
        "tertiary-fixed-dim":         "#becca3",
        "primary":                    "#23422a",
        "surface-container-high":     "#ebe8de",
        "surface-variant":            "#e6e2d8",
        "surface-container-lowest":   "#ffffff",
        "surface-container-low":      "#f7f3e9"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg":      "0.5rem",
        "xl":      "0.75rem",
        "full":    "9999px"
      },
      spacing: {
        "margin-mobile":  "16px",
        "section-gap":    "120px",
        "base":           "8px",
        "gutter":         "24px",
        "container-max":  "1280px"
      },
      fontFamily: {
        "headline-lg-mobile": ["Plus Jakarta Sans"],
        "label-md":           ["Plus Jakarta Sans"],
        "display-lg":         ["Plus Jakarta Sans"],
        "headline-md":        ["Plus Jakarta Sans"],
        "body-lg":            ["Plus Jakarta Sans"],
        "headline-lg":        ["Plus Jakarta Sans"],
        "body-md":            ["Plus Jakarta Sans"]
      },
      fontSize: {
        "headline-lg-mobile": ["32px", { lineHeight: "40px",  letterSpacing: "0",      fontWeight: "700" }],
        "label-md":           ["14px", { lineHeight: "20px",  letterSpacing: "0.05em", fontWeight: "600" }],
        "display-lg":         ["56px", { lineHeight: "64px",  letterSpacing: "-0.02em",fontWeight: "700" }],
        "headline-md":        ["28px", { lineHeight: "36px",  letterSpacing: "0",      fontWeight: "600" }],
        "body-lg":            ["18px", { lineHeight: "28px",  letterSpacing: "0",      fontWeight: "400" }],
        "headline-lg":        ["40px", { lineHeight: "48px",  letterSpacing: "-0.01em",fontWeight: "700" }],
        "body-md":            ["16px", { lineHeight: "24px",  letterSpacing: "0",      fontWeight: "400" }]
      }
    }
  }
};
