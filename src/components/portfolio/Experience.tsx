import { useEffect, useRef } from "react";
import { experiences } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  // The glowing line fills as the timeline scrolls through the middle of the screen.
  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!track || !fill) return;
    const update = () => {
      const rect = track.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - rect.top) / rect.height;
      fill.style.transform = `scaleY(${Math.max(0, Math.min(1, progress))})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="experience" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="02 / Experience" title="Experience Timeline" />

        <div ref={trackRef} className="relative">
          <div className="absolute top-2 bottom-2 left-[11px] w-px bg-border sm:left-[15px]" />
          <div
            ref={fillRef}
            className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-(image:--gradient-primary) shadow-(--shadow-glow) transition-transform duration-150 ease-out sm:left-[15px]"
          />

          <ol className="space-y-8">
            {experiences.map((exp, i) => (
              <li key={exp.role} className="relative pl-10 sm:pl-16">
                <span className="pulse-dot absolute top-7 left-[6px] size-[11px] rounded-full bg-primary shadow-(--shadow-glow) sm:left-[10px]" />
                <Reveal delay={i * 80}>
                  <article className="glass glow-hover rounded-2xl p-6 sm:p-8">
                    <p className="font-mono text-xs tracking-wide text-primary sm:text-sm">
                      {exp.period}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{exp.company}</p>
                    <p className="mt-4 leading-relaxed text-foreground/85">{exp.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
