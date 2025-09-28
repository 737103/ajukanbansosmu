// Script untuk migrasi data URL ke Supabase Storage
// Jalankan script ini di browser console setelah setup storage bucket

import { supabase } from './client/lib/supabase.js';

async function migrateBansosToStorage() {
  try {
    console.log('Starting migration of bansos data to storage...');
    
    // Get all bansos applications
    const { data: bansos, error: bansosError } = await supabase
      .from('bansos_applications')
      .select('*');
    
    if (bansosError) {
      console.error('Error fetching bansos:', bansosError);
      return;
    }
    
    console.log(`Found ${bansos.length} bansos applications to migrate`);
    
    for (const bansos of bansos) {
      console.log(`Migrating bansos ${bansos.id} for ${bansos.nama}`);
      
      // Check if data URLs exist and are not already storage URLs
      const fields = ['ktp_data_url', 'kk_data_url', 'rumah_depan_data_url', 'rumah_dalam_data_url', 'selfie_data_url'];
      const updates = {};
      
      for (const field of fields) {
        const url = bansos[field];
        if (url && url.startsWith('data:image/')) {
          console.log(`Converting ${field} from data URL to storage...`);
          
          // Convert data URL to blob
          const response = await fetch(url);
          const blob = await response.blob();
          
          // Create file from blob
          const file = new File([blob], `${field}_${bansos.id}.jpg`, { type: blob.type });
          
          // Upload to storage
          const timestamp = Date.now();
          const randomId = Math.random().toString(36).substring(2, 15);
          const fileName = `${timestamp}_${randomId}.jpg`;
          const filePath = `${field.replace('_data_url', '')}/${fileName}`;
          
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('bansos-documents')
            .upload(filePath, file);
          
          if (uploadError) {
            console.error(`Error uploading ${field}:`, uploadError);
            continue;
          }
          
          // Get public URL
          const { data: urlData } = supabase.storage
            .from('bansos-documents')
            .getPublicUrl(filePath);
          
          updates[field] = urlData.publicUrl;
          console.log(`✅ ${field} migrated to: ${urlData.publicUrl}`);
        }
      }
      
      // Update database if any fields were migrated
      if (Object.keys(updates).length > 0) {
        const { error: updateError } = await supabase
          .from('bansos_applications')
          .update(updates)
          .eq('id', bansos.id);
        
        if (updateError) {
          console.error(`Error updating bansos ${bansos.id}:`, updateError);
        } else {
          console.log(`✅ Updated bansos ${bansos.id} with storage URLs`);
        }
      }
    }
    
    console.log('✅ Bansos migration completed!');
  } catch (error) {
    console.error('Migration error:', error);
  }
}

async function migrateSanggahanToStorage() {
  try {
    console.log('Starting migration of sanggahan data to storage...');
    
    // Get all sanggahan items
    const { data: sanggahan, error: sanggahanError } = await supabase
      .from('sanggahan_items')
      .select('*');
    
    if (sanggahanError) {
      console.error('Error fetching sanggahan:', sanggahanError);
      return;
    }
    
    console.log(`Found ${sanggahan.length} sanggahan items to migrate`);
    
    for (const item of sanggahan) {
      const url = item.bukti_data_url;
      if (url && url.startsWith('data:image/')) {
        console.log(`Migrating sanggahan ${item.id} bukti...`);
        
        // Convert data URL to blob
        const response = await fetch(url);
        const blob = await response.blob();
        
        // Create file from blob
        const file = new File([blob], `bukti_${item.id}.jpg`, { type: blob.type });
        
        // Upload to storage
        const timestamp = Date.now();
        const randomId = Math.random().toString(36).substring(2, 15);
        const fileName = `${timestamp}_${randomId}.jpg`;
        const filePath = `bukti/${fileName}`;
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('sanggahan-documents')
          .upload(filePath, file);
        
        if (uploadError) {
          console.error(`Error uploading sanggahan bukti:`, uploadError);
          continue;
        }
        
        // Get public URL
        const { data: urlData } = supabase.storage
          .from('sanggahan-documents')
          .getPublicUrl(filePath);
        
        // Update database
        const { error: updateError } = await supabase
          .from('sanggahan_items')
          .update({ bukti_data_url: urlData.publicUrl })
          .eq('id', item.id);
        
        if (updateError) {
          console.error(`Error updating sanggahan ${item.id}:`, updateError);
        } else {
          console.log(`✅ Sanggahan ${item.id} migrated to: ${urlData.publicUrl}`);
        }
      }
    }
    
    console.log('✅ Sanggahan migration completed!');
  } catch (error) {
    console.error('Migration error:', error);
  }
}

// Run migrations
async function runMigrations() {
  console.log('🚀 Starting data migration to Supabase Storage...');
  console.log('Make sure you have run the storage bucket setup SQL first!');
  
  await migrateBansosToStorage();
  await migrateSanggahanToStorage();
  
  console.log('🎉 All migrations completed!');
}

// Export for use in browser console
window.runMigrations = runMigrations;
window.migrateBansosToStorage = migrateBansosToStorage;
window.migrateSanggahanToStorage = migrateSanggahanToStorage;

console.log('Migration functions loaded. Run runMigrations() to start migration.');
