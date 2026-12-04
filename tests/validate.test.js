import { describe, it, expect } from 'vitest';
import { validateMedia } from '../src/utils/validate.js';
describe('validateMedia', () => {
  it('requires a title', () => expect(validateMedia({ title: '  ' }).errors.title).toBe('required'));
  it('rejects bad type and year', () => { const r = validateMedia({ title: 'A', mediaType: 'x', releaseYear: 1500 }); expect(r.errors.mediaType).toBe('invalid'); expect(r.errors.releaseYear).toBe('invalid'); });
  it('normalises genres and defaults', () => { const r = validateMedia({ title: ' Dune ', genres: 'Sci-Fi, Drama,' }); expect(r.ok).toBe(true); expect(r.value).toMatchObject({ title: 'Dune', genres: ['Sci-Fi', 'Drama'], status: 'wantToWatch', mediaType: 'movie' }); });
});
