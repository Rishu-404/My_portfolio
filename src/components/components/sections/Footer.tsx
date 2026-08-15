import { FOOTER, SOCIALS } from "@/lib/portfolio-content";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-[92rem] 2xl:max-w-[105rem] 3xl:max-w-[120rem] flex-col gap-6 px-6 sm:px-10 lg:px-16 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{FOOTER.name}</p>
          <p className="mt-1 text-sm text-muted-foreground italic">{FOOTER.tagline}</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <p className="text-sm flex items-center gap-1.5 flex-wrap">
            <a
              className="link-underline inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github className="size-4 text-primary" />
              <span>GitHub</span>
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a
              className="link-underline inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin className="size-4 text-primary" />
              <span>LinkedIn</span>
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a
              className="link-underline inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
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
