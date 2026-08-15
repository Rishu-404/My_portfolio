import { SKILLS } from "@/lib/portfolio-content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section-y relative border-t border-border">
      <div className="site-container">
        <SectionHeading
          index="04"
          label="Skills & Tech Stack"
          title={SKILLS.title}
          subtitle={SKILLS.subtitle}
        />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-[clamp(1rem,2vw,1.5rem)] md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.groups.map((group, gi) => (
            <Reveal key={group.name} delay={gi * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-xl border border-border bg-background p-[clamp(1.5rem,3vw,2rem)] transition-colors duration-500 hover:border-primary/40 hover:bg-surface">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-16 size-52 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20"
                  style={{ background: "var(--primary)" }}
                />
                <div className="flex items-baseline gap-3">
                  <span className="label-mono text-primary">{group.number}</span>
                  <h3 className="font-display text-[clamp(1.25rem,1.5vw+0.9rem,1.75rem)] font-semibold tracking-tight">
                    {group.name}
                  </h3>
                </div>

                <dl className="mt-[clamp(1.25rem,2.5vw,2rem)] space-y-[clamp(1rem,2vw,1.5rem)]">
                  {group.rows.map((row) => (
                    <div key={row.label}>
                      <dt className="label-mono">{row.label}</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {row.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-border bg-surface-2/60 px-2.5 py-1 text-[clamp(0.8125rem,0.2vw+0.75rem,0.9375rem)] text-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:border-primary/50"
                          >
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-[clamp(2rem,4vw,3rem)] label-mono">DSA &amp; Problem Solving</p>
        </Reveal>
      </div>
    </section>
  );
}
