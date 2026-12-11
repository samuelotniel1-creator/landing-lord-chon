import { Sparkle } from "@/components/icons";
import { EVENT_TYPES } from "@/lib/site";

export function EventMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {EVENT_TYPES.map((t) => (
        <li key={t} className="flex items-center gap-6 px-6 font-display text-[clamp(1.3rem,2.6vw,2rem)] whitespace-nowrap">
          {t}
          <Sparkle className="size-5 text-gold" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee relative z-10 -my-6 -rotate-2 border-y-[3px] border-ink bg-red py-4 text-cream shadow-[0_8px_0_var(--ink)]">
      <p className="sr-only">Hacemos: {EVENT_TYPES.join(", ")}.</p>
      <div className="overflow-hidden">
        <div className="marquee-track">
          {row(true)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
