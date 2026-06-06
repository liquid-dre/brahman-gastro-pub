import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  index,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Editorial index numeral, e.g. "02". */
  index?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <Reveal>
        <p
          className={`eyebrow flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
        >
          {index && (
            <span className="index-num text-[0.82rem] tracking-normal">{index}</span>
          )}
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.04] tracking-tight text-text">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={150}>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
