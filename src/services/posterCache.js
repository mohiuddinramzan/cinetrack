const NAME = 'cinetrack-posters-v1', MAX = 150, BASE = 'https://image.tmdb.org/t/p/w185';
const url = p => BASE + p;
async function store(c, key, res) {
  try {
    await c.put(key, res);
    const keys = await c.keys();
    for (const k of keys.slice(0, Math.max(0, keys.length - MAX))) await c.delete(k); // oldest first
  } catch (e) {
    if (e.name === 'QuotaExceededError') { const ks = await c.keys(); for (const k of ks.slice(0, Math.ceil(ks.length / 2))) await c.delete(k); }
  }
}
// Returns a usable image src, or null (offline and not cached). Never throws.
export async function posterSrc(path) {
  if (!path) return null;
  try {
    if (!('caches' in self)) return navigator.onLine ? url(path) : null;
    const c = await caches.open(NAME), hit = await c.match(url(path));
    if (hit) return URL.createObjectURL(await hit.blob());
    if (!navigator.onLine) return null;
    const res = await fetch(url(path));
    if (!res.ok) return null;
    await store(c, url(path), res.clone());
    return URL.createObjectURL(await res.blob());
  } catch { return navigator.onLine ? url(path) : null; }
}
// Deletes only cached images; library records are untouched.
export const clearPosterCache = () => ('caches' in self ? caches.delete(NAME) : Promise.resolve(false));
