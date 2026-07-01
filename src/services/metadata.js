// TODO: Implement file metadata storage
// In production, this would use a database. For now, use an in-memory store.

const metadata = new Map();

/**
 * Save file metadata.
 * @param {string} fileKey - The S3 object key
 * @param {Object} data - Metadata object (fileName, mimeType, size, uploadedAt)
 * @returns {Promise<Object>} The saved metadata
 */
async function saveMetadata(fileKey, data) {
  // TODO: implement — store metadata keyed by fileKey
  throw new Error('TODO: implement');
}

/**
 * Get file metadata by key.
 * @param {string} fileKey - The S3 object key
 * @returns {Promise<Object|null>} The metadata or null if not found
 */
async function getMetadata(fileKey) {
  // TODO: implement — retrieve metadata by fileKey
  throw new Error('TODO: implement');
}

module.exports = { saveMetadata, getMetadata };
