"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, FileText, ExternalLink } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { animationPresets } from "@/components/animations/presets";
import { SectionHeading } from "@/components/sections/section-heading";
import { cn } from "@/lib/utils";

const awards = [
    {
        title: "1st Place – Software Engineering Program",
        organization: "Alamein International University (AIU), Egypt",
        meta: "Academic Excellence",
        description: "Graduated 1st in the Software Engineering program with a CGPA of 3.680/4.000, demonstrating consistent academic excellence throughout the undergraduate program",
        icon: Trophy,
        badgeColor: "text-primary bg-primary/10 border-primary/20",
    },
    {
        title: "2nd Place Winner, Bioengineering Diagnostics",
        organization: "International Bioengineering Competition",
        meta: "Global Runner-up",
        description: "Secured 2nd place out of global teams in the international Bioengineering Diagnostics competition, designing diagnostic platform solutions.",
        icon: Award,
        badgeColor: "text-accent bg-accent/10 border-accent/20",
    },
    {
        title: "Published Research Paper",
        organization: "Mansoura Engineering Journal (MEJ)",
        meta: "MEJ Repository Publication",
        description: "Co-authored a peer-reviewed research paper detailing advanced system workflows, published in the Mansoura Engineering Journal (MEJ).",
        icon: FileText,
        badgeColor: "text-success bg-success/10 border-success/20",
        link: "https://mej.researchcommons.org/home/vol50/iss1/16/",
        linkLabel: "View Journal Repository",
    },
] as const;

export function Awards() {
    return (
        <section id="awards" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
            <Container size="2xl">
                <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={animationPresets.staggerContainer}
                    className="space-y-12 sm:space-y-16"
                >
                    <SectionHeading
                        eyebrow="RECOGNITION"
                        title="Honors & Awards"
                        description="Key academic benchmarks, international contest standings, and published engineering research."
                    />

                    <div className="grid gap-6 md:grid-cols-3">
                        {awards.map((award, index) => {
                            const Icon = award.icon;
                            return (
                                <motion.div
                                    key={award.title}
                                    variants={animationPresets.staggerItem}
                                    className="group"
                                >
                                    <Card className="h-full border border-border/80 bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft hover:bg-surface flex flex-col justify-between">
                                        <CardHeader className="p-6 pb-4">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className={cn("inline-flex items-center rounded-lg border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider", award.badgeColor)}>
                                                    {award.meta}
                                                </div>
                                                <div className="rounded-full border border-border/60 bg-muted/20 p-2 text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                                                    <Icon className="h-5 w-5" />
                                                </div>
                                            </div>
                                            <CardTitle className="mt-4 text-lg font-bold leading-snug tracking-tight text-foreground group-hover:text-primary transition-colors">
                                                {award.title}
                                            </CardTitle>
                                            <CardDescription className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/80 mt-1.5">
                                                {award.organization}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="p-6 pt-0 flex-grow flex flex-col justify-between">
                                            <p className="text-sm leading-relaxed text-muted-foreground">
                                                {award.description}
                                            </p>
                                            {"link" in award && award.link ? (
                                                <div className="mt-6 pt-4 border-t border-border/40">
                                                    <a
                                                        href={award.link}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className={cn(
                                                            buttonVariants({ variant: "outline", size: "sm" }),
                                                            "font-mono text-[10px] uppercase tracking-wider gap-1.5 rounded-full"
                                                        )}
                                                    >
                                                        {award.linkLabel}
                                                        <ExternalLink className="h-3 w-3" />
                                                    </a>
                                                </div>
                                            ) : null}
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}
