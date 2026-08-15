import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Compass, BookOpen, Hammer, Puzzle, Telescope, Sparkles } from "lucide-react";

const NODES = [
  { name: "Curiosity", Icon: Compass },
  { name: "Learning", Icon: BookOpen },
  { name: "Building", Icon: Hammer },
  { name: "Problem Solving", Icon: Puzzle },
  { name: "Exploring", Icon: Telescope },
  { name: "Evolving", Icon: Sparkles },
];

/**
 * Sequential spotlight over an evolution node grid.
 * One node is "active" at a time, the rest recede.
 */
export function EvolutionMap() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % NODES.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="grid-lines relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-5 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, color-mix(in oklab, var(--primary) 12%, transparent), transparent 70%)",
        }}
      />
      <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {NODES.map((node, i) => {
          const isActive = reduced || i === active;
          return (
            <motion.div
              key={node.name}
              animate={{
                opacity: isActive ? 1 : 0.35,
                scale: isActive ? 1 : 0.96,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border px-2 text-center transition-colors duration-500 ${
                isActive
                  ? "border-primary bg-surface-2"
                  : "border-border bg-background/40"
              }`}
              style={{ boxShadow: isActive ? "var(--glow-primary)" : "none" }}

            >
              <node.Icon
                className={`size-5 sm:size-6 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                aria-hidden="true"
              />
              <span
                className={`text-[0.7rem] leading-tight font-medium sm:text-sm ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {node.name}
              </span>
            </motion.div>
          );
        })}
      </div>
      <div className="relative mt-5 flex items-center gap-3 label-mono">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="text-primary">Always in motion</span>
      </div>
    </div>
  );
}
