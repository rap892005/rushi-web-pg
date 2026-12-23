import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_LINE, EMAIL, FOOTER_TEXT, LINKEDIN_URL } from "@/lib/portfolio-data";
import { LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl border-primary/40 px-6 py-14 text-center shadow-(--shadow-glow) sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="orb -top-24 left-1/2 size-72 -translate-x-1/2 bg-primary opacity-30"
            />
            <div className="relative">
              <p className="font-mono text-sm tracking-widest text-primary uppercase">
                05 / Contact
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s <span className="text-gradient">connect</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted-foreground sm:text-lg">
                {CONTACT_LINE}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="glow" size="xl">
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon />
                    Connect on LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" size="xl">
                  <a href={`mailto:${EMAIL}`}>
                    <Mail className="size-4" aria-hidden="true" />
                    {EMAIL}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8 text-center text-sm text-muted-foreground">
      {FOOTER_TEXT}
    </footer>
  );
}
