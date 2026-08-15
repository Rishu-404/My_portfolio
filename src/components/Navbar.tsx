import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { SOCIALS } from "@/lib/portfolio-content";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#connect", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-border bg-background/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`site-container flex items-center justify-between transition-all duration-500 ${
            scrolled ? "py-3" : "py-[clamp(0.875rem,1.5vw,1.25rem)]"
          }`}
        >
          <a
            href="#top"
            className="font-display text-[clamp(1.1rem,0.9vw+0.85rem,2rem)] font-semibold tracking-tight"
          >
            Rishav Kumar
            <span className="ml-1 text-primary">.</span>
          </a>

          <ul className="hidden items-center gap-[clamp(1.25rem,2.5vw,2.5rem)] md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="link-underline text-muted-foreground transition-colors hover:text-foreground"
                  style={{ fontSize: "var(--text-nav)" }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="inline-flex size-[clamp(2.25rem,3vw,2.75rem)] items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Github className="size-[clamp(0.875rem,1.2vw,1.125rem)]" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="inline-flex size-[clamp(2.25rem,3vw,2.75rem)] items-center justify-center rounded-full border border-border text-foreground md:hidden"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-background md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-base font-semibold">Rishav Kumar</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border"
              >
                <X className="size-4" />
              </button>
            </div>
            <ul className="mt-6 flex flex-col px-6">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-border"
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-5 font-display text-[clamp(1.75rem,7vw,2.25rem)] font-semibold tracking-tight"
                  >
                    <span className="label-mono text-primary">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 py-8 label-mono flex items-center gap-3 flex-wrap">
              <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                <Github className="size-4 text-primary" />
                <span>GitHub</span>
              </a>
              <span className="text-muted-foreground">·</span>
              <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                <Linkedin className="size-4 text-primary" />
                <span>LinkedIn</span>
              </a>
              <span className="text-muted-foreground">·</span>
              <a href={SOCIALS.email} className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                <Mail className="size-4 text-primary" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
