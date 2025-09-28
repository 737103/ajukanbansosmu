import { supabase } from './supabase'
import { BansosApplication, BansosStatus } from "./data";

export async function adminApproveBansos(id: string): Promise<BansosApplication | null> {
  try {
    const { data, error } = await supabase
      .from('bansos_applications')
      .update({ 
        status: 'diterima',
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error approving bansos:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error approving bansos:', error);
    return null;
  }
}

export async function adminRejectBansos(id: string, reason: string): Promise<BansosApplication | null> {
  try {
    const { data, error } = await supabase
      .from('bansos_applications')
      .update({ 
        status: 'ditolak',
        reject_reason: reason,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error rejecting bansos:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error rejecting bansos:', error);
    return null;
  }
}

export async function adminDeleteBansos(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('bansos_applications')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting bansos:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting bansos:', error);
    return false;
  }
}
