// Re-export types and functions from supabase-data for backward compatibility
export type { BansosStatus, BansosApplication, SanggahanItem } from './supabase-data';
export {
  createBansos,
  listAllBansos,
  listBansosByNik,
  deleteBansos,
  updateBansosStatus,
  getBansosByNik,
  createSanggahan,
  listSanggahanByPengaju,
  deleteSanggahan,
  listAllSanggahan,
  adminDeleteSanggahan,
  adminUpdateSanggahanStatus
} from './supabase-data';

