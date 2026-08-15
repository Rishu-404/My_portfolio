import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const TYPE_MS = 68;
const DELETE_MS = 34;
const HOLD_MS = 1600;

export function TypedRole({ roles }: { roles: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("holding");

  useEffect(() => {
    if (reduced) return;
    const current = roles[index] ?? "";

    if (phase === "holding") {
      const t = setTimeout(() => setPhase("deleting"), HOLD_MS);
      return () => clearTimeout(t);
    }

    if (phase === "deleting") {
      if (text.length === 0) {
        setIndex((i) => (i + 1) % roles.length);
        setPhase("typing");
        return;
      }
      const t = setTimeout(() => setText(text.slice(0, -1)), DELETE_MS);
      return () => clearTimeout(t);
    }

    if (text.length === current.length) {
      setPhase("holding");
      return;
    }
    const t = setTimeout(() => setText(current.slice(0, text.length + 1)), TYPE_MS);
    return () => clearTimeout(t);
  }, [text, phase, index, roles, reduced]);

  return (
    <span className="inline-block max-w-full text-primary sm:whitespace-nowrap">
      <span aria-live="polite">{reduced ? (roles[0] ?? "") : text}</span>
      <span className="caret" aria-hidden="true" />
      <span className="sr-only">{roles.join(", ")}</span>
    </span>
  );
}
