import { ABOUT } from "@/lib/portfolio-content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="relative border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-[92rem] 2xl:max-w-[105rem] 3xl:max-w-[120rem] px-6 sm:px-10 lg:px-16">
        <SectionHeading index="02" label="About Me" title="The person behind the projects." />

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <Reveal>
              <p className="font-display text-2xl leading-snug font-medium sm:text-3xl">
                {ABOUT.intro[0]}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {ABOUT.intro[1]}
              </p>
            </Reveal>
          </div>

          <div className="space-y-px overflow-hidden rounded-lg border border-border bg-border">
            {ABOUT.blocks.map((block, i) => (
              <Reveal key={block.title} delay={i * 0.08}>
                <article className="group bg-background p-8 transition-colors duration-500 hover:bg-surface sm:p-10">
                  <div className="flex items-baseline gap-4">
                    <span className="label-mono text-primary">{`0${i + 1}`}</span>
                    <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                      {block.title}
                    </h3>
                  </div>
                  <div className="mt-5 space-y-4 text-muted-foreground">
                    {block.paragraphs.map((p) => (
                      <p key={p} className="leading-relaxed">
                        {p}
                      </p>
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

        <div className="mt-24 border-t border-border pt-14">
          <div className="space-y-8">
            {ABOUT.statement.split(". ").map((line, i) => {
              const text = line.endsWith(".") ? line : `${line}.`;
              return (
                <Reveal key={text} delay={i * 0.12}>
                  <div className="group relative flex items-start gap-6">
                    <span
                      className="select-none font-display text-4xl leading-none font-bold text-primary/20 sm:text-5xl"
                      aria-hidden="true"
                    >
                      "
                    </span>
                    <p className="font-display text-[clamp(1.6rem,4.2vw,3.2rem)] leading-[1.15] font-semibold tracking-tight text-foreground">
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
