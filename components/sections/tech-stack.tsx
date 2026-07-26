"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { animationPresets } from "@/components/animations/presets";
import { SectionHeading } from "@/components/sections/section-heading";

const stackCategories = [
    {
        label: "LANGUAGES",
        items: ["Python", "TypeScript", "JavaScript"]
    },
    {
        label: "FRONTEND",
        items: ["React.js", "Next.js (App Router)", "HTML", "CSS", "Tailwind CSS"]
    },
    {
        label: "BACKEND",
        items: ["FastAPI", "Node.js", "Express.js", "Flask", "REST APIs", "Microservices"]
    },
    {
        label: "DATABASES",
        items: ["PostgreSQL", "MongoDB", "Supabase", "Redis"]
    },
    {
        label: "CLOUD & DEVOPS",
        items: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "CI/CD"]
    },
    {
        label: "REAL-TIME & MESSAGING",
        items: ["Socket.io", "WebSockets", "RabbitMQ", "Firebase"]
    },
    {
        label: "TESTING & PRACTICES",
        items: ["XUnit", "Jest", "Unit Testing", "OOP", "Git"]
    }
] as const;

export function TechStack() {
    return (
        <section id="tech-stack" className="relative overflow-hidden py-16 sm:py-24 lg:py-32 border-b border-border/40">
            <Container size="2xl">
                <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={animationPresets.staggerContainer}
                    className="space-y-12 sm:space-y-16"
                >
                    <SectionHeading
                        eyebrow="STACK"
                        title="Technical Expertise"
                        description="Languages, frameworks, database choices, cloud providers, and operational tooling."
                    />

                    <motion.div 
                        variants={animationPresets.staggerItem}
                        className="rounded-3xl border border-border/80 bg-surface/35 divide-y divide-border/60 overflow-hidden shadow-soft"
                    >
                        {stackCategories.map((cat) => (
                            <div 
                                key={cat.label}
                                className="grid gap-4 md:grid-cols-[200px_1fr] items-baseline py-6 px-6 sm:px-8 hover:bg-muted/10 transition-colors"
                            >
                                {/* Left column: Category Label */}
                                <div className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground/60">
                                    {cat.label}
                                </div>
                                
                                {/* Right column: Inline Tags */}
                                <div className="flex flex-wrap items-center gap-x-8 gap-y-3.5 text-sm sm:text-base font-semibold text-foreground/90">
                                    {cat.items.map((tech) => (
                                        <span 
                                            key={tech} 
                                            className="hover:text-primary transition-colors cursor-default"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}
