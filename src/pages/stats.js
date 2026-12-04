import {el} from '../utils/dom.js'; import {t,num} from '../i18n/index.js'; import {statsData} from '../services/personalService.js';
export async function stats(){
 const s=await statsData(), card=(label,value)=>el('div',{class:'card stat'},el('b',{},num(value??0)),el('span',{},label));
 const types=Object.entries(s.byType).map(([k,v])=>el('p',{},t(k)+': '+num(v)));
 const genres=s.topGenres.map(([k,v])=>el('p',{},k+' · '+num(v)));
 return el('section',{},el('h1',{},t('stats')),el('div',{class:'grid'},card(t('total'),s.total),card(t('completed'),s.watched),card(t('watchSessions'),s.watchSessions),card(t('totalMinutes'),s.totalMinutes),card(t('averageRating'),s.averageRating??'—')),
 el('div',{class:'card'},el('h3',{},t('byType')),...types),el('div',{class:'card'},el('h3',{},t('topGenres')),...(genres.length?genres:[el('p',{},t('noStats'))])));
}
