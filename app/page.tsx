import { Hero } from "@/components/sections/hero";
import { WorkExperience } from "@/components/sections/work-stack";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Awards } from "@/components/sections/awards";
import { Contact } from "@/components/sections/contact";

export default function Home() {
    return (
        <main>
            <Hero />
            <FeaturedProjects />
            <WorkExperience />
            <TechStack />
            <Awards />
            <Contact />
        </main>
    );
}
