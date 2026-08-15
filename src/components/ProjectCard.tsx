import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/lib/portfolio-content";
import { Reveal } from "@/components/motion/Reveal";

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <Reveal>
      <article
        className={`group relative overflow-hidden rounded-xl border transition-all duration-500 ${
          open ? "border-primary/50 bg-surface" : "border-border bg-background hover:bg-surface"
        }`}
      >
        <div className="p-[clamp(1.25rem,3vw,2.5rem)]">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="label-mono text-primary">{project.number}</span>
            <span className="label-mono">{project.status}</span>
          </div>

          <h3 className="mt-[clamp(0.75rem,1.5vw,1.25rem)] font-display text-[clamp(1.5rem,2vw+0.85rem,2.5rem)] font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1">
            {project.name}
          </h3>

          <p className="mt-[clamp(0.75rem,1.5vw,1rem)] max-w-[min(100%,62rem)] text-[clamp(1.2rem,0.9vw+0.8rem,2rem)] leading-[1.6] text-foreground/90">
            {project.purpose}
          </p>

          <div className="mt-[clamp(0.75rem,1.5vw,1.25rem)] max-w-[min(100%,72rem)] space-y-[clamp(0.875rem,1.25vw,1.25rem)] text-[clamp(1rem,0.5vw+0.8rem,1.45rem)] leading-[1.7] text-muted-foreground">
            {project.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-[clamp(1rem,2vw,1.75rem)] flex flex-wrap gap-[clamp(0.5rem,0.7vw,0.75rem)]">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border px-[clamp(0.75rem,1vw,1.1rem)] py-[clamp(0.42rem,0.5vw,0.58rem)] font-mono text-[clamp(0.75rem,0.28vw+0.68rem,1rem)] text-muted-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:text-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-[clamp(1.25rem,2.5vw,2rem)] inline-flex items-center gap-2 font-medium text-primary"
            style={{ fontSize: "var(--text-nav)" }}
          >
            <span className="link-underline">
              {open ? "Close The Story" : "The Story Behind It"}
            </span>
            <motion.span
              aria-hidden="true"
              animate={{ rotate: open ? 90 : 0, x: open ? 0 : 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              →
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id={panelId}
              key="story"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-border px-[clamp(1.25rem,3vw,2.5rem)] pt-[clamp(1.25rem,2.5vw,2rem)] pb-[clamp(1.5rem,2vw,2.5rem)]">
                <p
                  className="label-mono mb-[clamp(1.25rem,2.5vw,2rem)] text-primary"
                  style={{ fontSize: "clamp(0.7rem, 0.24vw + 0.62rem, 1rem)" }}
                >
                  The Story Behind It
                </p>
                <div className="columns-1 gap-[clamp(1.5rem,3vw,3.5rem)] sm:columns-2">
                  {project.story.map((section, i) => (
                    <motion.div
                      key={section.heading}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                      className="mb-[clamp(1.5rem,2.5vw,2.5rem)] break-inside-avoid"
                    >
                      <h4 className="font-display text-[clamp(1.0625rem,0.65vw+0.8rem,1.5rem)] font-semibold tracking-tight">
                        {section.heading}
                      </h4>
                      <div className="mt-3 space-y-3 text-[clamp(1rem,0.55vw+0.8rem,1.5rem)] leading-[1.7] text-muted-foreground">
                        {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                        {section.list ? (
                          <ul className="space-y-2">
                            {section.list.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="text-primary" aria-hidden="true">
                                  ·
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}
