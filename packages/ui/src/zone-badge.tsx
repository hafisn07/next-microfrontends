import { cn } from "./cn";

/**
 * Shows which zone/app rendered this markup. Because it's shared via @repo/ui,
 * you can see the same component rendered by different zones (host vs store),
 * which makes the micro-frontend boundaries visible in the UI.
 */
export function ZoneBadge({ zone, className }: { zone: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-2.5 py-0.5 font-mono text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
      zone: {zone}
    </span>
  );
}
