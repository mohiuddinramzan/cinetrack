import {el,toast} from '../utils/dom.js'; import {t} from '../i18n/index.js'; import {exportBackup,importBackup,exportCSV,validateBackup} from '../services/backup.js';
function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=el('a',{href:url,download:name});a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function backupPage(){
 const file=el('input',{type:'file',accept:'application/json'}),mode=el('select',{},el('option',{value:'merge'},t('mergeBackup')),el('option',{value:'replace'},t('replaceBackup')));
 const status=el('p',{class:'muted small'});
 const json=el('button',{class:'btn',onclick:async()=>{const b=await exportBackup();download('cinetrack-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(b,null,2),'application/json');toast(t('backupDownloaded'));}},t('exportJSON'));
 const csv=el('button',{class:'btn',onclick:async()=>download('cinetrack-library.csv',await exportCSV(),'text/csv;charset=utf-8')},t('exportCSV'));
 const restore=el('button',{class:'btn',onclick:async()=>{try{const f=file.files?.[0];if(!f)throw new Error('selectBackup');const b=JSON.parse(await f.text()),v=validateBackup(b);if(!v.ok)throw new Error(v.error);if(mode.value==='replace'&&!confirm(t('replaceConfirm')))return;await importBackup(b,{mode:mode.value});status.textContent=t('restoreDone');}catch(e){status.textContent=t(e.message==='invalidBackup'? 'invalidBackup':'restoreFailed');}}},t('restoreBackup'));
 return el('section',{},el('h1',{},t('backup')),el('div',{class:'card'},el('p',{},t('backupWarning')),json,csv),el('div',{class:'card'},el('label',{},t('backupFile'),file),el('label',{},t('restoreMode'),mode),restore,status));
}
