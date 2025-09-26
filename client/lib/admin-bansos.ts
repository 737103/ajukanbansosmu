import { BansosApplication, BansosStatus } from "./data";

const KEY = "ubs_bansos";

function read(): BansosApplication[] {
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as BansosApplication[]) : [];
}
function write(items: BansosApplication[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function adminApproveBansos(id: string) {
  const items = read();
  const idx = items.findIndex((i) => i.id === id);
  if (idx >= 0) {
    items[idx].status = "diterima";
    write(items);
    return items[idx];
  }
  return null;
}

export function adminRejectBansos(id: string, reason: string) {
  const items = read();
  const idx = items.findIndex((i) => i.id === id);
  if (idx >= 0) {
    (items[idx] as any).rejectReason = reason;
    items[idx].status = "ditolak" as BansosStatus;
    write(items);
    return items[idx];
  }
  return null;
}

export function adminDeleteBansos(id: string) {
  const items = read();
  const next = items.filter((i) => i.id !== id);
  write(next);
}
