export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatRate(rate: number): string {
  return `$${rate.toFixed(2)}/mi`;
}
