import Link from "next/link";

type Tone = "default" | "invert";

const TONES: Record<Tone, string> = {
  // Brass outline + brass text on teal/dark surfaces; the fill slides in brass,
  // text flips to deep teal so it stays legible on the fill.
  default:
    "border-accent text-accent before:bg-accent hover:text-bg focus-visible:outline-accent-soft motion-reduce:hover:bg-accent motion-reduce:hover:text-bg",
  // For brass surfaces: teal outline + teal text; fill in teal, text → brass.
  invert:
    "border-bg text-bg before:bg-bg hover:text-accent focus-visible:outline-bg motion-reduce:hover:bg-bg motion-reduce:hover:text-accent",
};

// Rounded slide-fill button, timed to the site's motion language (no bounce),
// with a reduced-motion path that swaps the slide/scale for a plain colour change.
const base = [
  "group relative z-0 inline-flex items-center justify-center gap-2 overflow-hidden",
  "rounded-full border px-7 py-3.5 text-sm font-semibold tracking-wide",
  "transition-[color,border-color,transform] duration-300 ease-[var(--ease-out-soft)]",
  "hover:scale-[1.03] active:scale-[0.97]",
  "focus-visible:outline-2 focus-visible:outline-offset-[3px]",
  // sliding circular fill (::before)
  "before:absolute before:inset-0 before:-z-10 before:translate-x-[140%] before:translate-y-[140%]",
  "before:scale-[2.4] before:rounded-[100%] before:content-['']",
  "before:transition-transform before:duration-[520ms] before:ease-[var(--ease-out-soft)]",
  "hover:before:translate-x-0 hover:before:translate-y-0",
  // reduced motion: no slide, no scale — colour change only
  "motion-reduce:hover:scale-100 motion-reduce:active:scale-100 motion-reduce:before:hidden",
].join(" ");

export function Button({
  href,
  children,
  external = false,
  tone = "default",
  withArrow = false,
  className = "",
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  tone?: Tone;
  withArrow?: boolean;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1 motion-reduce:transition-none"
        >
          →
        </span>
      )}
    </>
  );

  const cls = `${base} ${TONES[tone]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
