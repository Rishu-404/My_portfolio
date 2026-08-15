import { FOOTER, SOCIALS } from "@/lib/portfolio-content";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{FOOTER.name}</p>
          <p className="mt-1 text-sm text-muted-foreground italic">{FOOTER.tagline}</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <p className="text-sm">
            <a
              className="link-underline"
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a
              className="link-underline"
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a className="link-underline" href={SOCIALS.email}>
              Email
            </a>
          </p>
          <p className="label-mono">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
