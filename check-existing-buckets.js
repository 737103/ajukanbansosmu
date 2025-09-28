// Script untuk cek bucket yang sudah ada
// Jalankan di browser console

import { supabase } from './client/lib/supabase.js';

async function checkExistingBuckets() {
  try {
    console.log('🔍 Checking existing Supabase Storage buckets...');
    
    // Get all buckets
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ Error fetching buckets:', bucketsError);
      return;
    }
    
    console.log('📦 Available buckets:', buckets);
    
    // Check if we can use existing buckets
    const existingBuckets = buckets.map(b => b.id);
    console.log('📋 Existing bucket IDs:', existingBuckets);
    
    // Check if required buckets exist
    const requiredBuckets = ['bansos-documents', 'sanggahan-documents', 'warga-profiles'];
    const missingBuckets = requiredBuckets.filter(bucket => !existingBuckets.includes(bucket));
    
    if (missingBuckets.length === 0) {
      console.log('✅ All required buckets exist!');
    } else {
      console.log('❌ Missing buckets:', missingBuckets);
      console.log('💡 You need to create these buckets manually in Supabase Dashboard');
    }
    
    // Check if we can use any existing bucket for testing
    if (existingBuckets.length > 0) {
      const testBucket = existingBuckets[0];
      console.log(`🧪 Testing upload to existing bucket: ${testBucket}`);
      
      // Create a simple test file
      const testFile = new File(['test'], 'test.txt', { type: 'text/plain' });
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(testBucket)
        .upload('test/test.txt', testFile);
      
      if (uploadError) {
        console.error('❌ Test upload failed:', uploadError);
        console.log('💡 This bucket might not be accessible or have wrong permissions');
      } else {
        console.log('✅ Test upload successful!', uploadData);
        
        // Get public URL
        const { data: urlData } = supabase.storage
          .from(testBucket)
          .getPublicUrl('test/test.txt');
        
        console.log('🔗 Public URL:', urlData.publicUrl);
        
        // Clean up test file
        await supabase.storage
          .from(testBucket)
          .remove(['test/test.txt']);
        console.log('🧹 Test file cleaned up');
        
        console.log('✅ This bucket can be used for storage!');
      }
    }
    
    // Suggest alternative bucket names if required ones don't exist
    if (missingBuckets.length > 0) {
      console.log('💡 Alternative: You can use existing buckets by updating the code:');
      console.log('   - Update bucket names in client/lib/storage.ts');
      console.log('   - Or create new buckets with different names');
    }
    
  } catch (error) {
    console.error('❌ Check failed:', error);
  }
}

// Export for use in browser console
window.checkExistingBuckets = checkExistingBuckets;

console.log('Bucket check function loaded. Run checkExistingBuckets() to check existing buckets.');
