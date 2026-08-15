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
      className="group relative grid gap-6 border-t border-border py-12 sm:grid-cols-[auto_1fr] sm:gap-12 sm:py-16"
    >
      <div className="flex items-center gap-4 sm:w-56 sm:flex-col sm:items-start">
        <span className="font-mono text-sm text-primary">{stage.number}</span>
        <h3
          className={`font-display text-[clamp(1.8rem,5vw,3.4rem)] leading-none font-semibold tracking-tight ${
            isLast ? "text-primary" : "text-foreground"
          }`}
        >
          {stage.name}
        </h3>
      </div>
      <div className="relative self-center">
        <span
          className="pointer-events-none absolute -top-2 left-0 font-display text-6xl leading-none font-semibold text-primary/20 select-none sm:-top-4 sm:text-8xl"
          aria-hidden="true"
        >
          "
        </span>
        <p
          className={`relative pl-8 sm:pl-12 ${
            isLast
              ? "font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl lg:text-4xl"
              : "font-display text-xl leading-snug text-foreground sm:text-2xl lg:text-[1.75rem]"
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
      className="relative overflow-hidden border-t border-border py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[92rem] 2xl:max-w-[105rem] 3xl:max-w-[120rem] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="label-mono text-primary">05</span>
            <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
            <span className="label-mono font-semibold text-primary">Journey — Pure Evolution</span>
          </div>
        </Reveal>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal delay={0.08}>
              <p className="max-w-4xl font-display text-[clamp(1.8rem,5vw,4rem)] leading-[1.08] font-semibold tracking-tight">
                {JOURNEY.intro}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 label-mono">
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


        <div className="relative mt-16 sm:pl-8">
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
