"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Minus, Plus } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { cn } from "@/lib/utils";

interface FeaturedProject {
    readonly id: string;
    readonly title: string;
    readonly tagline: string;
    readonly techStack: readonly string[];
    readonly challenge: string;
    readonly features: readonly string[];
    readonly decisions?: string;
    readonly liveLink?: string;
    readonly githubLink: string;
    readonly status: "deployed" | "in-progress";
    readonly category: "fullstack" | "distributed" | "realtime";
    readonly role: string;
    readonly year: string;
    readonly device: "phone" | "browser";
    readonly metric?: string;
    readonly metricSub?: string;
}

interface SimpleProject {
    readonly title: string;
    readonly tagline: string;
    readonly techStack: readonly string[];
    readonly liveLink?: string;
    readonly githubLink: string;
    readonly status: "deployed" | "in-progress";
    readonly isCollaborative?: boolean;
}

const featuredProjects: readonly FeaturedProject[] = [
    {
        id: "01",
        title: "KubeCloudAI",
        tagline: "Developer collaboration environment combining code execution, AI assistance, and moderation.",
        techStack: ["React (Vite)", "Node.js", "Express", "MongoDB", "Firebase", "CodeMirror"],
        challenge: "Securing user-generated code execution layouts while keeping LLM retrieval responsive across structured application data.",
        features: [
            "Built-in live code editor with structured programming language support",
            "Context-aware AI chatbot for developer assistance and retrieval workflows",
            "Infinite nested commenting, RBAC, and real-time notifications for 500+ active users"
        ],
        decisions: "Implemented an asynchronous chunked file-upload pipeline and sandboxed CodeMirror execution environments.",
        liveLink: "https://kube-cloud-ai.vercel.app",
        githubLink: "https://github.com/merna112/KubeCloudAI",
        status: "deployed",
        category: "fullstack",
        role: "Full-Stack Developer",
        year: "2024",
        device: "browser",
        metric: "500+",
        metricSub: "ACTIVE USERS"
    },
    {
        id: "02",
        title: "Shop-Hub (Multi-Vendor Marketplace)",
        tagline: "Production marketplace with secure vendor isolation and serverless commerce primitives.",
        techStack: ["Next.js 13 (App Router)", "React 18", "TypeScript", "Supabase (PostgreSQL)", "TailwindCSS"],
        challenge: "Building a multi-vendor commerce system that preserves security, operational isolation, and clean vendor lifecycle management.",
        features: [
            "Comprehensive multi-vendor lifecycle with serverless backend integration",
            "Secure OAuth 2.0 flows and Postgres Row-Level Security enforcement",
            "Marketplace primitives for search, cart, checkout, and vendor-specific operations"
        ],
        decisions: "Configured explicit PostgreSQL RLS policies matching vendor session keys.",
        liveLink: "https://shop-hub-blond.vercel.app",
        githubLink: "https://github.com/merna112/shop-hub",
        status: "deployed",
        category: "fullstack",
        role: "Full-Stack Developer",
        year: "2024",
        device: "browser",
        metric: "Postgres RLS",
        metricSub: "DATABASE ISOLATION"
    },
    {
        id: "03",
        title: "SequenceJira",
        tagline: "Multi-tenant AI workflow automation platform orchestrating business task lifecycles.",
        techStack: ["Multi-tenant SaaS", "LLMs", "Generative AI APIs", "RabbitMQ", "Event-driven Architecture"],
        challenge: "Orchestrating a reliable multi-agent system that automates task lifecycles while respecting complex business rules and tenant isolation.",
        features: [
            "Multi-agent workflow automation for task orchestration",
            "AI-powered task prediction management for smarter prioritization",
            "Real-time cross-tenant synchronization with event-driven coordination"
        ],
        githubLink: "https://github.com/merna112/sequencejira",
        liveLink: "https://sequencejira.vercel.app",
        status: "deployed",
        category: "distributed",
        role: "Backend Engineer",
        year: "2025",
        device: "browser",
        metric: "Multi-Agent",
        metricSub: "ORCHESTRATION"
    },
    {
        id: "04",
        title: "HyperRoute",
        tagline: "Low-latency delivery visibility with spatial queries and real-time GPS tracking.",
        techStack: ["Node.js", "Express", "React 18", "Socket.io", "PostgreSQL + PostGIS", "Prisma ORM"],
        challenge: "Minimizing telemetry latency and spatial index query times for active delivery tracking at operational scale.",
        features: [
            "Sub-second live GPS tracking with an interactive OpenStreetMap wrapper",
            "Zero-polling architecture powered by WebSockets",
            "OAuth 2.0 authentication with strict admin and driver RBAC"
        ],
        liveLink: "https://merna111-hyperroute.hf.space",
        githubLink: "https://github.com/merna112/hyperroute",
        status: "deployed",
        category: "realtime",
        role: "Backend Engineer",
        year: "2025",
        device: "browser",
        metric: "<1s Latency",
        metricSub: "TELEMETRY SYNC"
    },
    {
        id: "05",
        title: "Distributed Search Engine",
        tagline: "Low-level retrieval pipeline with custom crawling, indexing, and ranking.",
        techStack: ["React 18 (Vite)", "Node.js", "Express", "MongoDB", "Mongoose", "Cheerio", "Natural"],
        challenge: "Implementing web crawling and information retrieval primitives from first principles at a scale suitable for search-oriented workflows.",
        features: [
            "Built a BFS crawler for structured content discovery across linked pages",
            "Implemented a custom inverted indexer and TF-IDF ranking pipeline",
            "Supports dynamic query history and paginated results for iterative search refinement"
        ],
        liveLink: "https://frontend-umber-pi-20.vercel.app",
        githubLink: "https://github.com/merna112/Distributed-Search-Engine",
        status: "deployed",
        category: "distributed",
        role: "Backend Engineer",
        year: "2024",
        device: "browser",
        metric: "BFS + TF-IDF",
        metricSub: "RETRIEVAL PIPELINE"
    }
] as const;

