const BASE = 'https://api.themoviedb.org/3';
export const getKey = () => { try { return localStorage.getItem('tmdbKey') || ''; } catch { return ''; } };
export const setKey = k => localStorage.setItem('tmdbKey', k.trim());
const yearOf = d => (d && /^\d{4}/.test(d) ? Number(d.slice(0, 4)) : null);
// Pure mapper: TMDB JSON -> our media fields (easy to test).
export function mapSummary(r, kind) {
  return { tmdbId: r.id, tmdbKind: kind, title: r.title || r.name || '', originalTitle: r.original_title || r.original_name || '',
    overview: r.overview || '', releaseYear: yearOf(r.release_date || r.first_air_date), posterPath: r.poster_path || null,
    tmdbRating: r.vote_average ? Math.round(r.vote_average * 10) / 10 : null };
}
async function call(path, params = {}, signal) {
  const key = getKey(); if (!key) throw new Error('noKey');
  const url = new URL(BASE + path), headers = {};
  if (key.length > 40) headers.Authorization = 'Bearer ' + key; else url.searchParams.set('api_key', key);
  for (const [k, v] of Object.entries(params)) if (v !== '' && v != null) url.searchParams.set(k, v);
  let res;
  try { res = await fetch(url, { headers, signal }); } catch (e) { if (e.name === 'AbortError') throw e; throw new Error('network'); }
  if (res.status === 401) throw new Error('badKey');
  if (!res.ok) throw new Error('tmdbError');
  return res.json();
}
export async function searchTitles({ query, year, kind = 'movie', signal }) {
  const data = await call(kind === 'tv' ? '/search/tv' : '/search/movie',
    { query, include_adult: 'false', [kind === 'tv' ? 'first_air_date_year' : 'year']: year }, signal);
  return (data.results || []).map(r => mapSummary(r, kind));
}
export async function fetchDetails(kind, id) {
  const d = await call(`/${kind}/${id}`);
  return { ...mapSummary(d, kind), runtime: kind === 'tv' ? (d.episode_run_time?.[0] ?? null) : (d.runtime || null), genres: (d.genres || []).map(g => g.name) };
}
