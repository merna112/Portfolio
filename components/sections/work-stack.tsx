"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { animationPresets } from "@/components/animations/presets";
import { SectionHeading } from "@/components/sections/section-heading";

const workExperience = [
    {
        title: "Software Engineer Intern",
        company: "Virginia Tech",
        type: "Internship",
        date: "Jan 2025 – May 2025",
        location: "Remote, Alexandria, Egypt",
        description: "Built an AI-powered semantic search pipeline supporting text, voice, and image inputs; shipped discovery tabs, issue reporting, generated showcase pages, and TTO contact integration across agile sprints.",
    },
    {
        title: "Software Engineer Intern",
        company: "University of Louisville",
        type: "Internship",
        date: "Oct 2024 – Feb 2025",
        location: "Remote, Alexandria, Egypt",
        description: "Designed a Python-based breast cancer diagnostics application and resolved 10+ cross-domain blockers across Bioengineering, IT, and Computer Science.",
    },
    {
        title: "MERN Stack Developer",
        company: "Freelance",
        type: "Contract",
        date: "Oct 2024 – Dec 2024",
        location: "Remote, Alexandria, Egypt",
        description: "Developed KubeCloudAI with JWT/OAuth 2.0 auth, RBAC, AI chatbot integrations, CodeMirror editor, nested comments, and secure media uploads.",
    },
    {
        title: "Desktop Application Development with Java",
        company: "Information Technology Institute (ITI)",
        type: "Apprenticeship",
        date: "Jul 2024 – Aug 2024",
        location: "Remote",
        description: "Developed a desktop application for the Grand Egyptian Museum to enhance visitor experience and improve access to information. The client application includes user registration, login system, group chat, FAQ chatbot, and booking features connected to the museum's website. The server application manages user interactions, updates status, and sends messages to all connected users in real-time. Used BCrypt for secure password protection and MySQL database for storing and managing user data efficiently, providing a smooth experience for both local and international visitors.",
    },
] as const;

export function WorkExperience() {
    return (
        <section id="experience" className="relative overflow-hidden py-16 sm:py-24 lg:py-32 border-b border-border/40">
            <Container size="2xl">
                <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={animationPresets.staggerContainer}
                    className="space-y-12 sm:space-y-16"
                >
                    <SectionHeading
                        eyebrow="EXPERIENCE"
                        title="Experience"
                        description="Apprenticeships, internships, and contract development positions in software engineering."
                    />

                    <div className="relative border-l border-border/60 ml-2 md:ml-4 pl-6 md:pl-10 space-y-12 sm:space-y-16">
                        {workExperience.map((exp, index) => (
                            <motion.div
                                key={exp.company + index}
                                variants={animationPresets.staggerItem}
                                className="relative group"
                            >
                                {/* Timeline Indicator Dot */}
                                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-primary/50 group-hover:bg-primary/5">
                                    <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 transition-colors group-hover:bg-primary" />
                                </div>

                                <div className="grid gap-4 md:grid-cols-[220px_1fr] lg:gap-12">
                                    {/* Date & Location column */}
                                    <div className="space-y-1 md:py-0.5">
                                        <time className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground/80 block group-hover:text-primary transition-colors">
                                            {exp.date}
                                        </time>
                                        <span className="text-xs text-muted-foreground/60 block font-medium">
                                            {exp.location}
                                        </span>
                                        <span className="inline-flex items-center rounded-full border border-border/60 bg-muted/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground/80 mt-1">
                                            {exp.type}
                                        </span>
                                    </div>

                                    {/* Description column */}
                                    <div className="space-y-3">
                                        <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                                            {exp.title} <span className="text-muted-foreground font-normal">at {exp.company}</span>
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground/90 max-w-3xl">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}
