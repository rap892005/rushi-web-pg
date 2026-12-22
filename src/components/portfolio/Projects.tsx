import { useEffect, useRef } from "react";
import { Cloud, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  categoryLabels,
  filterProjects,
  projectFilters,
  type Project,
  type ProjectFilter,
} from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Tilts the card towards the pointer and moves its glow highlight. */
function useTilt() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return ref;
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.category === "cloud" ? Cloud : Code2;
  const tiltRef = useTilt();
  return (
    <article
      ref={tiltRef}
      className="glass glow-hover tilt-card flex h-full flex-col rounded-2xl p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
          {categoryLabels[project.category]}
        </span>
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold sm:text-2xl">{project.title}</h3>
      {project.subtitle && <p className="mt-1 text-sm text-primary/90">{project.subtitle}</p>}
      <p className="mt-4 grow leading-relaxed text-muted-foreground">{project.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-xs text-muted-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

type ProjectsProps = {
  filter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
};

export function Projects({ filter, onFilterChange }: ProjectsProps) {
  const visible = filterProjects(filter);

  return (
    <section id="projects" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="03 / Projects" title="Featured Projects" />

        <Reveal>
          <div
            role="tablist"
            aria-label="Filter projects"
            className="glass mb-10 inline-flex max-w-full flex-wrap gap-1 rounded-full p-1.5"
          >
            {projectFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => onFilterChange(f.id)}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:px-5",
                  filter === f.id
                    ? "bg-(image:--gradient-primary) text-primary-foreground shadow-(--shadow-glow)"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={filter} className="grid gap-6 md:grid-cols-2">
          {visible.map((project, i) => (
            <div
              key={project.title}
              className="animate-in fade-in zoom-in-95 fill-mode-both duration-500"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <Reveal className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
