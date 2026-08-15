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
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 -right-32 size-[36rem] rounded-full opacity-25 blur-[120px]"
        style={{ background: "var(--primary)" }}
        aria-hidden="true"
      />

      <motion.div style={{ y, opacity }} className="relative mx-auto w-full max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="min-w-0">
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

            <h1 className="mt-8 font-display text-[clamp(2.1rem,5.1vw,4.4rem)] leading-[1.02] font-semibold tracking-tight">
              <span className="block lg:whitespace-nowrap">
                <span>{HERO.static}</span>{" "}
                <TypedRole roles={HERO.roles} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-xl text-base text-muted-foreground sm:text-lg"
            >
              {HERO.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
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
            className="order-first lg:order-none"
          >
            <ProfilePhoto />
          </motion.div>
        </div>

        <div className="mt-20 flex items-center gap-4 label-mono">
          <span className="h-px w-16 bg-border" aria-hidden="true" />
          Scroll to explore
        </div>
      </motion.div>
    </section>
  );
}
