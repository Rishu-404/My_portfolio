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
    <div className={align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl 2xl:max-w-5xl"}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
        >
          <span className="label-mono text-primary">{index}</span>
          <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
          <span className="label-mono font-semibold text-primary">{label}</span>

        </div>
      </Reveal>
      <h2 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl 2xl:text-7xl">
        <RevealWords text={title} />
      </h2>
      {subtitle ? (
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl 2xl:max-w-3xl text-base text-muted-foreground sm:text-lg lg:text-xl">{subtitle}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
