import { CONNECT, SOCIALS } from "@/lib/portfolio-content";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { toast } from "sonner";
import { Github, Linkedin, Mail } from "lucide-react";

const LINKS = [
  {
    label: "GitHub",
    sublabel: "github.com/Rishu-404",
    href: SOCIALS.github,
    external: true,
    icon: Github,
  },
  {
    label: "LinkedIn",
    sublabel: "rishav-kumar-397010323",
    href: SOCIALS.linkedin,
    external: true,
    icon: Linkedin,
  },
  {
    label: "Email",
    sublabel: SOCIALS.emailRaw,
    href: SOCIALS.email,
    external: false,
    isEmail: true,
    icon: Mail,
  },
];

export function Connect() {
  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SOCIALS.emailRaw).catch(() => {});
    }
    toast.success(`Copied email (${SOCIALS.emailRaw}) & opening mail composer!`);

    window.open(SOCIALS.gmailCompose, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="connect" className="section-y relative overflow-hidden border-t border-border">
      <div
        className="pointer-events-none absolute -bottom-52 left-1/2 size-[clamp(20rem,45vw,40rem)] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{ background: "var(--primary)" }}
        aria-hidden="true"
      />
      <div className="site-container relative">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="label-mono text-primary">07</span>
            <span className="h-px w-10 bg-border" aria-hidden="true" />
            <span className="label-mono">Let's Connect</span>
          </div>
        </Reveal>

        <h2 className="mt-[clamp(1.5rem,3vw,2.5rem)] font-display text-[clamp(2.6rem,5vw+1rem,8rem)] leading-[0.95] font-semibold tracking-tight">
          <RevealWords text={CONNECT.heading} />
        </h2>

        <Reveal delay={0.1}>
          <p className="text-body-lg mt-[clamp(1.5rem,3vw,2.5rem)] max-w-[min(100%,42rem)] text-muted-foreground">
            {CONNECT.body}{" "}
            <span className="font-medium text-foreground">{CONNECT.emphasis}</span>
          </p>
        </Reveal>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] border-t border-border pt-[clamp(1.5rem,3vw,2.5rem)]">
          <p className="label-mono">{CONNECT.find}</p>
          <ul className="mt-[clamp(1rem,2vw,1.5rem)] flex flex-col gap-px overflow-hidden rounded-lg border border-border bg-border sm:flex-row">
            {LINKS.map((l) => {
              const Icon = l.icon;
              return (
                <li key={l.label} className="flex-1 bg-background">
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer noopener" : undefined}
                    onClick={l.isEmail ? handleEmailClick : undefined}
                    className="group flex h-full min-h-[clamp(7rem,12vw,8.5rem)] flex-col justify-between p-[clamp(1.25rem,2.5vw,1.75rem)] transition-colors duration-400 hover:bg-surface"
                  >
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="flex size-[clamp(2.25rem,3vw,2.75rem)] items-center justify-center rounded-xl border border-border/80 bg-surface/60 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10">
                          <Icon className="size-[clamp(1rem,1.5vw,1.25rem)]" />
                        </div>
                        <span className="font-display text-[clamp(1.125rem,1.2vw+0.85rem,1.375rem)] font-medium tracking-tight">
                          {l.label}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      >
                        ↗
                      </span>
                    </div>
                    {l.sublabel ? (
                      <span className="label-mono mt-[clamp(0.75rem,1.5vw,1.25rem)] text-muted-foreground transition-colors group-hover:text-foreground">
                        {l.sublabel}
                      </span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
