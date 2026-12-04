export const MEDIA_TYPES = ['movie','anime','animeMovie','animeSeries','webSeries','tvSeries'];
export const STATUSES = ['wantToWatch','watching','completed','onHold','dropped'];
export const PRIORITIES = ['low','medium','high'];
// Validates and normalises user input. Never trusts raw form values.
export function validateMedia(input = {}) {
  const errors = {};
  const title = String(input.title ?? '').trim();
  if (!title) errors.title = 'required';
  else if (title.length > 200) errors.title = 'tooLong';
  const mediaType = input.mediaType ?? 'movie';
  if (!MEDIA_TYPES.includes(mediaType)) errors.mediaType = 'invalid';
  const status = input.status ?? 'wantToWatch';
  if (!STATUSES.includes(status)) errors.status = 'invalid';
  const priority = input.priority ?? 'medium';
  if (!PRIORITIES.includes(priority)) errors.priority = 'invalid';
  let releaseYear = null;
  if (input.releaseYear !== undefined && input.releaseYear !== null && input.releaseYear !== '') {
    releaseYear = Number(input.releaseYear);
    if (!Number.isInteger(releaseYear) || releaseYear < 1880 || releaseYear > 2100) errors.releaseYear = 'invalid';
  }
  let runtime = null;
  if (input.runtime !== undefined && input.runtime !== null && input.runtime !== '') {
    runtime = Number(input.runtime);
    if (!Number.isFinite(runtime) || runtime < 0 || runtime > 10000) errors.runtime = 'invalid';
  }
  const genres = (Array.isArray(input.genres) ? input.genres : String(input.genres ?? '').split(','))
    .map(g => String(g).trim()).filter(Boolean).slice(0, 10);
  let tmdbId = null;
  if (input.tmdbId != null && input.tmdbId !== '') { tmdbId = Number(input.tmdbId); if (!Number.isInteger(tmdbId) || tmdbId <= 0) errors.tmdbId = 'invalid'; }
  let tmdbRating = null;
  if (input.tmdbRating != null && input.tmdbRating !== '') { tmdbRating = Number(input.tmdbRating); if (!(tmdbRating >= 0 && tmdbRating <= 10)) errors.tmdbRating = 'invalid'; }
  // Only a plain TMDB path like /abc.jpg is accepted, so it can never become an arbitrary URL.
  const posterPath = typeof input.posterPath === 'string' && /^\/[A-Za-z0-9._-]+$/.test(input.posterPath) ? input.posterPath : null;
  const tmdbKind = ['movie', 'tv'].includes(input.tmdbKind) ? input.tmdbKind : null;
  const originalTitle = String(input.originalTitle ?? '').slice(0, 200);
  const ok = Object.keys(errors).length === 0;
  return { ok, errors, value: ok ? {
    title, mediaType, status, priority, releaseYear, runtime, genres,
    overview: String(input.overview ?? '').slice(0, 2000),
    favorite: input.favorite ? 1 : 0,
    tmdbId, tmdbRating, posterPath, tmdbKind, originalTitle
  } : null };
}
