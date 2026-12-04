import { el, toast } from '../utils/dom.js'; import { t } from '../i18n/index.js'; import { addMedia } from '../services/mediaService.js';
import { MEDIA_TYPES, STATUSES, PRIORITIES } from '../utils/validate.js';
export function add() {
  const err = {}; const field = (name, input) => el('label', {}, t(name), input, (err[name] = el('small', { class: 'err' })));
  const sel = (n, opts) => el('select', { name: n }, opts.map(o => el('option', { value: o }, t(o))));
  const form = el('div', { class: 'form' },
    field('title', el('input', { name: 'title', maxlength: 200 })), field('type', sel('mediaType', MEDIA_TYPES)),
    field('status', sel('status', STATUSES)), field('priority', sel('priority', PRIORITIES)),
    field('year', el('input', { name: 'releaseYear', type: 'number', inputmode: 'numeric' })),
    field('runtime', el('input', { name: 'runtime', type: 'number', inputmode: 'numeric' })),
    field('genres', el('input', { name: 'genres' })), field('overview', el('textarea', { name: 'overview', rows: 3 })));
  const val = n => form.querySelector(`[name=${n}]`).value;
  const save = async () => {
    const r = await addMedia({ title: val('title'), mediaType: val('mediaType'), status: val('status'), priority: val('priority'), releaseYear: val('releaseYear'), runtime: val('runtime'), genres: val('genres'), overview: val('overview') });
    Object.values(err).forEach(e => (e.textContent = ''));
    if (!r.ok) { for (const [k, v] of Object.entries(r.errors)) { const key = k === 'mediaType' ? 'type' : k === 'releaseYear' ? 'year' : k; if (err[key]) err[key].textContent = t(v); } return; }
    toast(t('saved')); location.hash = '#/library';
  };
  return el('section', {}, el('h1', {}, t('add')), el('a', { class: 'btn', href: '#/search' }, t('searchTmdb')), form, el('button', { class: 'btn', onclick: save }, t('save')));
}
