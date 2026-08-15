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
    <section id="connect" className="relative overflow-hidden border-t border-border py-28 sm:py-40">
      <div
        className="pointer-events-none absolute -bottom-52 left-1/2 size-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{ background: "var(--primary)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[92rem] 2xl:max-w-[105rem] 3xl:max-w-[120rem] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="label-mono text-primary">07</span>
            <span className="h-px w-10 bg-border" aria-hidden="true" />
            <span className="label-mono">Let's Connect</span>
          </div>
        </Reveal>

        <h2 className="mt-10 font-display text-[clamp(2.6rem,10vw,8rem)] leading-[0.95] font-semibold tracking-tight">
          <RevealWords text={CONNECT.heading} />
        </h2>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {CONNECT.body}{" "}
            <span className="font-medium text-foreground">{CONNECT.emphasis}</span>
          </p>
        </Reveal>

        <div className="mt-16 border-t border-border pt-10">
          <p className="label-mono">{CONNECT.find}</p>
          <ul className="mt-6 flex flex-col gap-px overflow-hidden rounded-lg border border-border bg-border sm:flex-row">
            {LINKS.map((l) => {
              const Icon = l.icon;
              return (
                <li key={l.label} className="flex-1 bg-background">
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer noopener" : undefined}
                    onClick={l.isEmail ? handleEmailClick : undefined}
                    className="group flex flex-col justify-between p-7 transition-colors duration-400 hover:bg-surface h-full min-h-[8.5rem]"
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3.5">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-border/80 bg-surface/60 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10">
                          <Icon className="size-5" />
                        </div>
                        <span className="font-display text-xl font-medium tracking-tight">{l.label}</span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      >
                        ↗
                      </span>
                    </div>
                    {l.sublabel ? (
                      <span className="mt-5 label-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">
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
