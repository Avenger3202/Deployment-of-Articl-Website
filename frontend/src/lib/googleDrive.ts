// Google Drive API integration for image uploads
// This uses the Google Drive API v3 with public folder sharing

declare const gapi: any;

const GOOGLE_DRIVE_FOLDER_ID = import.meta.env.VITE_GOOGLE_DRIVE_FOLDER_ID || '';

export interface UploadResult {
  success: boolean;
  url?: string;
  fileId?: string;
  error?: string;
}

/**
 * Upload an image file to Google Drive
 * Returns a public URL that can be used in articles
 */
export const uploadImageToDrive = async (file: File): Promise<UploadResult> => {
  try {
    // Check if gapi is initialized
    if (typeof gapi === 'undefined' || !gapi.client) {
      return {
        success: false,
        error: 'Google API not initialized. Please sign in first.'
      };
    }

    // Convert file to base64
    const base64Data = await convertToBase64(file);
    const base64Content = base64Data.split(',')[1];

    // Create file metadata
    const metadata = {
      name: file.name,
      mimeType: file.type,
      parents: GOOGLE_DRIVE_FOLDER_ID ? [GOOGLE_DRIVE_FOLDER_ID] : [],
    };

    // Upload file
    const response = await gapi.client.request({
      path: '/upload/drive/v3/files',
      method: 'POST',
      params: { uploadType: 'multipart' },
      headers: {
        'Content-Type': 'multipart/related; boundary=foo_bar_baz'
      },
      body: [
        '--foo_bar_baz',
        'Content-Type: application/json; charset=UTF-8',
        '',
        JSON.stringify(metadata),
        '',
        '--foo_bar_baz',
        `Content-Type: ${file.type}`,
        'Content-Transfer-Encoding: base64',
        '',
        base64Content,
        '--foo_bar_baz--'
      ].join('\r\n')
    });

    const fileId = response.result.id;

    // Make file public
    await gapi.client.drive.permissions.create({
      fileId: fileId,
      resource: {
        role: 'reader',
        type: 'anyone',
      },
    });

    // Return public URL
    const publicUrl = getPublicDriveUrl(fileId);

    return {
      success: true,
      url: publicUrl,
      fileId: fileId,
    };
  } catch (error) {
    console.error('Error uploading to Google Drive:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Upload failed'
    };
  }
};

/**
 * Get a public URL for a Google Drive file
 */
export const getPublicDriveUrl = (fileId: string): string => {
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
};

/**
 * Upload to Imgur (free, no auth required)
 * This is a simpler alternative to Google Drive
 */
export const uploadToImgur = async (file: File): Promise<UploadResult> => {
  try {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch('https://api.imgur.com/3/image', {
      method: 'POST',
      headers: {
        Authorization: 'Client-ID 546c25a59c58ad7', // Anonymous uploads
      },
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      return {
        success: true,
        url: data.data.link,
        fileId: data.data.id,
      };
    } else {
      return {
        success: false,
        error: 'Imgur upload failed',
      };
    }
  } catch (error) {
    console.error('Error uploading to Imgur:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Upload failed',
    };
  }
};

/**
 * Simple base64 image upload (stores in Supabase storage or as data URL)
 * This is the simplest option but has size limitations
 */
export const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};
