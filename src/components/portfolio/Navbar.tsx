import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LINKEDIN_URL } from "@/lib/portfolio-data";
import { CloudMark, LinkedInIcon } from "./icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto max-w-6xl rounded-2xl border px-4 transition-all duration-300 sm:px-6",
          scrolled || open
            ? "border-primary/20 bg-background/60 shadow-(--shadow-card) backdrop-blur-xl"
            : "border-transparent bg-background/20 backdrop-blur-md",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4">
          <a href="#home" className="flex min-w-0 items-center gap-2 font-display font-semibold">
            <CloudMark className="size-7 shrink-0 text-primary" />
            <span className="truncate">Rushi Patel</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="glass" size="sm" className="ml-2 h-9 px-4 text-sm">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon className="text-primary" />
                LinkedIn
              </a>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>

        {open && (
          <div className="flex flex-col gap-1 border-t border-border pt-2 pb-4 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-primary hover:bg-accent/60"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
