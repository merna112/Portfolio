"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Briefcase, GraduationCap, Globe, Calendar } from "lucide-react";
import { Container } from "@/components/layout/container";
import { animationPresets } from "@/components/animations/presets";

export function Contact() {
    return (
        <section id="contact" className="relative py-16 sm:py-24 lg:py-32">
            <Container size="2xl">
                <motion.div 
                    variants={animationPresets.staggerContainer} 
                    initial="initial" 
                    whileInView="animate" 
                    viewport={{ once: true, amount: 0.2 }} 
                    className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 items-start"
                >
                    {/* Left Column: Let's Build and Link List */}
                    <motion.div variants={animationPresets.staggerItem} className="space-y-8">
                        <div>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-foreground leading-tight">
                                Let's build reliable <span className="text-primary block sm:inline">systems together.</span>
                            </h2>
                            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground/90 max-w-xl mt-6">
                                Open to full-time, part-time, and contract opportunities in backend engineering, cloud systems, and API development. Typical response time: under 24 hours.
                            </p>
                        </div>

                        {/* Top Action Buttons */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            <a 
                                href="mailto:mernaadel182@gmail.com" 
                                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/95 transition-all shadow-soft"
                            >
                                <Mail className="h-4 w-4" />
                                mernaadel182@gmail.com
                            </a>
                            <a 
                                href="mailto:mernaadel182@gmail.com?subject=Inquiry" 
                                className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/30 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:bg-surface/80 transition-all"
                            >
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                Book a free call
                            </a>
                        </div>

                        {/* Bottom Row List */}
                        <div className="space-y-0 pt-6 border-t border-border/40 mt-10">
                            {/* Email Link */}
                            <div className="flex items-center justify-between py-4 border-b border-border/30 text-xs sm:text-sm font-mono">
                                <div className="flex items-center gap-2.5 text-muted-foreground/60 uppercase tracking-wider">
                                    <Mail className="h-4 w-4 text-muted-foreground/50" />
                                    <span>Email</span>
                                </div>
                                <a 
                                    href="mailto:mernaadel182@gmail.com" 
                                    className="font-semibold text-foreground/95 hover:text-primary transition-colors flex items-center gap-1"
                                >
                                    mernaadel182@gmail.com
                                    <span className="text-muted-foreground/45 font-sans">↗</span>
                                </a>
                            </div>

                            {/* Phone Link */}
                            <div className="flex items-center justify-between py-4 border-b border-border/30 text-xs sm:text-sm font-mono">
                                <div className="flex items-center gap-2.5 text-muted-foreground/60 uppercase tracking-wider">
                                    <Phone className="h-4 w-4 text-muted-foreground/50" />
                                    <span>Phone</span>
                                </div>
                                <a 
                                    href="tel:+201010469195" 
                                    className="font-semibold text-foreground/95 hover:text-primary transition-colors flex items-center gap-1"
                                >
                                    +20-101-046-9195
                                    <span className="text-muted-foreground/45 font-sans">↗</span>
                                </a>
                            </div>

                            {/* LinkedIn Link */}
                            <div className="flex items-center justify-between py-4 border-b border-border/30 text-xs sm:text-sm font-mono">
                                <div className="flex items-center gap-2.5 text-muted-foreground/60 uppercase tracking-wider">
                                    <Linkedin className="h-4 w-4 text-muted-foreground/50" />
                                    <span>LinkedIn</span>
                                </div>
                                <a 
                                    href="https://linkedin.com" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="font-semibold text-foreground/95 hover:text-primary transition-colors flex items-center gap-1"
                                >
                                    in/merna-adel
                                    <span className="text-muted-foreground/45 font-sans">↗</span>
                                </a>
                            </div>

                            {/* GitHub Link */}
                            <div className="flex items-center justify-between py-4 border-b border-border/30 text-xs sm:text-sm font-mono">
                                <div className="flex items-center gap-2.5 text-muted-foreground/60 uppercase tracking-wider">
                                    <Github className="h-4 w-4 text-muted-foreground/50" />
                                    <span>GitHub</span>
                                </div>
                                <a 
                                    href="https://github.com/merna112" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="font-semibold text-foreground/95 hover:text-primary transition-colors flex items-center gap-1"
                                >
                                    merna112
                                    <span className="text-muted-foreground/45 font-sans">↗</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Status Card Box */}
                    <motion.div variants={animationPresets.staggerItem}>
                        <div className="rounded-[2.5rem] border border-border bg-surface/30 p-8 shadow-soft flex flex-col justify-between">
                            <div>
                                {/* Header: Profile Photo, Name & Availability Badge */}
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3.5">
                                        {/* Profile Photo */}
                                        <div className="h-12 w-12 rounded-full overflow-hidden border border-border bg-muted shrink-0 relative flex items-center justify-center">
                                            <img
                                                src="/merna.jpg"
                                                alt="Mirna Ibrahim profile photo"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-base font-extrabold text-foreground tracking-tight">Mirna Ibrahim</div>
                                            <div className="font-mono text-[9px] font-bold text-muted-foreground/75 tracking-wider uppercase mt-0.5">Backend Engineer</div>
                                        </div>
                                    </div>

                                    {/* Availability Pill */}
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/5 px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-wider text-success/90 shrink-0">
                                        <span className="h-1 w-1 rounded-full bg-success animate-pulse" />
                                        Available
                                    </span>
                                </div>

                                <div className="h-px bg-border/60 my-6" />

                                {/* Currently Section */}
                                <div className="space-y-5">
                                    <div className="font-mono text-[9px] font-bold text-muted-foreground/50 tracking-widest uppercase">Currently</div>
                                    
                                    <div className="flex items-start gap-3.5">
                                        <Briefcase className="h-4.5 w-4.5 text-primary mt-0.5 shrink-0" />
                                        <div>
                                            <div className="text-sm font-bold text-foreground">Backend Engineer · Freelance</div>
                                            <div className="text-xs text-muted-foreground mt-0.5">Building cloud-native APIs & systems</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3.5">
                                        <GraduationCap className="h-4.5 w-4.5 text-primary mt-0.5 shrink-0" />
                                        <div>
                                            <div className="text-sm font-bold text-foreground">B.Sc. Computer Science & Engineering</div>
                                            <div className="text-xs text-muted-foreground mt-0.5">Software Engineering Major · GPA 3.6/4.0</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3.5">
                                        <Globe className="h-4.5 w-4.5 text-primary mt-0.5 shrink-0" />
                                        <div>
                                            <div className="text-sm font-bold text-foreground">On-site or remote: Egypt & worldwide</div>
                                            <div className="text-xs text-muted-foreground mt-0.5">Available for relocation · GMT+2</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Engagement types highlighted box */}
                            <div className="rounded-2xl border border-border/80 bg-muted/20 p-5 mt-8">
                                <span className="font-mono text-[8px] font-bold text-muted-foreground/60 tracking-widest uppercase mb-2 block">Engagement Types</span>
                                <p className="text-xs leading-relaxed text-muted-foreground/90 font-medium">
                                    Full-time roles · contract builds · backend microservices · API scaling
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}
