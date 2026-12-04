import {el,toast} from '../utils/dom.js'; import {t} from '../i18n/index.js'; import {addCollection,collectionRows,addToCollection} from '../services/personalService.js'; import {listMedia} from '../services/mediaService.js';
export async function collections(){
 const [rows,media]=await Promise.all([collectionRows(),listMedia()]);
 const name=el('input',{placeholder:t('collectionName'),maxlength:80}), desc=el('input',{placeholder:t('collectionDescription')});
 const create=el('button',{class:'btn',onclick:async()=>{try{await addCollection(name.value,desc.value);location.hash='#/collections';}catch(e){toast(t(e.message));}}},t('createCollection'));
 const cards=rows.map(c=>{const sel=el('select',{},media.map(m=>el('option',{value:m.id},m.title)));return el('div',{class:'card'},el('h3',{},c.name),el('p',{class:'muted'},c.description),el('div',{class:'row'},sel,el('button',{class:'btn small',onclick:async()=>{if(sel.value)await addToCollection(c.id,sel.value);location.hash='#/collections';}},t('addToCollection'))),...c.items.map(m=>el('p',{},el('a',{href:'#/media/'+m.id},m.title))));});
 return el('section',{},el('h1',{},t('collections')),el('div',{class:'card'},name,desc,create),...cards);
}
