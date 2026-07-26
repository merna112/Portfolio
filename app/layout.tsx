import type { Metadata } from "next";
import { Navigation } from "@/components/layout/navigation";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "Mirna Ibrahim | Backend Engineer",
        template: "%s | Mirna Ibrahim",
    },
    description: "A premium backend engineering portfolio focused on scalable systems, cloud-native infrastructure, and production-ready software design.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="min-h-screen bg-background text-foreground antialiased">
                <Navigation />
                {children}
            </body>
        </html>
    );
}