const otherProjects: readonly SimpleProject[] = [
    {
        title: "Distributed File Storage System",
        tagline: "Distributed chunk-based storage platform simulating a cloud storage service with metadata management and failure recovery.",
        techStack: ["Kubernetes", "Docker", "Distributed Systems"],
        githubLink: "https://github.com/TasneemAbdelaziz/File-Sharing-Management-System",
        status: "deployed",
        isCollaborative: true
    },
    {
        title: "AIOps Observability Lab",
        tagline: "Production-style observability experiment generating ML-ready telemetry with a full Prometheus + Grafana monitoring stack.",
        techStack: ["Prometheus", "Grafana", "Observability"],
        githubLink: "https://github.com/merna112/aiops-observability-lab",
        status: "deployed"
    },
    {
        title: "Optimal Microservices Granularity",
        tagline: "Decision framework for split, merge, and maintain analysis across service boundaries.",
        techStack: ["Python", "DDD", "Arch Heuristics"],
        githubLink: "https://github.com/merna112/optimal-microservices-granularity",
        status: "deployed"
    },
    {
        title: "TaskPilot",
        tagline: "Collaborative task management system with real-time prioritization and team visibility.",
        techStack: ["JavaScript", "WebSockets", "Queue Tasks"],
        githubLink: "https://github.com/merna112/taskpilot",
        status: "deployed"
    },
    {
        title: "Eduzest",
        tagline: "High-fidelity AI-assisted educational dashboard prototype optimized for speed.",
        techStack: ["Next.js", "Vite", "v0.app"],
        githubLink: "https://github.com/merna112/eduzest",
        status: "deployed"
    },
    {
        title: "DAR",
        tagline: "Domain-specific full-stack workflow prototype for data layout challenges.",
        techStack: ["Full-Stack", "Workflow", "Data Modeling"],
        githubLink: "https://github.com/merna112/dar",
        status: "deployed"
    },
    {
        title: "eCommerce Microservices MVC",
        tagline: "Event-driven commerce architecture with zero hard dependencies between services.",
        techStack: ["Express.js", "RabbitMQ", "Docker"],
        githubLink: "https://github.com/merna112/ecommerce-microservices-mvc",
        status: "deployed"
    },
    {
        title: "Cloud Learning Platform",
        tagline: "Enterprise learning management architecture prepared for cloud infrastructure readiness.",
        techStack: ["Enterprise Architecture", "Cloud Ecosystem", "Decoupled Components"],
        githubLink: "https://github.com/merna112/cloud-learning-platform",
        status: "deployed"
    }
] as const;

function useIntersectionObserver() {
    const [inView, setInView] = React.useState(false);
    const ref = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const currentRef = ref.current;
        if (!currentRef) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(currentRef);
        return () => observer.disconnect();
    }, []);

    return { ref, inView };
}

