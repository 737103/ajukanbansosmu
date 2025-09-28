// Script untuk cek status storage bucket
// Jalankan di browser console

import { supabase } from './client/lib/supabase.js';

async function checkStorageStatus() {
  try {
    console.log('🔍 Checking Supabase Storage status...');
    
    // Check if buckets exist
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ Error fetching buckets:', bucketsError);
      return;
    }
    
    console.log('📦 Available buckets:', buckets);
    
    // Check specific buckets
    const requiredBuckets = ['bansos-documents', 'sanggahan-documents', 'warga-profiles'];
    
    for (const bucketName of requiredBuckets) {
      const bucket = buckets.find(b => b.id === bucketName);
      if (bucket) {
        console.log(`✅ Bucket '${bucketName}' exists:`, bucket);
        
        // Check bucket contents
        const { data: files, error: filesError } = await supabase.storage
          .from(bucketName)
          .list('', { limit: 5 });
        
        if (filesError) {
          console.error(`❌ Error listing files in ${bucketName}:`, filesError);
        } else {
          console.log(`📁 Files in ${bucketName}:`, files);
        }
      } else {
        console.log(`❌ Bucket '${bucketName}' not found`);
      }
    }
    
    // Test upload a small file
    console.log('🧪 Testing file upload...');
    const testFile = new File(['test'], 'test.txt', { type: 'text/plain' });
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('bansos-documents')
      .upload('test/test.txt', testFile);
    
    if (uploadError) {
      console.error('❌ Test upload failed:', uploadError);
    } else {
      console.log('✅ Test upload successful:', uploadData);
      
      // Clean up test file
      await supabase.storage
        .from('bansos-documents')
        .remove(['test/test.txt']);
      console.log('🧹 Test file cleaned up');
    }
    
  } catch (error) {
    console.error('❌ Check failed:', error);
  }
}

// Export for use in browser console
window.checkStorageStatus = checkStorageStatus;

console.log('Storage check function loaded. Run checkStorageStatus() to check storage status.');
