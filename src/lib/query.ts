import { CRITERIA, type Filters, type Weights } from "./saw";

export type SearchParams = Record<string, string | string[] | undefined>;

export interface Preference {
  /** bobot kepentingan (skala 1–5 seperti Tabel I & III di jurnal) */
  weights: Weights;
  filters: Filters;
  top: number;
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const list = (v: string | string[] | undefined) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const num = (v: string | undefined) => {
  if (v === undefined || v.trim() === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

export function parseQuery(sp: SearchParams): Preference {
  const weights = {} as Weights;
  for (const c of CRITERIA) {
    const n = num(first(sp[`w_${c.key}`]));
    weights[c.key] = n === undefined ? c.defaultWeight : Math.min(10, Math.max(0, n));
  }
  const maxPrice = num(first(sp.maxPrice));
  const minRam = num(first(sp.minRam));
  const storage = list(sp.storage).map(Number).filter((n) => Number.isFinite(n) && n > 0);
  const processors = list(sp.processor).filter(Boolean);
  const top = Math.min(100, Math.max(1, Math.round(num(first(sp.top)) ?? 15)));

  return {
    weights,
    top,
    filters: {
      maxPrice: maxPrice && maxPrice > 0 ? maxPrice : undefined,
      manufacturers: list(sp.brand).filter(Boolean),
      minRamGb: minRam && minRam > 0 ? minRam : undefined,
      processors,
      storageGb: storage,
    },
  };
}

export function buildQuery(p: Preference, extra?: Record<string, string | number>): string {
  const q = new URLSearchParams();
  for (const c of CRITERIA) q.set(`w_${c.key}`, String(p.weights[c.key]));
  if (p.filters.maxPrice) q.set("maxPrice", String(p.filters.maxPrice));
  if (p.filters.minRamGb) q.set("minRam", String(p.filters.minRamGb));
  for (const b of p.filters.manufacturers ?? []) q.append("brand", b);
  for (const pr of p.filters.processors ?? []) q.append("processor", pr);
  for (const s of p.filters.storageGb ?? []) q.append("storage", String(s));
  q.set("top", String(p.top));
  for (const [k, v] of Object.entries(extra ?? {})) q.set(k, String(v));
  return q.toString();
}
