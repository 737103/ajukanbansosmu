import { supabase } from './supabase';

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

export interface StorageConfig {
  bucket: 'bansos-documents' | 'sanggahan-documents' | 'warga-profiles';
  folder?: string;
}

/**
 * Upload file ke Supabase Storage
 */
export async function uploadFile(
  file: File,
  config: StorageConfig
): Promise<UploadResult> {
  try {
    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      return {
        success: false,
        error: `Invalid file type: ${file.type}. Only images are allowed.`
      };
    }
    
    // Generate unique filename
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 15);
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const fileName = `${timestamp}_${randomId}.${fileExtension}`;
    
    // Create file path
    const filePath = config.folder ? `${config.folder}/${fileName}` : fileName;
    
    console.log(`Uploading file to ${config.bucket}/${filePath}`);
    console.log(`File type: ${file.type}, File size: ${file.size} bytes`);
    
    // Ensure correct MIME type based on file extension
    let correctMimeType = file.type;
    if (file.name.toLowerCase().endsWith('.jpg') || file.name.toLowerCase().endsWith('.jpeg')) {
      correctMimeType = 'image/jpeg';
    } else if (file.name.toLowerCase().endsWith('.png')) {
      correctMimeType = 'image/png';
    } else if (file.name.toLowerCase().endsWith('.webp')) {
      correctMimeType = 'image/webp';
    }
    
    // Convert file to blob with correct MIME type
    const fileArrayBuffer = await file.arrayBuffer();
    const blob = new Blob([fileArrayBuffer], { type: correctMimeType });
    
    console.log(`Corrected MIME type: ${file.type} -> ${correctMimeType}`);
    console.log(`Blob type: ${blob.type}, Blob size: ${blob.size} bytes`);
    
    // Upload blob
    const { data, error } = await supabase.storage
      .from(config.bucket)
      .upload(filePath, blob, {
        cacheControl: '3600',
        upsert: false,
        contentType: correctMimeType
      });

    if (error) {
      console.error('Upload error:', error);
      return {
        success: false,
        error: error.message
      };
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(config.bucket)
      .getPublicUrl(filePath);

    console.log('Upload successful:', urlData.publicUrl);
    
    return {
      success: true,
      url: urlData.publicUrl
    };
  } catch (error) {
    console.error('Upload error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Upload multiple files untuk bansos application
 */
export async function uploadBansosDocuments(files: {
  ktp: File;
  kk: File;
  rumahDepan: File;
  rumahDalam: File;
  selfie: File;
}): Promise<{
  success: boolean;
  urls?: {
    ktp_data_url: string;
    kk_data_url: string;
    rumah_depan_data_url: string;
    rumah_dalam_data_url: string;
    selfie_data_url: string;
  };
  error?: string;
}> {
  try {
    const uploadPromises = [
      uploadFile(files.ktp, { bucket: 'bansos-documents', folder: 'ktp' }),
      uploadFile(files.kk, { bucket: 'bansos-documents', folder: 'kk' }),
      uploadFile(files.rumahDepan, { bucket: 'bansos-documents', folder: 'rumah-depan' }),
      uploadFile(files.rumahDalam, { bucket: 'bansos-documents', folder: 'rumah-dalam' }),
      uploadFile(files.selfie, { bucket: 'bansos-documents', folder: 'selfie' })
    ];

    const results = await Promise.all(uploadPromises);
    
    // Check if all uploads were successful
    const failedUploads = results.filter(result => !result.success);
    if (failedUploads.length > 0) {
      return {
        success: false,
        error: `Failed to upload ${failedUploads.length} files`
      };
    }

    return {
      success: true,
      urls: {
        ktp_data_url: results[0].url!,
        kk_data_url: results[1].url!,
        rumah_depan_data_url: results[2].url!,
        rumah_dalam_data_url: results[3].url!,
        selfie_data_url: results[4].url!
      }
    };
  } catch (error) {
    console.error('Bulk upload error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Upload file untuk sanggahan
 */
export async function uploadSanggahanDocument(file: File): Promise<UploadResult> {
  return uploadFile(file, { 
    bucket: 'sanggahan-documents', 
    folder: 'bukti' 
  });
}

/**
 * Upload profil warga
 */
export async function uploadWargaProfile(file: File): Promise<UploadResult> {
  return uploadFile(file, { 
    bucket: 'warga-profiles', 
    folder: 'profiles' 
  });
}

/**
 * Delete file dari storage
 */
export async function deleteFile(
  bucket: string,
  filePath: string
): Promise<boolean> {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      console.error('Delete error:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Delete error:', error);
    return false;
  }
}

/**
 * Get file URL from storage path
 */
export function getFileUrl(bucket: string, filePath: string): string {
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);
  
  return data.publicUrl;
}

/**
 * Extract file path from full URL
 */
export function extractFilePathFromUrl(url: string): { bucket: string; path: string } | null {
  try {
    // URL format: https://project.supabase.co/storage/v1/object/public/bucket/path
    const urlParts = url.split('/storage/v1/object/public/');
    if (urlParts.length !== 2) return null;
    
    const bucketAndPath = urlParts[1];
    const pathParts = bucketAndPath.split('/');
    const bucket = pathParts[0];
    const path = pathParts.slice(1).join('/');
    
    return { bucket, path };
  } catch (error) {
    console.error('Error extracting file path:', error);
    return null;
  }
}
