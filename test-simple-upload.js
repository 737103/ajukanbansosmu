// Simple test script untuk upload ke Supabase Storage
// Jalankan di browser console

import { supabase } from './client/lib/supabase.js';

async function testSimpleUpload() {
  try {
    console.log('🧪 Testing simple Supabase Storage upload...');
    
    // Create a simple test image (1x1 pixel PNG)
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'red';
    ctx.fillRect(0, 0, 1, 1);
    
    // Convert to blob with correct MIME type
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    
    console.log('📁 Test blob created:', {
      type: blob.type,
      size: blob.size
    });
    
    // Test upload to bansos-documents
    const timestamp = Date.now();
    const fileName = `test_${timestamp}.png`;
    const filePath = `test/${fileName}`;
    
    console.log(`📤 Uploading to bansos-documents/${filePath}...`);
    
    const { data, error } = await supabase.storage
      .from('bansos-documents')
      .upload(filePath, blob, {
        cacheControl: '3600',
        upsert: false
      });
    
    if (error) {
      console.error('❌ Upload failed:', error);
      console.log('💡 This might be because:');
      console.log('   1. Bucket does not exist');
      console.log('   2. Bucket is not public');
      console.log('   3. Wrong permissions');
      console.log('   4. MIME type not allowed');
      return;
    }
    
    console.log('✅ Upload successful:', data);
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('bansos-documents')
      .getPublicUrl(filePath);
    
    console.log('🔗 Public URL:', urlData.publicUrl);
    
    // Test if file is accessible
    try {
      const response = await fetch(urlData.publicUrl);
      if (response.ok) {
        console.log('✅ File is accessible via public URL');
      } else {
        console.log('❌ File is not accessible:', response.status, response.statusText);
      }
    } catch (fetchError) {
      console.error('❌ Error fetching file:', fetchError);
    }
    
    // Clean up test file
    console.log('🧹 Cleaning up test file...');
    const { error: deleteError } = await supabase.storage
      .from('bansos-documents')
      .remove([filePath]);
    
    if (deleteError) {
      console.error('❌ Error deleting test file:', deleteError);
    } else {
      console.log('✅ Test file cleaned up');
    }
    
    console.log('🎉 Simple upload test completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Export for use in browser console
window.testSimpleUpload = testSimpleUpload;

console.log('Simple upload test function loaded. Run testSimpleUpload() to test storage upload.');
