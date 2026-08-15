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
        <div className="p-7 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="label-mono text-primary">{project.number}</span>
            <span className="label-mono">{project.status}</span>
          </div>

          <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-4xl">
            {project.name}
          </h3>

          <p className="mt-4 max-w-2xl text-base text-foreground/90 sm:text-lg">{project.purpose}</p>

          <div className="mt-5 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:text-foreground"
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
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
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
              <div className="border-t border-border px-7 pt-8 pb-10 sm:px-10 sm:pb-14">
                <p className="label-mono mb-8 text-primary">The Story Behind It</p>
                <div className="grid gap-8 sm:grid-cols-2">
                  {project.story.map((section, i) => (
                    <motion.div
                      key={section.heading}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                    >
                      <h4 className="font-display text-lg font-semibold tracking-tight">
                        {section.heading}
                      </h4>
                      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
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
