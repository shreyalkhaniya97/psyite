/**
 * Merge class names, filtering out falsy values.
 *
 * Usage:
 *   cn("base", isActive && "active", isPrimary && "primary")
 *   // => "base active" (when both booleans are true)
 */
export function cn(
  ...inputs: (string | boolean | null | undefined)[]
): string {
  return inputs.filter(Boolean).join(" ");
}
