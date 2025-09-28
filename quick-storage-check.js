// Quick check untuk Supabase Storage
// Jalankan di browser console

import { supabase } from './client/lib/supabase.js';

async function quickStorageCheck() {
  try {
    console.log('🔍 Quick Supabase Storage check...');
    
    // Check if buckets exist
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ Error fetching buckets:', bucketsError);
      console.log('💡 This might be because:');
      console.log('   1. Supabase connection issue');
      console.log('   2. Wrong API key');
      console.log('   3. Project not accessible');
      return;
    }
    
    console.log('📦 Available buckets:', buckets.map(b => ({ id: b.id, name: b.name, public: b.public })));
    
    // Check if required buckets exist
    const requiredBuckets = ['bansos-documents', 'sanggahan-documents', 'warga-profiles'];
    const existingBucketIds = buckets.map(b => b.id);
    
    console.log('📋 Required buckets:', requiredBuckets);
    console.log('📋 Existing buckets:', existingBucketIds);
    
    const missingBuckets = requiredBuckets.filter(bucket => !existingBucketIds.includes(bucket));
    
    if (missingBuckets.length === 0) {
      console.log('✅ All required buckets exist!');
    } else {
      console.log('❌ Missing buckets:', missingBuckets);
      console.log('💡 You need to create these buckets in Supabase Dashboard > Storage');
    }
    
    // Test upload to first available bucket
    if (buckets.length > 0) {
      const testBucket = buckets[0];
      console.log(`🧪 Testing upload to bucket: ${testBucket.id}`);
      
      // Create a simple test blob
      const testBlob = new Blob(['test'], { type: 'text/plain' });
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(testBucket.id)
        .upload('test/test.txt', testBlob);
      
      if (uploadError) {
        console.error('❌ Test upload failed:', uploadError);
        console.log('💡 This might be because:');
        console.log('   1. Bucket is not public');
        console.log('   2. Wrong permissions');
        console.log('   3. MIME type not allowed');
      } else {
        console.log('✅ Test upload successful!', uploadData);
        
        // Get public URL
        const { data: urlData } = supabase.storage
          .from(testBucket.id)
          .getPublicUrl('test/test.txt');
        
        console.log('🔗 Public URL:', urlData.publicUrl);
        
        // Clean up
        await supabase.storage
          .from(testBucket.id)
          .remove(['test/test.txt']);
        console.log('🧹 Test file cleaned up');
      }
    }
    
  } catch (error) {
    console.error('❌ Check failed:', error);
  }
}

// Export for use in browser console
window.quickStorageCheck = quickStorageCheck;

console.log('Quick storage check function loaded. Run quickStorageCheck() to check storage status.');
