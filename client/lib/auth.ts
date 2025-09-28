// Re-export types and functions from supabase-auth for backward compatibility
export type { Role, WargaStatus, WargaUser, AdminUser, Session } from './supabase-auth';
export {
  setSession,
  getSession,
  logout,
  registerWarga,
  loginWarga,
  loginAdmin,
  listPendingWarga,
  listAllWarga,
  listApprovedWarga,
  getWargaByNik,
  adminAcceptWarga,
  adminDeleteWarga,
  adminResetPassword,
  updateAdminCredentials,
  initStore
} from './supabase-auth';

