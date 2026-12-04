import { el, toast } from '../utils/dom.js'; import { t } from '../i18n/index.js';
import { getKey, searchTitles, fetchDetails } from '../services/tmdb.js'; import { addMedia } from '../services/mediaService.js';
import { posterImg } from '../components/poster.js'; import { MEDIA_TYPES } from '../utils/validate.js';
export function search() {
  let timer, ctl;
  const q = el('input', { type: 'search', placeholder: t('search'), oninput: () => { clearTimeout(timer); timer = setTimeout(run, 450); } });
  const y = el('input', { type: 'number', inputmode: 'numeric', placeholder: t('year'), onchange: run });
  const kind = el('select', { onchange: () => { as.value = kind.value === 'tv' ? 'tvSeries' : 'movie'; run(); } }, el('option', { value: 'movie' }, t('movie')), el('option', { value: 'tv' }, t('series')));
  const as = el('select', {}, MEDIA_TYPES.map(m => el('option', { value: m }, t(m))));
  const out = el('div');
  const msg = (k, cls = '') => out.replaceChildren(el('div', { class: 'card empty ' + cls }, t(k)));
  async function run() {
    ctl?.abort(); const query = q.value.trim();
    if (query.length < 2) return out.replaceChildren();
    if (!getKey()) return msg('noKey');
    if (!navigator.onLine) return msg('network');
    ctl = new AbortController();
    out.replaceChildren(el('div', { class: 'card skeleton' }), el('div', { class: 'card skeleton' }), el('div', { class: 'card skeleton' }));
    try {
      const r = await searchTitles({ query, year: y.value, kind: kind.value, signal: ctl.signal });
      out.replaceChildren(...(r.length ? r.map(card) : [el('div', { class: 'card empty' }, t('noResults'))]));
    } catch (e) { if (e.name !== 'AbortError') msg(['noKey', 'badKey', 'network'].includes(e.message) ? e.message : 'tmdbError', 'err'); }
  }
  const card = r => {
    const btn = el('button', { class: 'btn small', onclick: async () => {
      btn.disabled = true;
      let data = r; try { data = await fetchDetails(r.tmdbKind, r.tmdbId); } catch {} // fall back to summary data
      const res = await addMedia({ ...data, mediaType: as.value });
      toast(res.ok ? t('saved') : t(res.errors.title || 'invalid')); if (!res.ok) btn.disabled = false;
    } }, t('addToLibrary'));
    return el('div', { class: 'card item p2' }, posterImg(r.posterPath),
      el('div', {}, el('b', {}, r.title), el('div', { class: 'muted' }, [r.releaseYear, r.tmdbRating && '★ ' + r.tmdbRating].filter(Boolean).join(' · '))), btn);
  };
  return el('section', {}, el('h1', {}, t('searchTmdb')), q,
    el('div', { class: 'row' }, y, kind), el('label', {}, t('saveAs'), as), out, el('p', { class: 'muted small' }, t('attribution')));
}
