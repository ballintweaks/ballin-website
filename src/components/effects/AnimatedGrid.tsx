export function AnimatedGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 bg-grid mask-fade-b animate-grid-pan opacity-60 ${className}`}
    />
  );
}
