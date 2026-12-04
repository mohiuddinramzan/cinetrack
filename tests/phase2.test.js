import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { describe, it, expect, beforeEach } from 'vitest';
import { db } from '../src/database/db.js';
import { mapSummary } from '../src/services/tmdb.js';
import { validateMedia } from '../src/utils/validate.js';
import { addMedia, getMedia, updateMedia, listMedia, refreshTmdb } from '../src/services/mediaService.js';
beforeEach(async () => { await db.media.clear(); });
describe('TMDB mapping', () => {
  it('maps movie and tv fields', () => {
    expect(mapSummary({ id: 5, title: 'Dune', release_date: '2021-10-22', vote_average: 7.84, poster_path: '/a.jpg' }, 'movie')).toMatchObject({ tmdbId: 5, title: 'Dune', releaseYear: 2021, tmdbRating: 7.8, posterPath: '/a.jpg' });
    expect(mapSummary({ id: 9, name: 'Show', first_air_date: '' }, 'tv')).toMatchObject({ title: 'Show', releaseYear: null, tmdbRating: null });
  });
});
describe('validation of TMDB fields', () => {
  it('rejects unsafe poster paths and bad ratings', () => {
    expect(validateMedia({ title: 'A', posterPath: 'http://evil/x.jpg' }).value.posterPath).toBeNull();
    expect(validateMedia({ title: 'A', tmdbRating: 11 }).errors.tmdbRating).toBe('invalid');
  });
});
describe('media with TMDB data', () => {
  it('detects duplicate by tmdbId even if title differs', async () => {
    await addMedia({ title: 'Dune', tmdbId: 5, tmdbKind: 'movie' });
    const r = await addMedia({ title: 'Dune: Part One', tmdbId: 5, tmdbKind: 'movie' });
    expect(r.ok).toBe(false);
  });
  it('refresh keeps user data', async () => {
    const { id } = await addMedia({ title: 'My Title', tmdbId: 5, tmdbKind: 'movie', status: 'completed', favorite: 1 });
    await refreshTmdb(id, async () => ({ originalTitle: 'O', overview: 'new', releaseYear: 2021, runtime: 155, genres: ['Sci-Fi'], posterPath: '/b.jpg', tmdbRating: 8 }));
    const m = await getMedia(id);
    expect(m).toMatchObject({ title: 'My Title', status: 'completed', favorite: 1, runtime: 155, tmdbRating: 8, posterPath: '/b.jpg' });
  });
  it('filters by genre and year, sorts by title', async () => {
    await addMedia({ title: 'B', genres: ['Drama'], releaseYear: 2020 }); await addMedia({ title: 'A', genres: ['Drama'], releaseYear: 2021 }); await addMedia({ title: 'C', genres: ['Comedy'], releaseYear: 2021 });
    expect((await listMedia({ genre: 'Drama' })).map(m => m.title)).toEqual(['B', 'A'].sort());
    expect(await listMedia({ year: 2021 })).toHaveLength(2);
    expect((await listMedia({ sort: 'title' })).map(m => m.title)).toEqual(['A', 'B', 'C']);
  });
});
describe('migration v1 -> v2', () => {
  it('keeps rows and adds tmdbId index', async () => {
    const a = new Dexie('mig'); a.version(1).stores({ media: '++id,title' }); await a.media.add({ title: 'X', status: 'completed' }); a.close();
    const b = new Dexie('mig'); b.version(1).stores({ media: '++id,title' }); b.version(2).stores({ media: '++id,title,tmdbId' }); await b.open();
    expect((await b.media.toArray())[0].status).toBe('completed'); expect(b.media.schema.idxByName.tmdbId).toBeDefined(); b.close();
  });
});
