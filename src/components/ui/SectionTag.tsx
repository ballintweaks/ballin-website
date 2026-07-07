import { cn } from "@/lib/utils";

export function SectionTag({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-accent-secondary",
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-secondary opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-secondary" />
      </span>
      {children}
    </span>
  );
}
