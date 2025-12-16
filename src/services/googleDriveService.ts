// Google Drive integration for file picking and downloading

export interface GoogleDriveFile {
  id: string
  name: string
  mimeType: string
  downloadUrl?: string
}

// Download file content from Google Drive
export async function downloadGoogleDriveFile(
  accessToken: string,
  fileId: string
): Promise<Blob> {
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  if (!response.ok) {
    throw new Error('Failed to download file from Google Drive')
  }

  return await response.blob()
}

// Convert Google Drive file to File object
export async function googleDriveFileToFile(
  accessToken: string,
  driveFile: GoogleDriveFile
): Promise<File> {
  const blob = await downloadGoogleDriveFile(accessToken, driveFile.id)
  return new File([blob], driveFile.name, { type: driveFile.mimeType })
}


