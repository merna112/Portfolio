import type { Config } from "tailwindcss";
import { designSystem } from "./lib/design-system";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./lib/**/*.{js,ts,jsx,tsx,mdx}",
        "./types/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: designSystem.colors,
            fontFamily: designSystem.typography.fontFamily as any,
            spacing: designSystem.spacingScale,
            container: {
                center: true,
                padding: {
                    DEFAULT: designSystem.spacingScale[6],
                    md: designSystem.spacingScale[8],
                    lg: designSystem.spacingScale[10],
                },
                screens: designSystem.containerWidths,
            },
            boxShadow: {
                soft: "0 10px 30px -12px hsl(var(--shadow) / 0.35)",
                card: "0 1px 2px hsl(var(--shadow) / 0.08), 0 10px 30px -20px hsl(var(--shadow) / 0.25)",
            },
            borderRadius: {
                xl: "var(--radius-xl)",
                lg: "var(--radius-lg)",
                md: "var(--radius-md)",
                sm: "var(--radius-sm)",
            },
        },
    },
    plugins: [],
};

export default config;
