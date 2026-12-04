import Dexie from 'dexie';
export const db = new Dexie('cinetrack');
db.version(1).stores({
  media: '++id, title, mediaType, status, favorite, addedAt, releaseYear',
  watchHistory: '++id, mediaId, watchedAt',
  reviews: '++id, mediaId',
  collections: '++id, name',
  collectionItems: '++id, collectionId, mediaId',
  seasons: '++id, mediaId, number',
  episodes: '++id, seasonId, mediaId, number',
  reminders: '++id, mediaId, at',
  settings: 'key',
  metadata: 'key'
});
db.version(2).stores({ media: '++id, title, mediaType, status, favorite, addedAt, releaseYear, tmdbId' });
db.version(3).stores({
  media: '++id, title, mediaType, status, favorite, addedAt, releaseYear, tmdbId',
  watchHistory: '++id, mediaId, watchedAt',
  reviews: '++id, mediaId, rating, updatedAt',
  collections: '++id, name, createdAt',
  collectionItems: '++id, collectionId, mediaId, addedAt, &[collectionId+mediaId]',
  seasons: '++id, mediaId, number, &[mediaId+number]',
  episodes: '++id, seasonId, mediaId, number, watched',
  reminders: '++id, mediaId, at, notified'
});
