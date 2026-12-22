import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { HERO_BADGE, LINKEDIN_URL, stats, typingPhrases, type Stat } from "@/lib/portfolio-data";
import { LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";

/** The three focus areas, sliding up one at a time on their own. */
function FocusLines() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const count = typingPhrases.length;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 2600);
    return () => clearInterval(id);
  }, [playing, count]);

  const previous = (index - 1 + count) % count;

  return (
    <div className="mt-6 flex items-center gap-3 font-mono text-sm sm:text-lg">
      <span className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
      <ul className="sr-only">
        {typingPhrases.map((phrase) => (
          <li key={phrase}>{phrase}</li>
        ))}
      </ul>
      <div aria-hidden="true" data-testid="focus-line" className="grid min-w-0 overflow-hidden">
        {typingPhrases.map((phrase, i) => (
          <span
            key={phrase}
            data-active={i === index}
            className={cn(
              "col-start-1 row-start-1 py-1 whitespace-nowrap text-primary transition-all duration-500 ease-out motion-reduce:transition-none",
              i === index && "translate-y-0 opacity-100",
              i !== index && i === previous && "-translate-y-full opacity-0",
              i !== index && i !== previous && "translate-y-full opacity-0",
            )}
          >
            {phrase}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause sliding lines" : "Play sliding lines"}
        className="grid size-7 shrink-0 place-items-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
      >
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </div>
  );
}

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const duration = 1500;
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {current}
      {suffix}
    </span>
  );
}

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="glass glow-hover rounded-2xl p-5">
      <div className="text-gradient font-display text-3xl font-bold sm:text-4xl">
        {stat.kind === "count" ? (
          <CountUp value={stat.value} suffix={stat.suffix} />
        ) : (
          <span className="font-mono text-2xl sm:text-[1.7rem]">{stat.text}</span>
        )}
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative px-5 pt-36 pb-20 sm:px-8 sm:pt-44 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-wide text-primary uppercase sm:text-sm">
            <span className="pulse-dot size-2 rounded-full bg-primary" />
            {HERO_BADGE}
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-7 font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl lg:text-8xl">
            Hi, I&apos;m <span className="text-gradient">Rushi Patel</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <FocusLines />
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button asChild variant="glow" size="xl">
              <a href="#projects">
                Explore Projects
                <ArrowDown />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon className="text-primary" />
                LinkedIn Profile
              </a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={350 + i * 90}>
              <StatCard stat={stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
