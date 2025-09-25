import { getSession } from "./auth";

export type BansosStatus = "diajukan" | "diproses" | "diterima" | "ditolak";

export interface BansosApplication {
  id: string;
  nik: string;
  nama: string;
  kategori: string;
  deskripsi: string;
  createdAt: string;
  status: BansosStatus;
}

export interface SanggahanItem {
  id: string;
  pengajuNik: string;
  targetNik: string; // bisa diri sendiri atau warga lain
  alasan: string;
  createdAt: string;
}

const LS = {
  bansos: "ubs_bansos",
  sanggahan: "ubs_sanggahan",
};

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function read<T>(key: string): T[] {
  const raw = localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T[]) : [];
}
function write<T>(key: string, items: T[]) {
  localStorage.setItem(key, JSON.stringify(items));
}

// Bansos
export function createBansos(input: { kategori: string; deskripsi: string; nama: string; nik: string }): BansosApplication {
  const items = read<BansosApplication>(LS.bansos);
  const app: BansosApplication = {
    id: uid(),
    nik: input.nik,
    nama: input.nama,
    kategori: input.kategori,
    deskripsi: input.deskripsi.trim(),
    createdAt: new Date().toISOString(),
    status: "diajukan",
  };
  items.push(app);
  write(LS.bansos, items);
  return app;
}

export function listBansosByNik(nik: string): BansosApplication[] {
  return read<BansosApplication>(LS.bansos).filter((i) => i.nik === nik);
}

export function deleteBansos(id: string, nik: string) {
  const items = read<BansosApplication>(LS.bansos);
  const next = items.filter((i) => !(i.id === id && i.nik === nik));
  write(LS.bansos, next);
}

// Sanggahan
export function createSanggahan(input: { pengajuNik: string; targetNik: string; alasan: string }): SanggahanItem {
  const items = read<SanggahanItem>(LS.sanggahan);
  const s: SanggahanItem = {
    id: uid(),
    pengajuNik: input.pengajuNik,
    targetNik: input.targetNik,
    alasan: input.alasan.trim(),
    createdAt: new Date().toISOString(),
  };
  items.push(s);
  write(LS.sanggahan, items);
  return s;
}

export function listSanggahanByPengaju(nik: string): SanggahanItem[] {
  return read<SanggahanItem>(LS.sanggahan).filter((s) => s.pengajuNik === nik);
}

export function deleteSanggahan(id: string, nik: string) {
  const items = read<SanggahanItem>(LS.sanggahan);
  write(LS.sanggahan, items.filter((s) => !(s.id === id && s.pengajuNik === nik)));
}
