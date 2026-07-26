import type { Variants } from "framer-motion";

export const animationPresets = {
    fadeIn: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
    } satisfies Variants,
    fadeUp: {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 8 },
    } satisfies Variants,
    scaleIn: {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.98 },
    } satisfies Variants,
    staggerContainer: {
        initial: { opacity: 0 },
        animate: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.06,
            },
        },
    } satisfies Variants,
    staggerItem: {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
    } satisfies Variants,
    slideInLeft: {
        initial: { opacity: 0, x: -18 },
        animate: { opacity: 1, x: 0 },
    } satisfies Variants,
    slideInRight: {
        initial: { opacity: 0, x: 18 },
        animate: { opacity: 1, x: 0 },
    } satisfies Variants,
} as const;
