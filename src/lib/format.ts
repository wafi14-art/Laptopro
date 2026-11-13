const id = "id-ID";
export const fmtInt = (n: number) => n.toLocaleString(id, { maximumFractionDigits: 0 });
export const fmtDec = (n: number, d = 2) =>
  n.toLocaleString(id, { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtPct = (n: number) => `${(n * 100).toLocaleString(id, { maximumFractionDigits: 0 })}%`;
