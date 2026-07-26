import { cn } from "@/lib/utils";

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    className,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    className?: string;
}) {
    return (
        <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
            <div className={cn("h-0.5 bg-primary/70 mb-6 rounded-full", align === "center" ? "mx-auto w-16" : "w-12")} />
            <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-foreground sm:text-4xl md:text-5xl leading-tight">{title}</h2>
            {description ? <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p> : null}
        </div>
    );
}
