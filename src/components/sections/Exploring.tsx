import { EXPLORING } from "@/lib/portfolio-content";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Exploring() {
  return (
    <section id="exploring" className="section-y relative border-t border-border">
      <div className="site-container">
        <SectionHeading
          index="06"
          label="Currently Exploring"
          title={EXPLORING.title}
          subtitle={EXPLORING.intro}
        />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {EXPLORING.items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <div className="group h-full bg-background p-[clamp(1.5rem,3vw,2rem)] transition-colors duration-500 hover:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="label-mono">{item.label}</span>
                </div>
                <h3 className="mt-[clamp(1rem,2vw,1.5rem)] font-display text-[clamp(1.25rem,1.5vw+0.9rem,1.75rem)] font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1">
                  {item.name}
                </h3>
                <p className="text-body mt-[clamp(0.75rem,1.5vw,1rem)] text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-[clamp(3rem,6vw,6rem)] grid gap-[clamp(1.5rem,3vw,2rem)] border-t border-border pt-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]">
          <Reveal>
            <h3 className="font-display text-[clamp(1.5rem,2vw+0.85rem,2.5rem)] font-semibold tracking-tight">
              {EXPLORING.next.heading}
            </h3>
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <div className="text-body-lg space-y-1 text-muted-foreground">
                {EXPLORING.next.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </Reveal>
            <p className="mt-[clamp(1rem,2vw,1.5rem)] font-display text-[clamp(1.4rem,2vw+0.5rem,2.6rem)] leading-tight font-semibold tracking-tight">
              <RevealWords text={EXPLORING.next.emphasis} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
