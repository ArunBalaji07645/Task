const BASE_URL = import.meta.env.VITE_API_URL || '[localhost](http://localhost:5000/api)';

export async function uploadLogs(logs) {
  const res = await fetch(`${BASE_URL}/logs/bulk`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ logs }),
  });
  if (!res.ok) throw new Error('Upload failed');
  return res.json();
}

export async function fetchLogs(params) {
  const cleaned = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
  );
  const query = new URLSearchParams(cleaned).toString();
  const res = await fetch(`${BASE_URL}/logs?${query}`);
  if (!res.ok) throw new Error('Failed to fetch logs');
  return res.json();
}

export async function fetchFilterOptions() {
  const res = await fetch(`${BASE_URL}/logs/meta/filters`);
  if (!res.ok) throw new Error('Failed to fetch filter options');
  return res.json();
}
