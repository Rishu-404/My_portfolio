import { SKILLS } from "@/lib/portfolio-content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-[92rem] 2xl:max-w-[105rem] 3xl:max-w-[120rem] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          index="04"
          label="Skills & Tech Stack"
          title={SKILLS.title}
          subtitle={SKILLS.subtitle}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {SKILLS.groups.map((group, gi) => (
            <Reveal key={group.name} delay={gi * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-xl border border-border bg-background p-8 transition-colors duration-500 hover:border-primary/40 hover:bg-surface">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-16 size-52 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20"
                  style={{ background: "var(--primary)" }}
                />
                <div className="flex items-baseline gap-3">
                  <span className="label-mono text-primary">{group.number}</span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{group.name}</h3>
                </div>

                <dl className="mt-8 space-y-6">
                  {group.rows.map((row) => (
                    <div key={row.label}>
                      <dt className="label-mono">{row.label}</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {row.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-border bg-surface-2/60 px-2.5 py-1 text-sm text-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:border-primary/50"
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
          <p className="mt-12 label-mono">DSA &amp; Problem Solving</p>
        </Reveal>
      </div>
    </section>
  );
}
