import { supabase } from './supabase'

export type BansosStatus = "diajukan" | "diproses" | "diterima" | "ditolak";

export interface BansosApplication {
  id: string;
  nik: string;
  nama: string;
  kategori: string;
  deskripsi: string;
  ktp_data_url: string;
  kk_data_url: string;
  rumah_depan_data_url: string;
  rumah_dalam_data_url: string;
  selfie_data_url: string;
  location: { lat: number; lng: number };
  status: BansosStatus;
  reject_reason?: string;
  created_at: string;
  updated_at: string;
}

export interface SanggahanItem {
  id: string;
  pengaju_nik: string;
  target_nik: string;
  alasan: string;
  bukti_data_url: string;
  status: 'pending' | 'diterima' | 'ditolak' | 'diproses';
  admin_response?: string;
  admin_action_at?: string;
  created_at: string;
  updated_at: string;
}

// Bansos functions
export async function createBansos(input: {
  kategori: string;
  deskripsi: string;
  nama: string;
  nik: string;
  ktp_data_url: string;
  kk_data_url: string;
  rumah_depan_data_url: string;
  rumah_dalam_data_url: string;
  selfie_data_url: string;
  location: { lat: number; lng: number };
}): Promise<BansosApplication | null> {
  try {
    console.log('Creating bansos application with input:', input);
    
    const { data, error } = await supabase
      .from('bansos_applications')
      .insert({
        nik: input.nik,
        nama: input.nama,
        kategori: input.kategori,
        deskripsi: input.deskripsi.trim(),
        ktp_data_url: input.ktp_data_url,
        kk_data_url: input.kk_data_url,
        rumah_depan_data_url: input.rumah_depan_data_url,
        rumah_dalam_data_url: input.rumah_dalam_data_url,
        selfie_data_url: input.selfie_data_url,
        location: input.location,
        status: 'diajukan'
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating bansos application:', error);
      return null;
    }

    console.log('Successfully created bansos application:', data);
    return data;
  } catch (error) {
    console.error('Error creating bansos application:', error);
    return null;
  }
}

export async function listAllBansos(): Promise<BansosApplication[]> {
  try {
    console.log('Fetching bansos applications from Supabase...');
    const { data, error } = await supabase
      .from('bansos_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching bansos applications:', error);
      return [];
    }

    console.log('Raw Supabase data:', data);
    console.log('First item from Supabase:', data?.[0]);
    return data || [];
  } catch (error) {
    console.error('Error fetching bansos applications:', error);
    return [];
  }
}

export async function listBansosByNik(nik: string): Promise<BansosApplication[]> {
  try {
    console.log('Fetching bansos for NIK:', nik);
    
    const { data, error } = await supabase
      .from('bansos_applications')
      .select('*')
      .eq('nik', nik)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching bansos by NIK:', error);
      return [];
    }

    console.log('Fetched bansos data:', data);
    return data || [];
  } catch (error) {
    console.error('Error fetching bansos by NIK:', error);
    return [];
  }
}

export async function deleteBansos(id: string, nik: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('bansos_applications')
      .delete()
      .eq('id', id)
      .eq('nik', nik);

    if (error) {
      console.error('Error deleting bansos application:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting bansos application:', error);
    return false;
  }
}

export async function updateBansosStatus(
  id: string, 
  status: BansosStatus, 
  rejectReason?: string
): Promise<boolean> {
  try {
    const updates: any = { 
      status,
      updated_at: new Date().toISOString()
    };
    
    if (rejectReason) {
      updates.reject_reason = rejectReason;
    }

    const { error } = await supabase
      .from('bansos_applications')
      .update(updates)
      .eq('id', id);

    if (error) {
      console.error('Error updating bansos status:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating bansos status:', error);
    return false;
  }
}

export async function getBansosByNik(nik: string): Promise<BansosApplication[]> {
  try {
    const { data, error } = await supabase
      .from('bansos_applications')
      .select('*')
      .eq('nik', nik)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching bansos by NIK:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching bansos by NIK:', error);
    return [];
  }
}

// Sanggahan functions
export async function createSanggahan(input: {
  pengaju_nik: string;
  target_nik: string;
  alasan: string;
  bukti_data_url: string;
}): Promise<SanggahanItem | null> {
  try {
    const { data, error } = await supabase
      .from('sanggahan_items')
      .insert({
        pengaju_nik: input.pengaju_nik,
        target_nik: input.target_nik,
        alasan: input.alasan.trim(),
        bukti_data_url: input.bukti_data_url,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating sanggahan:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error creating sanggahan:', error);
    return null;
  }
}

export async function listSanggahanByPengaju(nik: string): Promise<SanggahanItem[]> {
  try {
    const { data, error } = await supabase
      .from('sanggahan_items')
      .select('*')
      .eq('pengaju_nik', nik)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching sanggahan by pengaju:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching sanggahan by pengaju:', error);
    return [];
  }
}

export async function deleteSanggahan(id: string, nik: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('sanggahan_items')
      .delete()
      .eq('id', id)
      .eq('pengaju_nik', nik);

    if (error) {
      console.error('Error deleting sanggahan:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting sanggahan:', error);
    return false;
  }
}

export async function listAllSanggahan(): Promise<SanggahanItem[]> {
  try {
    const { data, error } = await supabase
      .from('sanggahan_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching all sanggahan:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching all sanggahan:', error);
    return [];
  }
}

export async function adminDeleteSanggahan(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('sanggahan_items')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting sanggahan by admin:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting sanggahan by admin:', error);
    return false;
  }
}

export async function adminUpdateSanggahanStatus(
  id: string, 
  status: 'diterima' | 'ditolak' | 'diproses', 
  adminResponse?: string
): Promise<SanggahanItem | null> {
  try {
    const updates: any = { 
      status,
      updated_at: new Date().toISOString()
    };
    
    if (adminResponse) {
      updates.admin_response = adminResponse;
    }
    
    updates.admin_action_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('sanggahan_items')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating sanggahan status:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error updating sanggahan status:', error);
    return null;
  }
}
