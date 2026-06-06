/**
 * The Brahman bull — the brand's signature mark, rendered from the real logo
 * silhouette as a recolourable CSS mask. Layered: a brass "echo" offset behind
 * a cream bull, for depth. Decorative only.
 */
export function BullMark({
  className = "",
  tone = "cream",
}: {
  className?: string;
  tone?: "cream" | "brass" | "layered";
}) {
  if (tone === "layered") {
    return (
      <div className={`relative ${className}`} aria-hidden="true">
        <div className="bull-mark bull-mark--brass absolute inset-0 translate-x-[1.5%] translate-y-[2%] opacity-40 blur-[1px]" />
        <div className="bull-mark absolute inset-0" />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`bull-mark ${tone === "brass" ? "bull-mark--brass" : ""} ${className}`}
    />
  );
}
