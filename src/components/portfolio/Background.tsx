import { useEffect, useRef } from "react";
import carAsset from "@/assets/top-view-coupe.webp.asset.json";

/** Where the car's top edge sits, as a share of the screen height, at the top of the page. */
const START = 0.14;
/** Gap left under the car, as a share of the screen height, at the end of the page. */
const END_GAP = 0.05;

/** Fixed backdrop: a road seen from above; the car drives down it as the page scrolls. */
export function Background() {
  const carRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const car = carRef.current;
    const road = roadRef.current;
    if (!car || !road) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const max = document.documentElement.scrollHeight - viewport;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const start = viewport * START;
      const end = Math.max(start, viewport - car.offsetHeight - viewport * END_GAP);
      car.style.transform = `translate3d(-50%, ${start + (end - start) * progress}px, 0)`;
      car.dataset["progress"] = progress.toFixed(3);
      road.style.setProperty("--road-y", `${-window.scrollY * 0.5}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb -top-32 -left-24 size-[28rem] bg-primary opacity-30" />
      <div className="orb -bottom-40 left-1/4 size-[26rem] bg-primary-glow opacity-20 [animation-delay:-9s]" />

      <div
        ref={roadRef}
        className="absolute inset-y-0 left-[76%] w-[clamp(200px,24vw,340px)] -translate-x-1/2"
      >
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-foreground/4 to-transparent" />
        <div className="road-dash absolute inset-y-0 left-0 w-0.5" />
        <div className="road-dash absolute inset-y-0 right-0 w-0.5" />

        <div
          ref={carRef}
          data-testid="scroll-car"
          className="absolute top-0 left-1/2 w-[clamp(92px,11vw,168px)] opacity-70 sm:opacity-100 transition-transform duration-200 ease-out will-change-transform"
          style={{ transform: `translate3d(-50%, ${START * 100}vh, 0)` }}
        >
          <div className="headlight-beam absolute top-[90%] left-1/2 h-[36vh] w-[210%] -translate-x-1/2" />
          <img
            src={carAsset.url}
            alt=""
            width={504}
            height={1068}
            fetchPriority="high"
            className="relative h-auto w-full drop-shadow-[0_0_26px_color-mix(in_oklab,var(--primary)_45%,transparent)]"
          />
        </div>
      </div>
    </div>
  );
}
