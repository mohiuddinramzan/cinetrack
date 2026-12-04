import {el} from '../utils/dom.js'; import {t} from '../i18n/index.js'; import {recommendations,randomPick} from '../services/personalService.js';
export async function recommendationsPage(){
 const rows=await recommendations();
 const list=rows.length?rows.map(m=>el('div',{class:'card'},el('a',{class:'tl',href:'#/media/'+m.id},m.title),el('div',{class:'muted small'},t(m.mediaType)+' · '+t('recommendationReason')+' · '+m.score))):el('div',{class:'card empty'},t('recommendEmpty'));
 const pick=el('button',{class:'btn',onclick:async()=>{const m=await randomPick();out.replaceChildren(m?el('div',{class:'card'},el('h2',{},m.title),el('a',{href:'#/media/'+m.id},t('openDetails'))):el('p',{},t('randomEmpty')));}},t('randomPick'));
 const out=el('div');
 return el('section',{},el('h1',{},t('recommendations')),pick,out,el('h2',{},t('smartPicks')),list,el('p',{class:'muted small'},t('recommendExplain')));
}
