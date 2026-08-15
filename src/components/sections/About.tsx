import { ABOUT } from "@/lib/portfolio-content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="section-y relative border-t border-border">
      <div className="site-container">
        <SectionHeading index="02" label="About Me" title="The person behind the projects." />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="space-y-[clamp(1rem,2.5vw,1.5rem)]">
            <Reveal>
              <p className="text-lead font-display font-medium leading-snug">
                {ABOUT.intro[0]}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-body-lg text-muted-foreground">
                {ABOUT.intro[1]}
              </p>
            </Reveal>
          </div>

          <div className="space-y-px overflow-hidden rounded-lg border border-border bg-border">
            {ABOUT.blocks.map((block, i) => (
              <Reveal key={block.title} delay={i * 0.08}>
                <article className="group bg-background p-[clamp(1.5rem,3vw,2.5rem)] transition-colors duration-500 hover:bg-surface">
                  <div className="flex items-baseline gap-4">
                    <span className="label-mono text-primary">{`0${i + 1}`}</span>
                    <h3 className="font-display text-[clamp(1.125rem,1.5vw+0.85rem,1.625rem)] font-semibold tracking-tight">
                      {block.title}
                    </h3>
                  </div>
                  <div className="text-body mt-[clamp(1rem,2vw,1.25rem)] space-y-4 text-muted-foreground">
                    {block.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {block.list && block.list.length > 0 ? (
                      <ul className="mt-4 space-y-2">
                        {block.list.map((item) => (
                          <li key={item} className="flex gap-3 text-foreground">
                            <span className="text-primary" aria-hidden="true">
                              →
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {"closing" in block && block.closing ? (
                      <p className="pt-2 font-medium text-foreground">{block.closing}</p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,6rem)] border-t border-border pt-[clamp(2rem,4vw,3.5rem)]">
          <div className="space-y-[clamp(1.5rem,3vw,2rem)]">
            {ABOUT.statement.split(". ").map((line, i) => {
              const text = line.endsWith(".") ? line : `${line}.`;
              return (
                <Reveal key={text} delay={i * 0.12}>
                  <div className="group relative flex items-start gap-[clamp(1rem,2.5vw,1.5rem)]">
                    <span
                      className="select-none font-display text-[clamp(2rem,4vw,3rem)] leading-none font-bold text-primary/20"
                      aria-hidden="true"
                    >
                      "
                    </span>
                    <p className="font-display text-[clamp(1.6rem,2.8vw+0.5rem,3.2rem)] leading-[1.15] font-semibold tracking-tight text-foreground">
                      {text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
