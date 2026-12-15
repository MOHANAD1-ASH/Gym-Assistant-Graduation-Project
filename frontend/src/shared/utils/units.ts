export function formatKg(value: number | null | undefined): string {
  return value == null ? '—' : `${value.toFixed(1)} kg`;
}

export function formatCm(value: number | null | undefined): string {
  return value == null ? '—' : `${value.toFixed(1)} cm`;
}

export function formatKcal(value: number | null | undefined): string {
  return value == null ? '—' : `${Math.round(value)} kcal`;
}

export function formatPct(value: number | null | undefined): string {
  return value == null ? '—' : `${value.toFixed(1)}%`;
}
