import { GraduationCap } from "lucide-react";
import { ABOUT_BIO, education } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="01 / About" title="About Me" />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="glass h-full rounded-2xl p-6 sm:p-10">
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl sm:leading-relaxed">
                {ABOUT_BIO}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-2">
            <Reveal>
              <h3 className="font-mono text-sm tracking-widest text-primary uppercase">
                Education
              </h3>
            </Reveal>
            <ul className="mt-4 space-y-4">
              {education.map((item, i) => (
                <li key={item.title}>
                  <Reveal delay={80 + i * 80}>
                    <div className="glass glow-hover flex items-start gap-4 rounded-2xl p-5 sm:p-6">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                        <GraduationCap className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="leading-snug font-semibold">{item.title}</p>
                        <p className="mt-1.5 text-sm text-muted-foreground">{item.school}</p>
                        {item.note && (
                          <p className="mt-3 inline-block rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
