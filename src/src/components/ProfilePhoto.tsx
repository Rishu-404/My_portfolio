import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

/**
 * ============================================================================
 * PROFILE PHOTO & AVATAR CONFIGURATION
 * ============================================================================
 * To update your images:
 * 1. Put your photograph image in `public/profile.jpg` (or `src/assets/photo.jpg`).
 * 2. Put your avatar image in `public/avatar.jpg` (or `src/assets/avatar.jpg`).
 * 3. Replace the null values below with your image paths, e.g.:
 *    const PHOTO_SRC: string | null = "/profile.jpg";
 *    const AVATAR_SRC: string | null = "/avatar.jpg";
 * ============================================================================
 */
const PHOTO_SRC: string | null = null;
const AVATAR_SRC: string | null = null;

export function ProfilePhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 16 });
  const sry = useSpring(ry, { stiffness: 140, damping: 16 });

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className="relative mx-auto w-full max-w-[19rem] [perspective:1000px]">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] border border-border opacity-60 pointer-events-none"
      />

      <motion.div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? "Profile Card showing Avatar. Click to flip to Photo." : "Profile Card showing Photo. Click to flip to Avatar."}
        onClick={toggleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
          }
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        style={
          reduced
            ? { transformStyle: "preserve-3d" }
            : { rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }
        }
        onMouseMove={(e) => {
          if (reduced || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          // Mild 3D tilt while maintaining flip state orientation
          const tiltX = (-(e.clientY - (r.top + r.height / 2)) / r.height) * 12;
          const tiltY = (((e.clientX - (r.left + r.width / 2)) / r.width) * 12) + (isFlipped ? 180 : 0);
          rx.set(tiltX);
          ry.set(tiltY);
        }}
        onMouseLeave={() => {
          rx.set(0);
          ry.set(isFlipped ? 180 : 0);
        }}
        className="relative aspect-[4/5] cursor-pointer rounded-[1.5rem] border border-border bg-surface shadow-2xl transition-shadow duration-300 hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {/* FRONT FACE: Profile Photograph */}
        <div
          className="absolute inset-0 size-full overflow-hidden rounded-[1.5rem] [backface-visibility:hidden]"
          style={{ transform: "rotateY(0deg)" }}
        >
          {PHOTO_SRC ? (
            <img
              src={PHOTO_SRC}
              alt="Portrait of Rishav Kumar"
              loading="eager"
              className="size-full object-cover"
            />
          ) : (
            <div className="grid-lines flex size-full flex-col items-center justify-center gap-3 bg-surface">
              <span className="font-display text-6xl font-semibold text-primary">RK</span>
              <span className="label-mono text-center leading-relaxed">
                Photo
                <br />
                coming soon
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--ink) 70%, transparent), transparent 55%)",
            }}
          />
          {/* Flip Hint Badge Front */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs label-mono text-muted-foreground backdrop-blur-md transition-all group-hover:border-primary/50 group-hover:text-foreground">
            <span className="flex items-center gap-1.5">
              <span>Click for Avatar</span>
              <span className="text-primary">↺</span>
            </span>
          </div>
        </div>

        {/* BACK FACE: Digital Avatar */}
        <div
          className="absolute inset-0 size-full overflow-hidden rounded-[1.5rem] [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          {AVATAR_SRC ? (
            <img
              src={AVATAR_SRC}
              alt="Avatar of Rishav Kumar"
              loading="eager"
              className="size-full object-cover"
            />
          ) : (
            <div className="grid-lines flex size-full flex-col items-center justify-center gap-3 bg-surface border-2 border-dashed border-primary/30">
              <div className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg
                  className="size-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </div>
              <span className="font-display text-2xl font-semibold text-primary">RK Avatar</span>
              <span className="label-mono text-center leading-relaxed text-xs">
                Avatar
                <br />
                coming soon
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--ink) 70%, transparent), transparent 55%)",
            }}
          />
          {/* Flip Hint Badge Back */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs label-mono text-muted-foreground backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <span>Click for Photo</span>
              <span className="text-primary">↻</span>
            </span>
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-between label-mono">
        <span>Web · Data · AI</span>
        <span className="text-primary">{isFlipped ? "/ Avatar View" : "/ 2026"}</span>
      </div>
    </div>
  );
}
