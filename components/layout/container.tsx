import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const containerVariants = cva("mx-auto w-full px-6 md:px-8 lg:px-10", {
    variants: {
        size: {
            sm: "max-w-screen-sm",
            md: "max-w-screen-md",
            lg: "max-w-screen-lg",
            xl: "max-w-screen-xl",
            "2xl": "max-w-[1440px]",
            full: "max-w-none",
        },
    },
    defaultVariants: {
        size: "xl",
    },
});

export interface ContainerProps extends React.PropsWithChildren, VariantProps<typeof containerVariants> {
    className?: string;
}

export function Container({ className, size, children }: ContainerProps) {
    return <div className={cn(containerVariants({ size }), className)}>{children}</div>;
}
