import {el,toast} from '../utils/dom.js'; import {t} from '../i18n/index.js'; import {addReminder,reminderRows,deleteReminder} from '../services/personalService.js'; import {listMedia} from '../services/mediaService.js'; import {scheduleLocalReminder} from '../services/notifications.js';
export async function reminders(){
 const [rows,media]=await Promise.all([reminderRows(),listMedia()]);
 const pick=el('select',{},media.map(m=>el('option',{value:m.id},m.title)));
 const when=el('input',{type:'datetime-local',value:new Date(Date.now()+86400000).toISOString().slice(0,16)});
 const note=el('input',{placeholder:t('reminderNote')});
 const create=el('button',{class:'btn',onclick:async()=>{try{const at=new Date(when.value).getTime();const rid=await addReminder(Number(pick.value),at,note.value);const m=media.find(x=>x.id===Number(pick.value));await scheduleLocalReminder({id:rid,title:m?.title||'CineTrack',at,body:note.value});location.hash='#/reminders';}catch(e){toast(t(e.message));}}},t('createReminder'));
 return el('section',{},el('h1',{},t('reminders')),el('div',{class:'card'},el('label',{},t('title'),pick),el('label',{},t('date'),when),note,create),
 rows.map(r=>el('div',{class:'card'},el('b',{},r.media.title),el('div',{class:'muted'},new Date(r.at).toLocaleString()),r.note||'',el('button',{class:'btn small danger',onclick:async()=>{await deleteReminder(r.id);location.hash='#/reminders';}},t('delete')))));
}
