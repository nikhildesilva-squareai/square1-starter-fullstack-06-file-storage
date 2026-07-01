// TODO: Implement S3 storage operations using AWS SDK v3

/**
 * Upload a file to S3.
 * @param {Buffer} fileBuffer - File content
 * @param {string} fileName - Original file name
 * @param {string} mimeType - MIME type of the file
 * @returns {Promise<string>} The S3 object key
 */
async function uploadFile(fileBuffer, fileName, mimeType) {
  // TODO: implement — use PutObjectCommand to upload to S3, return the object key
  throw new Error('TODO: implement');
}

/**
 * Generate a presigned URL for downloading a file.
 * @param {string} fileKey - The S3 object key
 * @returns {Promise<string>} Presigned download URL
 */
async function getPresignedUrl(fileKey) {
  // TODO: implement — use getSignedUrl with GetObjectCommand
  throw new Error('TODO: implement');
}

/**
 * Delete a file from S3.
 * @param {string} fileKey - The S3 object key
 * @returns {Promise<void>}
 */
async function deleteFile(fileKey) {
  // TODO: implement — use DeleteObjectCommand to remove from S3
  throw new Error('TODO: implement');
}

module.exports = { uploadFile, getPresignedUrl, deleteFile };
