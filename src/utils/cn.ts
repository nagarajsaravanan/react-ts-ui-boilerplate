export type ClassValue = string | number | boolean | null | undefined

/**
 * Joins truthy class names cleanly.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter((value): value is string | number => Boolean(value) && value !== true).join(' ')
}
