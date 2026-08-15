import { EXPLORING } from "@/lib/portfolio-content";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Exploring() {
  return (
    <section id="exploring" className="relative border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-[92rem] 2xl:max-w-[105rem] 3xl:max-w-[120rem] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          index="06"
          label="Currently Exploring"
          title={EXPLORING.title}
          subtitle={EXPLORING.intro}
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {EXPLORING.items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <div className="group h-full bg-background p-8 transition-colors duration-500 hover:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="label-mono">{item.label}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1">
                  {item.name}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-8 border-t border-border pt-14 lg:grid-cols-[0.4fr_1fr]">
          <Reveal>
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {EXPLORING.next.heading}
            </h3>
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <div className="space-y-1 text-lg text-muted-foreground sm:text-xl">
                {EXPLORING.next.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </Reveal>
            <p className="mt-6 font-display text-[clamp(1.4rem,3.4vw,2.6rem)] leading-tight font-semibold tracking-tight">
              <RevealWords text={EXPLORING.next.emphasis} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
