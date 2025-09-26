export type Role = "admin" | "warga";

export type WargaStatus = "pending" | "approved";

export interface WargaUser {
  nik: string; // 16-digit
  kk: string; // 16-digit
  rt: string; // starts with 00, length 3-4
  rw: string; // starts with 00, length 3-4
  wa: string; // whatsapp number
  nama: string;
  alamat: string;
  password: string;
  status: WargaStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  username: string;
  password: string;
}

export interface Session {
  role: Role;
  id: string; // username for admin, nik for warga
}

const LS_KEYS = {
  warga: "ubs_warga_users",
  admin: "ubs_admin_user",
  session: "ubs_session",
} as const;

function nowISO() {
  return new Date().toISOString();
}

function readWarga(): WargaUser[] {
  const raw = localStorage.getItem(LS_KEYS.warga);
  return raw ? (JSON.parse(raw) as WargaUser[]) : [];
}

function writeWarga(users: WargaUser[]) {
  localStorage.setItem(LS_KEYS.warga, JSON.stringify(users));
}

function readAdmin(): AdminUser {
  const raw = localStorage.getItem(LS_KEYS.admin);
  if (raw) return JSON.parse(raw) as AdminUser;
  const defaultAdmin: AdminUser = { username: "admin", password: "barsel123" };
  localStorage.setItem(LS_KEYS.admin, JSON.stringify(defaultAdmin));
  return defaultAdmin;
}

function writeAdmin(admin: AdminUser) {
  localStorage.setItem(LS_KEYS.admin, JSON.stringify(admin));
}

export function initStore() {
  const admin = readAdmin();
  if (admin.username === "admin" && admin.password === "admin123") {
    writeAdmin({ username: "admin", password: "barsel123" });
  }
  if (!localStorage.getItem(LS_KEYS.warga)) {
    writeWarga([]);
  }
}

export function setSession(session: Session | null) {
  if (!session) {
    localStorage.removeItem(LS_KEYS.session);
    return;
  }
  localStorage.setItem(LS_KEYS.session, JSON.stringify(session));
}

export function getSession(): Session | null {
  const raw = localStorage.getItem(LS_KEYS.session);
  return raw ? (JSON.parse(raw) as Session) : null;
}

export function logout() {
  setSession(null);
}

export function registerWarga(input: {
  nik: string;
  kk: string;
  rt: string;
  rw: string;
  wa: string;
  nama: string;
  alamat: string;
  password: string;
}): { ok: true } | { ok: false; error: string } {
  const nik = input.nik.trim();
  const kk = input.kk.trim();
  const rt = input.rt.trim();
  const rw = input.rw.trim();
  const wa = input.wa.trim();

  if (!/^\d{16}$/.test(nik)) {
    return { ok: false, error: "NIK harus 16 digit angka" };
  }
  if (!/^\d{16}$/.test(kk)) {
    return { ok: false, error: "No. KK harus 16 digit angka" };
  }
  if (!/^00\d{1,2}$/.test(rt)) {
    return { ok: false, error: "RT harus diawali 00 dan berjumlah 3-4 digit" };
  }
  if (!/^00\d{1,2}$/.test(rw)) {
    return { ok: false, error: "RW harus diawali 00 dan berjumlah 3-4 digit" };
  }
  if (!/^(\+62|62|0)\d{9,12}$/.test(wa)) {
    return { ok: false, error: "No. WA tidak valid" };
  }
  const users = readWarga();
  const exists = users.find((u) => u.nik === nik);
  if (exists) {
    return { ok: false, error: "NIK sudah terdaftar. Hubungi admin jika perlu bantuan." };
  }
  // Tolak pendaftaran jika No. KK sudah pernah terdaftar (apapun status akunnya)
  const duplicateKk = users.find((u) => u.kk === kk);
  if (duplicateKk) {
    return { ok: false, error: "No. KK sudah terdaftar. Pendaftaran ditolak." };
  }
  const user: WargaUser = {
    nik,
    kk,
    rt,
    rw,
    wa,
    nama: input.nama.trim(),
    alamat: input.alamat.trim(),
    password: input.password,
    status: "pending",
    createdAt: nowISO(),
    updatedAt: nowISO(),
  };
  users.push(user);
  writeWarga(users);
  return { ok: true };
}

export function loginWarga(nik: string, password: string): { ok: true } | { ok: false; error: string } {
  const users = readWarga();
  const user = users.find((u) => u.nik === nik.trim());
  if (!user) return { ok: false, error: "Akun tidak ditemukan. Silakan daftar terlebih dahulu." };
  if (user.status !== "approved") return { ok: false, error: "Akun belum diverifikasi admin." };
  if (user.password !== password) return { ok: false, error: "Password salah." };
  setSession({ role: "warga", id: user.nik });
  return { ok: true };
}

export function loginAdmin(username: string, password: string): { ok: true } | { ok: false; error: string } {
  const admin = readAdmin();
  if (admin.username !== username.trim() || admin.password !== password) {
    return { ok: false, error: "Username atau password salah." };
  }
  setSession({ role: "admin", id: admin.username });
  return { ok: true };
}

export function listPendingWarga(): WargaUser[] {
  return readWarga().filter((u) => u.status === "pending");
}

export function listAllWarga(): WargaUser[] {
  return readWarga();
}

export function listApprovedWarga(): WargaUser[] {
  return readWarga().filter((u) => u.status === "approved");
}

export function getWargaByNik(nik: string): WargaUser | null {
  const warga = readWarga();
  return warga.find((u) => u.nik === nik) || null;
}

export function adminAcceptWarga(nik: string) {
  const users = readWarga();
  const idx = users.findIndex((u) => u.nik === nik);
  if (idx >= 0) {
    users[idx].status = "approved";
    users[idx].updatedAt = nowISO();
    writeWarga(users);
  }
}

export function adminDeleteWarga(nik: string) {
  const users = readWarga();
  const next = users.filter((u) => u.nik !== nik);
  writeWarga(next);
}

export function adminResetPassword(nik: string): string | null {
  const users = readWarga();
  const idx = users.findIndex((u) => u.nik === nik);
  if (idx < 0) return null;
  const defaultPassword = "123456";
  users[idx].password = defaultPassword;
  users[idx].updatedAt = nowISO();
  writeWarga(users);
  return defaultPassword;
}

export function updateAdminCredentials(input: { username?: string; password?: string }) {
  const current = readAdmin();
  const next: AdminUser = {
    username: input.username?.trim() || current.username,
    password: input.password ?? current.password,
  };
  writeAdmin(next);
}

function generateTempPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
