import { supabase } from './supabase'
import type { Database } from './supabase'

export type Role = "admin" | "warga";
export type WargaStatus = "pending" | "approved";

export interface WargaUser {
  id: string;
  nik: string;
  kk: string;
  rt: string;
  rw: string;
  wa: string;
  nama: string;
  alamat: string;
  password: string;
  status: WargaStatus;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  username: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export interface Session {
  role: Role;
  id: string;
  user: WargaUser | AdminUser;
}

// Session management
export function setSession(session: Session | null) {
  if (!session) {
    localStorage.removeItem('ubs_session');
    return;
  }
  localStorage.setItem('ubs_session', JSON.stringify(session));
}

export function getSession(): Session | null {
  const raw = localStorage.getItem('ubs_session');
  return raw ? (JSON.parse(raw) as Session) : null;
}

export function logout() {
  setSession(null);
}

// Warga functions
export async function registerWarga(input: {
  nik: string;
  kk: string;
  rt: string;
  rw: string;
  wa: string;
  nama: string;
  alamat: string;
  password: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const nik = input.nik.trim();
  const kk = input.kk.trim();
  const rt = input.rt.trim();
  const rw = input.rw.trim();
  const wa = input.wa.trim();

  // Validation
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

  try {
    // Check if NIK already exists
    const { data: existingNik } = await supabase
      .from('warga_users')
      .select('nik')
      .eq('nik', nik)
      .single();

    if (existingNik) {
      return { ok: false, error: "NIK sudah terdaftar. Hubungi admin jika perlu bantuan." };
    }

    // Check if KK already exists
    const { data: existingKk } = await supabase
      .from('warga_users')
      .select('kk')
      .eq('kk', kk)
      .single();

    if (existingKk) {
      return { ok: false, error: "No. KK sudah terdaftar. Pendaftaran ditolak." };
    }

    // Insert new warga user
    const { error } = await supabase
      .from('warga_users')
      .insert({
        nik,
        kk,
        rt,
        rw,
        wa,
        nama: input.nama.trim(),
        alamat: input.alamat.trim(),
        password: input.password,
        status: 'pending'
      });

    if (error) {
      console.error('Registration error:', error);
      return { ok: false, error: "Terjadi kesalahan saat mendaftar. Silakan coba lagi." };
    }

    return { ok: true };
  } catch (error) {
    console.error('Registration error:', error);
    return { ok: false, error: "Terjadi kesalahan saat mendaftar. Silakan coba lagi." };
  }
}

export async function loginWarga(nik: string, password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const { data, error } = await supabase
      .from('warga_users')
      .select('*')
      .eq('nik', nik.trim())
      .single();

    if (error || !data) {
      return { ok: false, error: "Akun tidak ditemukan. Silakan daftar terlebih dahulu." };
    }

    if (data.status !== "approved") {
      return { ok: false, error: "Akun belum diverifikasi admin." };
    }

    if (data.password !== password) {
      return { ok: false, error: "Password salah." };
    }

    setSession({ role: "warga", id: data.nik, user: data });
    return { ok: true };
  } catch (error) {
    console.error('Login error:', error);
    return { ok: false, error: "Terjadi kesalahan saat login. Silakan coba lagi." };
  }
}

export async function loginAdmin(username: string, password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('username', username.trim())
      .single();

    if (error || !data) {
      return { ok: false, error: "Username atau password salah." };
    }

    if (data.password !== password) {
      return { ok: false, error: "Username atau password salah." };
    }

    setSession({ role: "admin", id: data.username, user: data });
    return { ok: true };
  } catch (error) {
    console.error('Admin login error:', error);
    return { ok: false, error: "Terjadi kesalahan saat login. Silakan coba lagi." };
  }
}

// Admin functions
export async function listPendingWarga(): Promise<WargaUser[]> {
  try {
    const { data, error } = await supabase
      .from('warga_users')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching pending warga:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching pending warga:', error);
    return [];
  }
}

export async function listAllWarga(): Promise<WargaUser[]> {
  try {
    const { data, error } = await supabase
      .from('warga_users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching all warga:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching all warga:', error);
    return [];
  }
}

export async function listApprovedWarga(): Promise<WargaUser[]> {
  try {
    const { data, error } = await supabase
      .from('warga_users')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching approved warga:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching approved warga:', error);
    return [];
  }
}

export async function getWargaByNik(nik: string): Promise<WargaUser | null> {
  try {
    const { data, error } = await supabase
      .from('warga_users')
      .select('*')
      .eq('nik', nik)
      .single();

    if (error || !data) {
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error fetching warga by NIK:', error);
    return null;
  }
}

export async function adminAcceptWarga(nik: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('warga_users')
      .update({ 
        status: 'approved',
        updated_at: new Date().toISOString()
      })
      .eq('nik', nik);

    if (error) {
      console.error('Error accepting warga:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error accepting warga:', error);
    return false;
  }
}

export async function adminDeleteWarga(nik: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('warga_users')
      .delete()
      .eq('nik', nik);

    if (error) {
      console.error('Error deleting warga:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting warga:', error);
    return false;
  }
}

export async function adminResetPassword(nik: string): Promise<string | null> {
  try {
    const defaultPassword = "123456";
    const { error } = await supabase
      .from('warga_users')
      .update({ 
        password: defaultPassword,
        updated_at: new Date().toISOString()
      })
      .eq('nik', nik);

    if (error) {
      console.error('Error resetting password:', error);
      return null;
    }

    return defaultPassword;
  } catch (error) {
    console.error('Error resetting password:', error);
    return null;
  }
}

export async function updateAdminCredentials(input: { username?: string; password?: string }): Promise<boolean> {
  try {
    const session = getSession();
    if (!session || session.role !== 'admin') {
      return false;
    }

    const updates: any = { updated_at: new Date().toISOString() };
    if (input.username) updates.username = input.username.trim();
    if (input.password) updates.password = input.password;

    const { error } = await supabase
      .from('admin_users')
      .update(updates)
      .eq('id', session.user.id);

    if (error) {
      console.error('Error updating admin credentials:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating admin credentials:', error);
    return false;
  }
}

// Initialize default admin user
export async function initStore(): Promise<void> {
  try {
    // Check if admin user exists
    const { data: existingAdmin } = await supabase
      .from('admin_users')
      .select('*')
      .eq('username', 'admin')
      .single();

    if (!existingAdmin) {
      // Create default admin user
      await supabase
        .from('admin_users')
        .insert({
          username: 'admin',
          password: 'barsel123'
        });
    }
  } catch (error) {
    console.error('Error initializing store:', error);
  }
}
