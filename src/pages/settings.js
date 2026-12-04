import {el,toast} from '../utils/dom.js'; import {t,setLang,getLang} from '../i18n/index.js'; import {setTheme,getTheme} from '../app/theme.js';
import {getKey,setKey} from '../services/tmdb.js'; import {clearPosterCache} from '../services/posterCache.js';
export function settings(rerender){
 const sel=(opts,cur,on,label)=>el('select',{onchange:e=>on(e.target.value)},opts.map(([v,k])=>el('option',{value:v,selected:v===cur},label?label(k):t(k))));
 const key=el('input',{type:'password',value:getKey(),autocomplete:'off'});
 const links=[['/collections','collections'],['/reminders','reminders'],['/backup','backup'],['/diary','diary']];
 return el('section',{},el('h1',{},t('settings')),
 el('label',{},t('theme'),sel([['system','system'],['dark','dark'],['light','light']],getTheme(),v=>{setTheme(v);rerender();})),
 el('label',{},t('language'),sel([['en','English'],['bn','বাংলা']],getLang(),v=>{setLang(v);rerender();},k=>k)),
 el('label',{},t('tmdbKey'),key),el('p',{class:'muted small'},t('keyHint')),
 el('button',{class:'btn',onclick:()=>{setKey(key.value);toast(t('saved'));}},t('save')),
 el('button',{class:'btn',onclick:async()=>{await clearPosterCache();toast(t('cleared'));}},t('clearPosters')),
 ...links.map(([href,k])=>el('div',{class:'card'},el('a',{href:'#'+href},t(k)))),
 el('p',{class:'muted small'},t('attribution')));
}
