import { PROJECTS } from "@/lib/portfolio-content";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="relative border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="03"
          label="Projects"
          title="Things I've built."
          subtitle="From ideas I wanted to explore to problems I wanted to solve—each project reflects something I wanted to learn, create, or understand."
        />

        <div className="mt-16 space-y-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
