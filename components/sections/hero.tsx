"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileDown } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { animationPresets } from "@/components/animations/presets";
import { cn } from "@/lib/utils";

const resumeHref = "https://drive.google.com/file/d/1_u8huygVGvfcr5OA3YgSkraH8pcVCnUE/view?usp=sharing";

export function Hero() {
    return (
        <section id="home" className="relative overflow-hidden pt-8 md:pt-12">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,hsla(var(--primary),0.11),transparent_32%),radial-gradient(circle_at_82%_24%,hsla(var(--accent),0.09),transparent_30%)]" />
            <Container size="2xl">
                <div className="grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
                    <motion.div
                        variants={animationPresets.staggerContainer}
                        initial="initial"
                        animate="animate"
                        className="max-w-4xl"
                    >
                        <motion.div
                            variants={animationPresets.staggerItem}
                            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground shadow-soft backdrop-blur-sm"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                            </span>
                            OPEN TO BACKEND ENGINEERING ROLES
                        </motion.div>

                        <motion.h1
                            variants={animationPresets.staggerItem}
                            className="text-5xl font-extrabold tracking-[-0.06em] text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
                        >
                            Mirna Ibrahim<span className="text-primary">.</span>
                        </motion.h1>

                        <motion.p
                            variants={animationPresets.staggerItem}
                            className="mt-8 max-w-2xl text-xl font-bold leading-relaxed tracking-[-0.04em] text-foreground/90 sm:text-2xl"
                        >
                            Backend Engineer focused on <span className="text-primary font-extrabold">cloud-native systems, APIs, microservices</span> and reliable production infrastructure.
                        </motion.p>

                        <motion.p
                            variants={animationPresets.staggerItem}
                            className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                        >
                            B.Sc. Computer Science & Engineering student (Software Engineering major, GPA 3.6/4.0) with hands-on experience building AI-powered platforms, cloud-native microservices, and production full-stack systems.
                        </motion.p>

                        <motion.div variants={animationPresets.staggerItem} className="mt-10 flex flex-wrap items-center gap-4">
                            <a
                                href="#projects"
                                className={cn(buttonVariants({ variant: "primary", size: "lg" }), "group sm:min-w-44 rounded-full font-extrabold")}
                            >
                                View selected work {"->"}
                            </a>
                            <a
                                href={resumeHref}
                                download
                                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group sm:min-w-44 rounded-full font-extrabold")}
                                aria-label="Download Mirna Ibrahim's resume"
                            >
                                Download CV
                            </a>
                            <a
                                href="mailto:mernaadel182@gmail.com"
                                className="font-mono text-xs text-muted-foreground/80 hover:text-foreground transition-colors sm:ml-2"
                            >
                                mernaadel182@gmail.com
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        variants={animationPresets.fadeUp}
                        initial="initial"
                        animate="animate"
                        transition={{ duration: 0.55, ease: "easeOut" }}
                        className="relative flex items-center justify-center py-10 lg:py-0"
                    >
                        <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent blur-2xl opacity-80" />

                        <div className="relative w-full max-w-[460px]">
                            <div className="w-full rounded-[1.75rem] border border-border bg-surface shadow-soft backdrop-blur-xl overflow-hidden">
                                <div className="flex items-center gap-2 border-b border-border bg-muted/20 px-6 py-4">
                                    <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                                    <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                                    <span className="font-mono text-[10px] font-bold text-muted-foreground/60 tracking-wider uppercase ml-2">system-dashboard.sh</span>
                                </div>
                                <div className="px-6 py-2 divide-y divide-border/40">
                                    <div className="flex items-center justify-between py-4 gap-4">
                                        <div>
                                            <div className="font-semibold text-sm sm:text-base text-foreground tracking-tight">Cloud Learning Platform</div>
                                            <div className="font-mono text-[10px] text-muted-foreground font-bold tracking-wider uppercase mt-1">FastAPI / Kafka / Kubernetes HPA</div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="font-mono text-[10px] font-black tracking-widest text-accent uppercase">CLOUD</div>
                                            <div className="text-[10px] text-muted-foreground mt-1">5 services</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-4 gap-4">
                                        <div>
                                            <div className="font-semibold text-sm sm:text-base text-foreground tracking-tight">Multi-Vendor E-Commerce Platform</div>
                                            <div className="font-mono text-[10px] text-muted-foreground font-bold tracking-wider uppercase mt-1">Next.js 13 / TypeScript / Supabase</div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="font-mono text-[10px] font-black tracking-widest text-success uppercase">BACKEND</div>
                                            <div className="text-[10px] text-muted-foreground mt-1">RLS + Auth</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-4 gap-4">
                                        <div>
                                            <div className="font-semibold text-sm sm:text-base text-foreground tracking-tight">KubeCloudAI</div>
                                            <div className="font-mono text-[10px] text-muted-foreground font-bold tracking-wider uppercase mt-1">React / Node.js / Express / MongoDB</div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="font-mono text-[10px] font-black tracking-widest text-warning uppercase">PRODUCT</div>
                                            <div className="text-[10px] text-muted-foreground mt-1">50MB uploads</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-4 gap-4">
                                        <div>
                                            <div className="font-semibold text-sm sm:text-base text-foreground tracking-tight">I-Architect</div>
                                            <div className="font-mono text-[10px] text-muted-foreground font-bold tracking-wider uppercase mt-1">LangGraph / LangChain / PlantUML</div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <div className="font-mono text-[10px] font-black tracking-widest text-primary uppercase">AI SYSTEMS</div>
                                            <div className="text-[10px] text-muted-foreground mt-1">+10.72 SAAM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <motion.div
                                animate={{ y: [0, -6, 0] }}
                                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                                className="absolute -top-4 -right-2 sm:-right-6 border border-border bg-surface shadow-soft px-4 py-3 rounded-2xl backdrop-blur-md"
                            >
                                <strong className="block text-xs sm:text-sm font-extrabold text-foreground tracking-tight">3 input modalities</strong>
                                <span className="font-mono text-[9px] font-bold text-muted-foreground tracking-wider uppercase">SEMANTIC SEARCH (TEXT, VOICE, IMAGE)</span>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 6, 0] }}
                                transition={{ duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
                                className="absolute -bottom-5 -left-2 sm:-left-6 border border-border bg-surface shadow-soft px-4 py-3 rounded-2xl backdrop-blur-md"
                            >
                                <strong className="block text-xs sm:text-sm font-extrabold text-foreground tracking-tight">2-10 replicas</strong>
                                <span className="font-mono text-[9px] font-bold text-primary tracking-wider uppercase">KUBERNETES HPA AUTOSCALING</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
