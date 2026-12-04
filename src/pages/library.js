import { el, toast } from '../utils/dom.js'; import { t } from '../i18n/index.js';
import { listMedia, deleteMedia, toggleFavorite, updateMedia } from '../services/mediaService.js';
import { STATUSES, MEDIA_TYPES } from '../utils/validate.js'; import { posterImg } from '../components/poster.js';
export async function library(rerender, f = { status: '', mediaType: '', search: '', genre: '', year: '', sort: 'added' }) {
  const [rows, all] = await Promise.all([listMedia(f), listMedia()]);
  const genres = [...new Set(all.flatMap(m => m.genres || []))].sort(), years = [...new Set(all.map(m => m.releaseYear).filter(Boolean))].sort((a, b) => b - a);
  const refresh = () => rerender(f);
  const sel = (opts, val, on, label = t) => el('select', { onchange: e => { on(e.target.value); refresh(); } }, el('option', { value: '' }, t('all')), opts.map(o => el('option', { value: o, selected: String(o) === String(val) }, label(o))));
  const item = m => el('div', { class: 'card item p' }, posterImg(m.posterPath),
    el('div', {}, el('a', { class: 'tl', href: '#/media/' + m.id }, m.title), el('div', { class: 'muted' }, [t(m.mediaType), m.releaseYear, (m.genres || []).join(', ')].filter(Boolean).join(' · '))),
    el('select', { onchange: async e => { await updateMedia(m.id, { status: e.target.value }); refresh(); } }, STATUSES.map(s => el('option', { value: s, selected: s === m.status }, t(s)))),
    el('button', { class: 'icon', 'aria-label': t('favorites'), onclick: async () => { await toggleFavorite(m.id); refresh(); } }, m.favorite ? '★' : '☆'),
    el('button', { class: 'icon', 'aria-label': t('delete'), onclick: async () => { if (confirm(t('confirmDelete'))) { await deleteMedia(m.id); toast(t('deleted')); refresh(); } } }, '✕'));
  return el('section', {}, el('h1', {}, t('library')),
    el('input', { type: 'search', placeholder: t('search'), value: f.search, onchange: e => { f.search = e.target.value; refresh(); } }),
    el('div', { class: 'row' }, sel(STATUSES, f.status, v => (f.status = v)), sel(MEDIA_TYPES, f.mediaType, v => (f.mediaType = v))),
    el('div', { class: 'row' }, sel(genres, f.genre, v => (f.genre = v), g => g), sel(years, f.year, v => (f.year = v), y => y)),
    el('label', {}, t('sort'), el('select', { onchange: e => { f.sort = e.target.value; refresh(); } }, ['added', 'year', 'title', 'rating', 'priority'].map(s => el('option', { value: s, selected: s === f.sort }, t('sort_' + s))))),
    rows.length ? rows.map(item) : el('div', { class: 'card empty' }, el('p', {}, t('emptyHelp'))));
}
