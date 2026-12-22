import { Award, Cloud, ExternalLink, Code2, Network, Server, type LucideIcon } from "lucide-react";
import {
  certifications,
  skillGroups,
  type Certification,
  type SkillGroupId,
} from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const groupIcons: Record<SkillGroupId, LucideIcon> = {
  cloud: Cloud,
  systems: Server,
  networking: Network,
  programming: Code2,
};

const certCardClass = "glass glow-hover flex h-full items-start gap-4 rounded-2xl p-5";

function CertificationCard({ cert }: { cert: Certification }) {
  const body = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(image:--gradient-primary) text-primary-foreground">
        <Award className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs tracking-wide text-primary uppercase">{cert.tag}</p>
        <p className="mt-1 leading-snug font-semibold">{cert.name}</p>
        {cert.certificateUrl && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary">
            View certificate
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </p>
        )}
      </div>
    </>
  );

  if (!cert.certificateUrl) return <div className={certCardClass}>{body}</div>;

  return (
    <a
      href={cert.certificateUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${cert.name}: view certificate (opens in a new tab)`}
      className={`${certCardClass} cursor-pointer focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden`}
    >
      {body}
    </a>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="04 / Skills" title="Skills & Certifications" />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = groupIcons[group.id];
            return (
              <Reveal
                key={group.id}
                delay={i * 80}
                className={group.id === "cloud" ? "md:col-span-2" : ""}
              >
                <div className="glass h-full rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="cursor-default rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 font-mono text-sm text-foreground/90 shadow-[0_0_18px_-8px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/70 hover:text-primary hover:shadow-[0_0_22px_-4px_var(--primary)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 mb-8">
          <h3 className="font-display text-2xl font-semibold sm:text-3xl">Certifications</h3>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 60}>
              <CertificationCard cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
