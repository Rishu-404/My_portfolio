import { FOOTER, SOCIALS } from "@/lib/portfolio-content";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-[clamp(2rem,4vw,3rem)]">
      <div className="site-container flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-[clamp(1rem,0.5vw+0.9rem,1.25rem)] font-semibold tracking-tight">
            {FOOTER.name}
          </p>
          <p className="text-body mt-1 text-muted-foreground italic">{FOOTER.tagline}</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <p className="text-body flex flex-wrap items-center gap-1.5">
            <a
              className="link-underline inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github className="size-4 text-primary" />
              <span>GitHub</span>
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a
              className="link-underline inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin className="size-4 text-primary" />
              <span>LinkedIn</span>
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a
              className="link-underline inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
              href={SOCIALS.email}
            >
              <Mail className="size-4 text-primary" />
              <span>Email</span>
            </a>
          </p>
          <p className="label-mono">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
