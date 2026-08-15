import type { ReactNode } from "react";
import { Reveal, RevealWords } from "@/components/motion/Reveal";

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  align = "left",
}: {
  index: string;
  label: string;
  title: string;
  subtitle?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-[min(100%,64rem)] text-center"
          : "max-w-[min(100%,72rem)]"
      }
    >
      <Reveal>
        <div
          className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
        >
          <span className="label-mono text-primary">{index}</span>
          <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
          <span className="label-mono font-semibold text-primary">{label}</span>
        </div>
      </Reveal>
      <h2 className="text-section mt-[clamp(1rem,2.5vw,1.5rem)] font-semibold">
        <RevealWords text={title} />
      </h2>
      {subtitle ? (
        <Reveal delay={0.12}>
          <p className="text-body-lg mt-[clamp(1rem,2.5vw,1.5rem)] max-w-[min(100%,56rem)] text-muted-foreground">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
