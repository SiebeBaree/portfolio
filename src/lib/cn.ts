type ClassValue = string | false | null | undefined;

/** Joins class names and drops the falsy ones. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
