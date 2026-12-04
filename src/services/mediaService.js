import { db } from '../database/db.js';
import { validateMedia } from '../utils/validate.js';
const key = m => `${m.title.toLowerCase()}|${m.mediaType}|${m.releaseYear ?? ''}`;
// Single entry point to the media store. UI code must not touch IndexedDB directly.
export async function addMedia(input) {
  const v = validateMedia(input);
  if (!v.ok) return { ok: false, errors: v.errors };
  const byTmdb = v.value.tmdbId ? await db.media.where('tmdbId').equals(v.value.tmdbId).first() : null;
  const dup = byTmdb || (await db.media.where('title').equalsIgnoreCase(v.value.title).toArray())
    .find(m => key(m) === key(v.value));
  if (dup) return { ok: false, errors: { title: 'duplicate' }, duplicateId: dup.id };
  const id = await db.media.add({ ...v.value, addedAt: Date.now(), updatedAt: Date.now() });
  return { ok: true, id };
}
export async function updateMedia(id, input) {
  const old = await db.media.get(id);
  if (!old) return { ok: false, errors: { id: 'notFound' } };
  const v = validateMedia({ ...old, ...input });
  if (!v.ok) return { ok: false, errors: v.errors };
  await db.media.update(id, { ...v.value, updatedAt: Date.now() });
  return { ok: true };
}
// Deletes the item and its dependent records in one transaction.
export async function deleteMedia(id) {
  await db.transaction('rw', db.media, db.watchHistory, db.reviews, db.collectionItems, db.seasons, db.episodes, db.reminders, async () => {
    await db.media.delete(id);
    for (const t of ['watchHistory','reviews','collectionItems','seasons','episodes','reminders'])
      await db[t].where('mediaId').equals(id).delete();
  });
}
export const getMedia = id => db.media.get(id);
const PR = { high: 0, medium: 1, low: 2 };
const SORTS = {
  added: (a, b) => b.addedAt - a.addedAt, year: (a, b) => (b.releaseYear ?? 0) - (a.releaseYear ?? 0),
  title: (a, b) => a.title.localeCompare(b.title), rating: (a, b) => (b.tmdbRating ?? 0) - (a.tmdbRating ?? 0),
  priority: (a, b) => PR[a.priority] - PR[b.priority]
};
export async function listMedia({ status, mediaType, search, favoritesOnly, genre, year, sort = 'added' } = {}) {
  let rows = await db.media.toArray();
  if (status) rows = rows.filter(m => m.status === status);
  if (mediaType) rows = rows.filter(m => m.mediaType === mediaType);
  if (favoritesOnly) rows = rows.filter(m => m.favorite);
  if (genre) rows = rows.filter(m => (m.genres || []).includes(genre));
  if (year) rows = rows.filter(m => m.releaseYear === Number(year));
  if (search) { const s = search.toLowerCase(); rows = rows.filter(m => m.title.toLowerCase().includes(s)); }
  return rows.sort(SORTS[sort] || SORTS.added);
}
export const toggleFavorite = async id => { const m = await db.media.get(id); if (m) await db.media.update(id, { favorite: m.favorite ? 0 : 1 }); };
export async function counts() {
  const all = await db.media.toArray();
  const c = s => all.filter(m => m.status === s).length;
  return { total: all.length, wantToWatch: c('wantToWatch'), watching: c('watching'), completed: c('completed'), favorites: all.filter(m => m.favorite).length };
}
// Refreshes ONLY TMDB metadata. Status, priority, favorite, title, tags and all user data stay untouched.
export async function refreshTmdb(id, fetchDetails) {
  const m = await db.media.get(id);
  if (!m || !m.tmdbId || !m.tmdbKind) return { ok: false, errors: { tmdbId: 'invalid' } };
  const d = await fetchDetails(m.tmdbKind, m.tmdbId);
  return updateMedia(id, { originalTitle: d.originalTitle, overview: d.overview, releaseYear: d.releaseYear, runtime: d.runtime, genres: d.genres, posterPath: d.posterPath, tmdbRating: d.tmdbRating });
}
