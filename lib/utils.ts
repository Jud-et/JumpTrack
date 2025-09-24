export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
export function mlToOz(ml: number) {
  return Math.round((ml / 29.5735) * 10) / 10;
}
