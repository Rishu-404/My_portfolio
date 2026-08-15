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
const PHOTO_SRC: string | null = "profile.png";
const AVATAR_SRC: string | null = "avatar.png";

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
    <div className="relative mx-auto w-[clamp(14rem,72vw,22rem)] max-w-full sm:w-[clamp(18rem,52vw,27rem)] xl:mx-0 xl:w-[clamp(20rem,30vw,34rem)] 2xl:w-[clamp(24rem,27vw,38rem)] 3xl:w-[clamp(28rem,27vw,42rem)] [perspective:1000px]">
      <div
        aria-hidden="true"
        className="absolute -inset-[clamp(0.75rem,2vw,1rem)] rounded-[2rem] border border-border opacity-60 pointer-events-none"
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
          const tiltX = (-(e.clientY - (r.top + r.height / 2)) / r.height) * 12;
          const tiltY = (((e.clientX - (r.left + r.width / 2)) / r.width) * 12) + (isFlipped ? 180 : 0);
          rx.set(tiltX);
          ry.set(tiltY);
        }}
        onMouseLeave={() => {
          rx.set(0);
          ry.set(isFlipped ? 180 : 0);
        }}
        className="relative aspect-[4/5] w-full cursor-pointer rounded-[1.5rem] border border-border bg-surface shadow-2xl transition-shadow duration-300 hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
              <span className="font-display text-[clamp(2.5rem,8vw,4rem)] font-semibold text-primary">RK</span>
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
              <div className="flex size-[clamp(3.5rem,12vw,5rem)] items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg
                  className="size-[clamp(1.75rem,6vw,2.5rem)]"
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
              <span className="font-display text-[clamp(1.25rem,4vw,1.75rem)] font-semibold text-primary">RK Avatar</span>
              <span className="label-mono text-center leading-relaxed">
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
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-center label-mono">
        <span>Web · Data · AI</span>
      </div>
    </div>
  );
}
