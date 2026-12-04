import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach } from 'vitest';
import { db } from '../src/database/db.js';
import { addMedia, updateMedia, deleteMedia, getMedia, listMedia, toggleFavorite, counts } from '../src/services/mediaService.js';
beforeEach(async () => { await db.media.clear(); await db.reminders.clear(); });
describe('mediaService', () => {
  it('creates and reads', async () => { const r = await addMedia({ title: 'Dune', releaseYear: 2021 }); expect(r.ok).toBe(true); expect((await getMedia(r.id)).title).toBe('Dune'); });
  it('detects duplicates case-insensitively', async () => { await addMedia({ title: 'Dune', releaseYear: 2021 }); const r = await addMedia({ title: 'dune', releaseYear: 2021 }); expect(r.ok).toBe(false); expect(r.errors.title).toBe('duplicate'); });
  it('updates status and favorite', async () => { const { id } = await addMedia({ title: 'A' }); await updateMedia(id, { status: 'completed' }); await toggleFavorite(id); const m = await getMedia(id); expect(m.status).toBe('completed'); expect(m.favorite).toBe(1); });
  it('filters and counts', async () => { await addMedia({ title: 'A' }); await addMedia({ title: 'B', status: 'completed' }); expect(await listMedia({ status: 'completed' })).toHaveLength(1); expect((await counts()).total).toBe(2); });
  it('deletes with dependents', async () => { const { id } = await addMedia({ title: 'A' }); await db.reminders.add({ mediaId: id, at: 1 }); await deleteMedia(id); expect(await getMedia(id)).toBeUndefined(); expect(await db.reminders.count()).toBe(0); });
});
