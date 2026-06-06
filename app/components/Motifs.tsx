/* ----------------------------------------------------------------------------
   Line-art motifs for The Brahman Gastro Pub.
   Hand-drawn single-weight strokes on a 0–100 viewBox. Shared between the
   signature loader (where each stroke is drawn in via stroke-dashoffset) and
   decorative page accents. Every drawable element carries pathLength={1} so the
   loader can animate any shape with a uniform dash, regardless of real length.
   All are stroke-only (fill via the `.brk-fill` class when the loader's colour
   beat kicks in) and decorative (aria-hidden handled by the consumer).
---------------------------------------------------------------------------- */

type MotifProps = React.SVGProps<SVGSVGElement> & {
  /** Stroke width in user units (viewBox is 100). */
  strokeWidth?: number;
};

const baseProps = (strokeWidth: number) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
  pathLength: 1,
});

/** Front-facing Brahman bull head: sweeping horns, ears, eyes, nose ring. */
export function BullHead({ strokeWidth = 1.6, ...props }: MotifProps) {
  const p = baseProps(strokeWidth);
  return (
    <svg viewBox="0 0 100 100" {...props}>
      {/* horns */}
      <path
        {...p}
        d="M35 29 C25 22 15 21 9 12 C8 9 12 8 14 11 C20 19 29 23 37 26"
      />
      <path
        {...p}
        d="M65 29 C75 22 85 21 91 12 C92 9 88 8 86 11 C80 19 71 23 63 26"
      />
      {/* head */}
      <path
        {...p}
        className="brk-fill"
        d="M37 26 C33 29 31 34 31 41 C31 49 27 53 29 61 C31 72 39 81 50 83 C61 81 69 72 71 61 C73 53 69 49 69 41 C69 34 67 29 63 26 C57 23 43 23 37 26 Z"
      />
      {/* ears */}
      <path {...p} d="M31 40 C23 39 18 42 16 47 C22 48 28 46 31 44" />
      <path {...p} d="M69 40 C77 39 82 42 84 47 C78 48 72 46 69 44" />
      {/* eyes */}
      <path {...p} d="M39 47 C41 44 46 44 48 48 C46 51 41 51 39 49 Z" />
      <path {...p} d="M61 47 C59 44 54 44 52 48 C54 51 59 51 61 49 Z" />
      {/* muzzle */}
      <path
        {...p}
        d="M42 63 C39 65 39 72 43 75 C47 78 53 78 57 75 C61 72 61 65 58 63 C53 61 47 61 42 63 Z"
      />
      {/* nostrils */}
      <path {...p} d="M45 68 C46 70 48 70 48 68" />
      <path {...p} d="M55 68 C54 70 52 70 52 68" />
      {/* nose ring */}
      <circle {...p} cx="50" cy="78" r="4.5" />
    </svg>
  );
}

/** A foaming tankard of ale with handle and rising bubbles. */
export function Pint({ strokeWidth = 1.6, ...props }: MotifProps) {
  const p = baseProps(strokeWidth);
  return (
    <svg viewBox="0 0 100 100" {...props}>
      {/* foam head */}
      <path
        {...p}
        className="brk-fill"
        d="M30 33 C28 27 33 24 37 26 C39 21 46 21 49 25 C52 20 60 22 61 27 C66 25 71 29 69 34"
      />
      {/* glass body */}
      <path {...p} d="M31 34 L33 84 C33 87 35 88 38 88 L61 88 C64 88 66 87 66 84 L68 34" />
      {/* handle */}
      <path {...p} d="M68 44 C80 44 80 68 67 68" />
      {/* ale line + bubbles */}
      <path {...p} d="M33 44 L67 44" />
      <circle {...p} cx="44" cy="58" r="2.4" />
      <circle {...p} cx="53" cy="66" r="1.8" />
      <circle {...p} cx="47" cy="73" r="1.6" />
    </svg>
  );
}

/** A stalk of wheat / barley — central stem with paired grains and awns. */
export function Wheat({ strokeWidth = 1.6, ...props }: MotifProps) {
  const p = baseProps(strokeWidth);
  const grains: React.ReactNode[] = [];
  // paired grains stepping down the stem
  for (let i = 0; i < 5; i++) {
    const y = 30 + i * 10;
    grains.push(
      <path key={`l${i}`} {...p} d={`M50 ${y + 4} C43 ${y} 41 ${y + 5} 45 ${y + 9} C49 ${y + 9} 50 ${y + 6} 50 ${y + 4}`} />,
      <path key={`r${i}`} {...p} d={`M50 ${y + 4} C57 ${y} 59 ${y + 5} 55 ${y + 9} C51 ${y + 9} 50 ${y + 6} 50 ${y + 4}`} />,
    );
  }
  return (
    <svg viewBox="0 0 100 100" {...props}>
      {/* stem */}
      <path {...p} d="M50 90 L50 30" />
      {/* awns at the tip */}
      <path {...p} d="M50 30 L46 19" />
      <path {...p} d="M50 30 L50 17" />
      <path {...p} d="M50 30 L54 19" />
      {/* top grain */}
      <path {...p} className="brk-fill" d="M50 30 C45 26 46 21 50 19 C54 21 55 26 50 30 Z" />
      {grains}
    </svg>
  );
}

/** Crossed fork & knife. */
export function Cutlery({ strokeWidth = 1.6, ...props }: MotifProps) {
  const p = baseProps(strokeWidth);
  return (
    <svg viewBox="0 0 100 100" {...props}>
      {/* fork (top-left to bottom-right) */}
      <path {...p} d="M34 16 L34 30 C34 35 38 37 41 38 L52 84" />
      <path {...p} d="M40 16 L40 30" />
      <path {...p} d="M46 16 L46 30 C46 35 44 37 41 38" />
      {/* knife (top-right to bottom-left) */}
      <path {...p} className="brk-fill" d="M64 16 C70 20 70 34 60 42 L57 44" />
      <path {...p} d="M60 42 L48 84" />
    </svg>
  );
}

/** A hop cone with overlapping bracts. */
export function Hop({ strokeWidth = 1.6, ...props }: MotifProps) {
  const p = baseProps(strokeWidth);
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <path {...p} d="M50 18 L50 26" />
      <path
        {...p}
        className="brk-fill"
        d="M50 26 C39 30 35 44 40 60 C44 74 50 82 50 82 C50 82 56 74 60 60 C65 44 61 30 50 26 Z"
      />
      <path {...p} d="M41 40 C46 44 54 44 59 40" />
      <path {...p} d="M40 52 C46 57 54 57 60 52" />
      <path {...p} d="M43 64 C47 68 53 68 57 64" />
      <path {...p} d="M50 36 L50 76" />
    </svg>
  );
}

export type MotifName = "bull" | "pint" | "wheat" | "cutlery" | "hop";

export const MOTIFS: Record<MotifName, (props: MotifProps) => React.ReactElement> = {
  bull: BullHead,
  pint: Pint,
  wheat: Wheat,
  cutlery: Cutlery,
  hop: Hop,
};
