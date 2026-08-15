import { PROJECTS } from "@/lib/portfolio-content";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="section-y relative border-t border-border">
      <div className="site-container">
        <SectionHeading
          index="03"
          label="Projects"
          title="Things I've built."
          subtitle="From ideas I wanted to explore to problems I wanted to solve—each project reflects something I wanted to learn, create, or understand."
        />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] space-y-[clamp(1rem,2vw,1.5rem)]">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
