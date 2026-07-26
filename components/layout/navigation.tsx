"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { animationPresets } from "@/components/animations/presets";
import { cn } from "@/lib/utils";

const navigationItems = [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Stack", href: "#tech-stack" },
    { label: "Contact", href: "#contact" },
] as const;

const resumeHref = "/Merna-Adel-Resume.pdf";

function NavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) {
    return (
        <a
            href={href}
            onClick={onClick}
            className="group relative inline-flex items-center font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
        >
            {children}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
        </a>
    );
}

function PortfolioButton({ className, onClick }: { className?: string; onClick?: () => void }) {
    return (
        <a
            href="mailto:mernaadel182@gmail.com?subject=Book%20a%20Call"
            onClick={onClick}
            className={cn(buttonVariants({ variant: "primary", size: "sm" }), "group font-extrabold rounded-full px-5 py-1.5", className)}
            aria-label="Book a call"
        >
            Book a call
        </a>
    );
}

export function Navigation() {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMobileOpen, setIsMobileOpen] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 8);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    React.useEffect(() => {
        document.body.style.overflow = isMobileOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileOpen]);

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    React.useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMobileOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b transition-all duration-300",
                isScrolled ? "border-border/60 bg-background/75 shadow-card backdrop-blur-xl" : "border-transparent bg-transparent"
            )}
        >
            <Container size="2xl">
                <div className="flex h-20 items-center justify-between gap-4">
                    <a
                        href="#home"
                        className="shrink-0 text-lg font-extrabold tracking-[-0.04em] text-foreground lowercase transition-opacity hover:opacity-80"
                        aria-label="Mirna Ibrahim portfolio home"
                    >
                        mirna.ibrahim
                    </a>

                    <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-6 lg:gap-8">
                        {navigationItems.map((item) => (
                            <NavLink key={item.label} href={item.href}>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden md:flex md:items-center md:gap-3.5">
                        <a
                            href="https://github.com/merna112"
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[11px] font-bold border border-border bg-surface/90 px-4 py-1.5 rounded-full text-foreground hover:bg-muted transition-colors shadow-sm"
                        >
                            GitHub
                        </a>
                        <PortfolioButton />
                    </div>

                    <div className="flex items-center gap-3 md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-foreground"
                            onClick={() => setIsMobileOpen((current) => !current)}
                            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMobileOpen}
                            aria-controls="mobile-navigation"
                        >
                            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>
            </Container>

            <AnimatePresence>
                {isMobileOpen ? (
                    <motion.div
                        id="mobile-navigation"
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden"
                    >
                        <Container size="2xl">
                            <motion.nav
                                variants={animationPresets.staggerContainer}
                                initial="initial"
                                animate="animate"
                                exit="initial"
                                aria-label="Mobile navigation"
                                className="flex flex-col gap-4 py-6"
                            >
                                {navigationItems.map((item) => (
                                    <motion.div key={item.label} variants={animationPresets.staggerItem}>
                                        <NavLink href={item.href} onClick={() => setIsMobileOpen(false)}>
                                            {item.label}
                                        </NavLink>
                                    </motion.div>
                                ))}
                                <motion.div variants={animationPresets.staggerItem} className="pt-2">
                                    <PortfolioButton className="w-full" onClick={() => setIsMobileOpen(false)} />
                                </motion.div>
                            </motion.nav>
                        </Container>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </header>
    );
}