function StatusBadge({ status, liveLink }: { status: "deployed" | "in-progress"; liveLink?: string }) {
    if (status === "deployed" && liveLink) {
        return (
            <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/5 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-success/90">
                <span className="h-1 w-1 rounded-full bg-success animate-pulse" />
                Live
            </span>
        );
    }
    if (status === "deployed" && !liveLink) {
        return (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary/95">
                Code Available
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1 rounded-full border border-warning/30 bg-warning/5 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-warning/90">
            In Progress
        </span>
    );
}

function ProjectDeviceFrame({
    title,
    liveLink,
    techStack,
}: {
    title: string;
    liveLink?: string;
    techStack: readonly string[];
}) {
    const { ref, inView } = useIntersectionObserver();
    const [loadEmbed, setLoadEmbed] = React.useState(false);
    const [viewMode, setViewMode] = React.useState<"embed" | "stack">(liveLink ? "embed" : "stack");

    React.useEffect(() => {
        if (inView && liveLink) {
            const timer = setTimeout(() => {
                setLoadEmbed(true);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [inView, liveLink]);

    if (!liveLink || viewMode === "stack") {
        return (
            <div
                ref={ref}
                className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border/80 bg-background/50 flex flex-col items-center justify-center p-6 shadow-inner group-hover/card:border-primary/20 transition-colors"
            >
                <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-border" />
                    <span className="h-1.5 w-1.5 rounded-full bg-border" />
                    <span className="h-1.5 w-1.5 rounded-full bg-border" />
                </div>
                <div className="space-y-4 text-center max-w-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-border/60 bg-surface text-primary shadow-sm">
                        <Github className="h-5 w-5" />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-foreground">System Architecture</div>
                        <div className="text-[10px] text-muted-foreground mt-1">Core Tech Stack Components</div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                        {techStack.map((tech) => (
                            <span
                                key={tech}
                                className="font-mono text-[8px] font-bold border border-border/80 bg-surface px-2 py-0.5 rounded text-foreground/80 uppercase"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                    {liveLink && (
                        <button
                            onClick={() => setViewMode("embed")}
                            className="text-[10px] text-primary hover:underline font-semibold mt-2"
                        >
                            Try Web Embed Again
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div ref={ref} className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-background shadow-md flex flex-col group/device">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2 shrink-0">
                <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-yellow-400/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400/80" />
                </div>
                <div className="h-4 w-1/2 rounded bg-background border border-border/40 text-[8px] text-muted-foreground/60 flex items-center justify-center px-2 select-none overflow-hidden text-ellipsis whitespace-nowrap">
                    {liveLink}
                </div>
                <button
                    onClick={() => setViewMode("stack")}
                    className="font-mono text-[8px] font-bold hover:text-primary transition-colors text-muted-foreground/60 uppercase"
                >
                    View Stack
                </button>
            </div>
            
            {/* Content Frame */}
            <div className="flex-1 bg-surface relative">
                {loadEmbed ? (
                    <iframe
                        src={liveLink}
                        title={`${title} live preview`}
                        loading="lazy"
                        className="w-full h-full border-none"
                        sandbox="allow-scripts allow-same-origin allow-forms"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-surface animate-pulse">
                        <div className="space-y-2 text-center">
                            <div className="h-2.5 w-24 mx-auto rounded bg-muted/70" />
                            <div className="text-[9px] text-muted-foreground">Initializing live preview...</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom helper fallback link */}
            <div className="absolute bottom-2 right-2 bg-background/95 backdrop-blur border border-border/60 px-2 py-1 rounded text-[8px] text-muted-foreground/90 font-mono shadow-sm flex items-center gap-1.5 opacity-0 group-hover/device:opacity-100 transition-opacity">
                <span>Preview blocked?</span>
                <a href={liveLink} target="_blank" rel="noreferrer" className="text-primary hover:underline font-semibold flex items-center gap-0.5">
                    Open Live Site <ExternalLink className="h-2 w-2" />
                </a>
            </div>
        </div>
    );
}

function FeaturedCard({ project, index }: { project: FeaturedProject; index: number }) {
    const [isExpanded, setIsExpanded] = React.useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: "easeOut" }}
            className="rounded-[2rem] border border-border bg-surface/50 p-6 sm:p-8 shadow-soft hover:shadow-md transition-all duration-300 group/card grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start"
        >
            {/* Column 1: Left Visual Device frame */}
            <div className="w-full">
                <ProjectDeviceFrame
                    title={project.title}
                    liveLink={project.liveLink}
                    techStack={project.techStack}
                />
            </div>

            {/* Column 2: Right content */}
            <div className="space-y-5 flex flex-col justify-between h-full">
                <div className="space-y-4">
                    {/* Top Row: Meta & Metric Callout */}
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground/60 font-mono">
                            <span className="font-bold text-foreground">0{index + 1}</span>
                            <span>•</span>
                            <span>{project.role}</span>
                            <span>•</span>
                            <span>{project.year}</span>
                            <span>•</span>
                            <StatusBadge status={project.status} liveLink={project.liveLink} />
                        </div>
                        
                        {project.metric && (
                            <div className="text-right shrink-0">
                                <div className="font-extrabold text-lg text-primary leading-none tracking-tight">
                                    {project.metric}
                                </div>
                                <div className="font-mono text-[7px] sm:text-[8px] font-bold text-muted-foreground/80 tracking-widest uppercase mt-0.5">
                                    {project.metricSub}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Title & Tagline */}
                    <div className="space-y-1">
                        <h3 className="text-2xl font-extrabold tracking-[-0.04em] text-foreground group-hover/card:text-primary transition-colors duration-300">
                            {project.title}
                        </h3>
                        <p className="text-xs font-semibold text-muted-foreground/90">
                            {project.tagline}
                        </p>
                    </div>

                    {/* Description: combines challenge + first feature */}
                    <p className="text-sm leading-relaxed text-muted-foreground/90">
                        {project.challenge} {project.features[0]}.
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="font-mono text-[9px] font-semibold border border-border/80 bg-surface/80 px-2.5 py-1 rounded text-foreground/80 uppercase tracking-tight"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Controls & CTAs */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-border/40">
                    <div className="flex gap-2.5">
                        {project.liveLink ? (
                            <>
                                <a
                                    href={project.liveLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={cn(
                                        buttonVariants({ variant: "primary", size: "sm" }),
                                        "font-mono text-[9px] uppercase tracking-wider h-8 px-3"
                                    )}
                                >
                                    Live Demo
                                </a>
                                <a
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "sm" }),
                                        "font-mono text-[9px] uppercase tracking-wider h-8 px-3 text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    GitHub
                                </a>
                            </>
                        ) : (
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className={cn(
                                    buttonVariants({ variant: "primary", size: "sm" }),
                                    "font-mono text-[9px] uppercase tracking-wider h-8 px-3"
                                )}
                            >
                                View Code
                            </a>
                        )}
                    </div>

                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full border bg-surface/30 text-foreground transition-all duration-300 shrink-0",
                            isExpanded
                                ? "border-primary/45 bg-primary/5 text-primary"
                                : "border-border/80 hover:border-primary/40 hover:bg-surface/90"
                        )}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${project.title} details`}
                    >
                        {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                </div>

                {/* Expandable features drawer */}
                <AnimatePresence initial={false}>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden border-t border-border/40 mt-4 pt-4 col-span-full"
                        >
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-accent/80">Key Solutions & Implementation</span>
                                    <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                                        {project.features.slice(1).map((feat, idx) => (
                                            <li key={idx} className="flex gap-2.5 items-start">
                                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/60 shrink-0" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {project.decisions && (
                                    <div className="space-y-1 bg-muted/20 border border-border/30 rounded-xl p-3.5 text-xs text-muted-foreground/95 mt-4">
                                        <strong className="font-mono text-[9px] uppercase tracking-[0.12em] text-foreground/80 block mb-1">Architecture Decision</strong>
                                        {project.decisions}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

function SimpleCard({ project, index }: { project: SimpleProject; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.35), ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between h-full rounded-3xl border border-border/80 bg-surface/30 p-6 shadow-soft hover:shadow-md hover:border-primary/25 transition-all duration-300 group"
        >
            <div>
                {/* Header: Status & GitHub link */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <StatusBadge status={project.status} liveLink={project.liveLink} />
                        {project.isCollaborative && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/5 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent/90">
                                Collaborative Project
                            </span>
                        )}
                    </div>
                    <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground/60 hover:text-primary transition-colors p-1"
                        aria-label={`View ${project.title} on GitHub`}
                    >
                        <Github className="h-4 w-4" />
                    </a>
                </div>

                {/* Title & Tagline */}
                <h4 className="mt-4 text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground/85 line-clamp-2">
                    {project.tagline}
                </p>
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 mt-4">
                {project.techStack.map((tech) => (
                    <span
                        key={tech}
                        className="font-mono text-[10px] font-semibold border border-border bg-surface/50 px-2 py-0.5 rounded text-foreground/80 uppercase tracking-tight"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}

export function FeaturedProjects() {
    return (
        <section id="projects" className="relative py-16 sm:py-24 lg:py-32 border-b border-border/40">
            <Container size="2xl">
                <div className="space-y-16 sm:space-y-24">
                    {/* Tier 1: Featured Work */}
                    <div className="space-y-12 sm:space-y-16">
                        <SectionHeading
                            eyebrow="PROJECTS"
                            title="Projects"
                            description="A closer look at the systems I've built end-to-end."
                        />

                        <div className="space-y-8 sm:space-y-10">
                            {featuredProjects.map((project, index) => (
                                <FeaturedCard key={project.id} project={project} index={index} />
                            ))}
                        </div>
                    </div>

                    {/* Tier 2: More Work */}
                    <div className="space-y-8 sm:space-y-10 border-t border-border/30 pt-16 sm:pt-20">
                        <div>
                            <p className="font-mono text-[9px] sm:text-xs font-bold uppercase tracking-[0.2em] text-accent">MORE PROJECTS</p>
                            <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl leading-tight">More Work</h3>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {otherProjects.map((project, index) => (
                                <SimpleCard key={project.title} project={project} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
