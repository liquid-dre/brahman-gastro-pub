import { BullHead } from "./Motifs";
import { BullMark } from "./BullMark";

/**
 * The Brahman wordmark.
 * `mark="head"` uses the front-facing line-art bull (loader, footer);
 * `mark="bull"` uses the standing bull from the real logo — the same mark shown
 * beside the hero "Dry-aged & chargrilled" caption — in brass.
 * `layout="stacked"` centres the mark over two wordmark lines; `inline` sits it left.
 */
export function Logo({
  layout = "inline",
  mark = "head",
  className = "",
}: {
  layout?: "inline" | "stacked";
  mark?: "head" | "bull";
  className?: string;
}) {
  const Mark =
    mark === "bull"
      ? ({ className: c }: { className?: string }) => (
          <BullMark tone="brass" className={c} />
        )
      : ({ className: c }: { className?: string }) => (
          <BullHead className={c} aria-hidden="true" />
        );

  if (layout === "stacked") {
    return (
      <span className={`flex flex-col items-center gap-3 text-text ${className}`}>
        <Mark className={mark === "bull" ? "h-12 w-[4.6rem] text-accent" : "h-14 w-14 text-accent"} />
        <span className="flex flex-col items-center leading-[0.95]">
          <span className="font-display text-2xl tracking-[0.14em]">
            THE BRAHMAN
          </span>
          <span className="font-display text-sm tracking-[0.42em] text-accent">
            GASTRO PUB
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`flex items-center gap-3 text-text ${className}`}>
      <Mark
        className={
          mark === "bull"
            ? "h-9 w-14 shrink-0 text-accent"
            : "h-9 w-9 shrink-0 text-accent"
        }
      />
      <span className="flex flex-col leading-[0.92]">
        <span className="font-display text-base tracking-[0.13em]">
          THE BRAHMAN
        </span>
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.34em] text-accent">
          Gastro Pub
        </span>
      </span>
    </span>
  );
}
