# File Storage Service — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 6.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P06 — File Storage Service

A file storage service built with Node.js, Express, and AWS S3. Upload, download, and manage files with presigned URLs and metadata tracking.

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill in your AWS credentials before starting.

## Project Structure

```
src/
  index.js              — Express server entry point
  routes/
    files.js            — File upload, download, and delete routes
  services/
    storage.js          — S3 storage operations (upload, presigned URL, delete)
    metadata.js         — File metadata storage (in-memory)
tests/
  storage.test.js       — Unit tests for storage service
```
