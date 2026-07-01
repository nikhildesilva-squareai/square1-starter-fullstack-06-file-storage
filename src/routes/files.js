// TODO: Implement file upload, download, and delete routes

const express = require('express');
const router = express.Router();
const { uploadFile, getPresignedUrl, deleteFile } = require('../services/storage');
const { saveMetadata, getMetadata } = require('../services/metadata');

// TODO: POST /upload — accept file via multer, store in S3, save metadata
router.post('/upload', async (req, res) => {
  // TODO: implement
  res.status(501).json({ error: 'Not implemented' });
});

// TODO: GET /:fileKey/download — generate presigned URL for download
router.get('/:fileKey/download', async (req, res) => {
  // TODO: implement
  res.status(501).json({ error: 'Not implemented' });
});

// TODO: DELETE /:fileKey — delete file from S3 and remove metadata
router.delete('/:fileKey', async (req, res) => {
  // TODO: implement
  res.status(501).json({ error: 'Not implemented' });
});

// TODO: GET /:fileKey — get file metadata
router.get('/:fileKey', async (req, res) => {
  // TODO: implement
  res.status(501).json({ error: 'Not implemented' });
});

module.exports = router;
