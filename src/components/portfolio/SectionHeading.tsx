import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-sm tracking-widest text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      <div className="mt-5 h-px w-24 bg-(image:--gradient-primary)" />
    </Reveal>
  );
}
