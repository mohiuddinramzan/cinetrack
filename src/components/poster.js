import { el } from '../utils/dom.js'; import { posterSrc } from '../services/posterCache.js';
export function posterImg(path, big = false) {
  const box = el('div', { class: 'poster' + (big ? ' big' : '') });
  posterSrc(path).then(src => { if (src) box.append(el('img', { src, alt: '' })); });
  return box;
}
