import { useState } from 'react';
import { uploadLogs } from '../api';

export default function UploadForm({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setStatus(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const logs = Array.isArray(parsed) ? parsed : parsed.logs;
      if (!Array.isArray(logs)) {
        throw new Error('File must contain an array of logs or { "logs": [...] }');
      }
      const result = await uploadLogs(logs);
      setStatus({
        type: 'success',
        message: `Inserted ${result.inserted} / ${result.received} logs (${result.rejected} rejected)`,
      });
      onUploadSuccess?.();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-form">
      <input type="file" accept=".json" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload} disabled={!file || loading}>
        {loading ? 'Uploading...' : 'Upload Logs'}
      </button>
      {status && (
        <p className={status.type === 'error' ? 'error-text' : 'success-text'}>{status.message}</p>
      )}
    </div>
  );
}
