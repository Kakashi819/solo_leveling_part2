const API_BASE = import.meta.env.VITE_API_BASE || '';

export async function fetchJSON(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function chapterPdfUrl(id) {
  return `${API_BASE}/api/chapters/${id}/pdf`;
}
