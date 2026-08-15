import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { JOURNEY } from "@/lib/portfolio-content";
import { Reveal } from "@/components/motion/Reveal";
import { EvolutionMap } from "@/components/EvolutionMap";


function Stage({
  stage,
  index,
  total,
}: {
  stage: (typeof JOURNEY.stages)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.25, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : (index % 2 ? 60 : -60), 0]);
  const isLast = index === total - 1;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className="group relative grid gap-[clamp(1rem,3vw,1.5rem)] border-t border-border py-[clamp(2rem,4vw,4rem)] sm:grid-cols-[minmax(0,auto)_minmax(0,1fr)] sm:gap-[clamp(1.5rem,4vw,3rem)]"
    >
      <div className="flex items-center gap-4 sm:min-w-[clamp(10rem,18vw,14rem)] sm:max-w-[clamp(12rem,20vw,16rem)] sm:flex-col sm:items-start">
        <span className="font-mono text-sm text-primary">{stage.number}</span>
        <h3
          className={`font-display text-[clamp(1.8rem,3vw+0.5rem,3.4rem)] leading-none font-semibold tracking-tight ${
            isLast ? "text-primary" : "text-foreground"
          }`}
        >
          {stage.name}
        </h3>
      </div>
      <div className="relative min-w-0 self-center">
        <span
          className="pointer-events-none absolute -top-2 left-0 font-display text-[clamp(3rem,6vw,5rem)] leading-none font-semibold text-primary/20 select-none sm:-top-4"
          aria-hidden="true"
        >
          "
        </span>
        <p
          className={`relative pl-[clamp(1.5rem,3vw,3rem)] ${
            isLast
              ? "text-lead font-display font-medium text-foreground"
              : "font-display text-[clamp(1.125rem,1.5vw+0.75rem,1.75rem)] leading-snug text-foreground"
          }`}
        >
          {stage.line}
        </p>
      </div>
    </motion.div>
  );
}

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);

  return (
    <section
      id="journey"
      ref={ref}
      className="section-y relative overflow-hidden border-t border-border"
    >
      <div className="site-container">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="label-mono text-primary">05</span>
            <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
            <span className="label-mono font-semibold text-primary">Journey — Pure Evolution</span>
          </div>
        </Reveal>

        <div className="mt-[clamp(1.5rem,3vw,2rem)] grid items-center gap-[clamp(1.5rem,4vw,2.5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <Reveal delay={0.08}>
              <p className="max-w-[min(100%,56rem)] font-display text-[clamp(1.8rem,3vw+0.5rem,4rem)] leading-[1.08] font-semibold tracking-tight">
                {JOURNEY.intro}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-wrap items-center gap-x-3 gap-y-2 label-mono">
                {JOURNEY.stages.map((s, i) => (
                  <span key={s.name} className="flex items-center gap-3">
                    {s.name}
                    {i < JOURNEY.stages.length - 1 ? (
                      <span className="text-primary" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                  </span>
                ))}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <EvolutionMap />
          </Reveal>
        </div>


        <div className="relative mt-[clamp(2rem,4vw,4rem)] sm:pl-8">
          <div className="absolute top-0 bottom-0 left-0 hidden w-px bg-border sm:block" aria-hidden="true">
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="h-full w-px bg-primary"
            />
          </div>
          {JOURNEY.stages.map((stage, i) => (
            <Stage key={stage.name} stage={stage} index={i} total={JOURNEY.stages.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
