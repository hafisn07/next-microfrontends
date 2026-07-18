/** Tiny, dependency-free class-name joiner (keeps @repo/ui runtime-dep-free). */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
