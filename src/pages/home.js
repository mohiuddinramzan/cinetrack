import {el} from '../utils/dom.js'; import {t,num} from '../i18n/index.js'; import {counts} from '../services/mediaService.js'; import {randomPick} from '../services/personalService.js';
export async function home(){
 const c=await counts(),card=(k,v)=>el('div',{class:'card stat'},el('b',{},num(v)),el('span',{},t(k)));
 const random=el('div',{class:'card'},el('h3',{},t('randomPick')),el('button',{class:'btn',onclick:async()=>{const m=await randomPick();out.replaceChildren(m?el('a',{class:'tl',href:'#/media/'+m.id},m.title):el('p',{},t('randomEmpty')));}},t('pickForMe')));
 const out=el('div');
 return el('section',{},el('h1',{},t('appName')),el('p',{class:'muted'},t('welcome')),
 c.total===0?el('div',{class:'card empty'},el('h2',{},t('emptyTitle')),el('p',{},t('emptyHelp')),el('a',{class:'btn',href:'#/add'},t('add')))
 :el('div',{class:'grid'},card('total',c.total),card('wantToWatch',c.wantToWatch),card('watching',c.watching),card('completed',c.completed),card('favorites',c.favorites)),
 random,el('div',{class:'card'},el('a',{href:'#/recommendations'},t('recommendations'))),
 el('div',{class:'card'},el('a',{href:'#/diary'},t('diary'))));
}
