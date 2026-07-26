"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { animationPresets } from "@/components/animations/presets";

const focusAreas = [
    "Microservices",
    "Cloud Computing",
    "CI/CD",
    "OOP",
] as const;

function ArchitectureIllustration() {
    const layers = [
        { 
            label: "API Layer", 
            subtitle: "REST APIs, request dispatching, rate limiting, gateways", 
            meta: "REST APIs • Express.js • FastAPI",
            accent: "from-primary/20 to-transparent" 
        },
        { 
            label: "Event/Processing Layer", 
            subtitle: "Decoupled async communication and message streaming pipelines", 
            meta: "Apache Kafka • Event-Driven Microservices",
            accent: "from-accent/20 to-transparent" 
        },
        { 
            label: "Data Layer", 
            subtitle: "Relational persistence, transactional safety, row-level isolation", 
            meta: "PostgreSQL • Supabase • Row-Level Security (RLS)",
            accent: "from-success/20 to-transparent" 
        },
        { 
            label: "Infra Layer", 
            subtitle: "Infrastructure as Code provisioned cloud resources & autoscaled replica clusters", 
            meta: "Docker • Kubernetes HPA • Terraform • AWS (VPC, EC2, RDS, S3, Lambda)",
            accent: "from-warning/20 to-transparent" 
        },
    ] as const;

    return (
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-6 shadow-soft backdrop-blur-xl">
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,hsla(var(--primary),0.12),transparent_36%)]"
                animate={{ opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />

            <div className="relative">
                <div className="mb-5 flex items-center justify-between border-b border-border/60 pb-4">
                    <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-primary">System architecture</p>
                        <p className="mt-1 text-sm text-muted-foreground">Visualizing boundaries & communication contracts.</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-background/85 shadow-sm">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                </div>

                <div className="space-y-3">
                    {layers.map((layer, index) => (
                        <motion.div
                            key={layer.label}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ delay: index * 0.08, duration: 0.35 }}
                            className="relative overflow-hidden rounded-2xl border border-border bg-background px-4 py-3.5 shadow-sm"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-r ${layer.accent} opacity-40`} />
                            <div className="relative flex items-center justify-between gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center flex-wrap gap-2">
                                        <p className="text-sm font-bold text-foreground tracking-tight">{layer.label}</p>
                                        <span className="font-mono text-[9px] font-bold text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">
                                            {layer.meta}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {layer.subtitle}
                                    </p>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <span className="h-2 w-2 rounded-full bg-primary" />
                                    <span className="h-2 w-2 rounded-full bg-muted-foreground/30 animate-pulse" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    aria-hidden="true"
                    className="absolute right-6 top-24 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_10px_hsl(var(--primary)/0.12)]"
                    animate={{ y: [0, 140, 0] }}
                    transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
            </div>
        </div>
    );
}

export function About() {
    return (
        <section id="about" className="relative py-16 sm:py-24 lg:py-32">
            <Container size="2xl">
                <motion.div
                    variants={animationPresets.staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.25 }}
                    className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:items-center"
                >
                    <motion.div variants={animationPresets.staggerItem} className="space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground shadow-soft backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Engineering Focus
                        </div>

                        <div>
                            <div className="h-0.5 bg-primary/70 mb-6 rounded-full w-12" />
                            <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-primary">About Me</p>
                            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-foreground sm:text-4xl md:text-5xl leading-tight">
                                Backend engineering with a focus on scalable, reliable systems.
                            </h2>
                            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                                Backend Engineer focused on designing scalable APIs, distributed systems, and cloud-native applications.
                            </p>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                                My work involves backend architecture, databases, microservices, Kubernetes, and building reliable
                                systems that perform well under real-world workloads.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-2">
                            {focusAreas.map((area) => (
                                <Badge key={area} variant="outline" size="md" className="border-border bg-surface/90 px-3 py-1.5 text-xs font-mono font-medium tracking-tight hover:bg-primary/5 hover:border-primary/30 transition-colors">
                                    {area}
                                </Badge>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={animationPresets.staggerItem} className="lg:pt-0">
                        <ArchitectureIllustration />
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}
