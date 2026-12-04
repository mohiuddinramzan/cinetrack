import {el} from '../utils/dom.js'; import {t} from '../i18n/index.js'; import {diaryRows,logWatch} from '../services/personalService.js'; import {listMedia} from '../services/mediaService.js';
export async function diary(){
 const [rows,media]=await Promise.all([diaryRows(),listMedia()]);
 const pick=el('select',{},media.map(m=>el('option',{value:m.id},m.title)));
 const note=el('input',{placeholder:t('diaryNote')});
 const date=el('input',{type:'date',value:new Date().toISOString().slice(0,10)});
 const add=el('button',{class:'btn',onclick:async()=>{if(!pick.value)return;await logWatch(Number(pick.value),new Date(date.value+'T12:00:00').getTime(),note.value);location.hash='#/diary';}},t('logWatch'));
 return el('section',{},el('h1',{},t('diary')),el('div',{class:'card'},el('label',{},t('title'),pick),el('label',{},t('date'),date),el('label',{},t('diaryNote'),note),add),
 rows.length?rows.map(r=>el('div',{class:'card'},el('b',{},r.media.title),el('div',{class:'muted small'},new Date(r.watchedAt).toLocaleString()),r.note||'')):el('div',{class:'card empty'},t('diaryEmpty')));
}
