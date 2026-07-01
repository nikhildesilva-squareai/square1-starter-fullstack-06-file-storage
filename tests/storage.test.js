const { uploadFile, getPresignedUrl, deleteFile } = require('../src/services/storage');

describe('uploadFile', () => {
  it('should return a file key string after upload', async () => {
    const buffer = Buffer.from('test file content');
    const key = await uploadFile(buffer, 'test.txt', 'text/plain');
    expect(typeof key).toBe('string');
    expect(key.length).toBeGreaterThan(0);
  });
});

describe('getPresignedUrl', () => {
  it('should return a URL string for the given file key', async () => {
    const url = await getPresignedUrl('test-key-123');
    expect(typeof url).toBe('string');
    expect(url).toMatch(/^https?:\/\//);
  });
});

describe('deleteFile', () => {
  it('should resolve without error when deleting a file', async () => {
    await expect(deleteFile('test-key-123')).resolves.toBeUndefined();
  });
});
