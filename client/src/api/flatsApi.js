import { FALLBACK_FLATS } from '../data/flatsCatalog.js';

const BASE = import.meta.env.VITE_API_URL || '';

export async function fetchFlats() {
  try {
    const res = await fetch(`${BASE}/api/flats`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length ? data : FALLBACK_FLATS;
  } catch {
    // ponytail: graceful fallback to verified local catalog if API is offline
    return FALLBACK_FLATS;
  }
}
