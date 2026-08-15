import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HERO } from "@/lib/portfolio-content";
import { MagneticLink } from "@/components/MagneticLink";
import { TypedRole } from "@/components/TypedRole";
import { ProfilePhoto } from "@/components/ProfilePhoto";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0.15]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[clamp(42rem,72svh,58rem)] items-center overflow-hidden pb-[clamp(2.5rem,4vw,4.5rem)]"
      style={{ paddingTop: "var(--hero-y-top)" }}
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 -right-32 size-[clamp(20rem,40vw,36rem)] rounded-full opacity-25 blur-[120px]"
        style={{ background: "var(--primary)" }}
        aria-hidden="true"
      />

      <motion.div style={{ y, opacity }} className="site-container relative w-full">
        <div className="grid items-center gap-[clamp(2.5rem,4vw,5rem)] xl:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)] 3xl:grid-cols-[minmax(0,1.1fr)_minmax(30rem,0.9fr)]">
          <div className="order-2 min-w-0 xl:order-none">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <span className="label-mono">{HERO.tagline}</span>
            </motion.div>

            <h1 className="text-hero mt-[clamp(1.25rem,3vw,2rem)] font-display font-semibold tracking-tight">
              <span className="block">{HERO.static}</span>
              <span className="mt-1 block min-w-0">
                <TypedRole roles={HERO.roles} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-body-lg mt-[clamp(1.25rem,2.5vw,2rem)] max-w-[min(100%,48rem)] 3xl:max-w-[56rem] text-muted-foreground"
            >
              {HERO.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-center gap-[clamp(0.75rem,2vw,1.25rem)]"
            >
              <MagneticLink href="#projects">{HERO.ctas.primary}</MagneticLink>
              <MagneticLink href="#connect" variant="ghost">
                {HERO.ctas.secondary}
              </MagneticLink>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 flex w-full min-w-0 justify-center xl:order-none xl:justify-end"
          >
            <ProfilePhoto />
          </motion.div>
        </div>

        <div className="label-mono mt-[clamp(2rem,3vw,3.5rem)] flex items-center gap-4">
          <span className="h-px w-[clamp(2rem,5vw,4rem)] bg-border" aria-hidden="true" />
          Scroll to explore
        </div>
      </motion.div>
    </section>
  );
}
