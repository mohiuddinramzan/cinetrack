import {el,toast} from '../utils/dom.js'; import {t} from '../i18n/index.js';
import {getMedia,updateMedia,deleteMedia,toggleFavorite,refreshTmdb} from '../services/mediaService.js';
import {fetchDetails} from '../services/tmdb.js'; import {posterImg} from '../components/poster.js'; import {STATUSES,PRIORITIES} from '../utils/validate.js';
import {saveReview,getReview,logWatch,addSeason,addEpisode,seriesData,toggleEpisode,addReminder} from '../services/personalService.js';
export async function mediaDetails(id,rerender){
 const m=await getMedia(id); if(!m)return el('div',{class:'card empty'},t('notFound'),el('a',{href:'#/library'},t('back')));
 const [review,seasons]=await Promise.all([getReview(id),seriesData(id)]);
 const sel=(opts,cur,on)=>el('select',{onchange:async e=>{await on(e.target.value);rerender();}},opts.map(o=>el('option',{value:o,selected:o===cur},t(o))));
 const rating=el('input',{type:'number',min:0,max:10,step:.5,value:review?.rating??'',placeholder:'0–10'});
 const reviewText=el('textarea',{rows:3,placeholder:t('reviewPlaceholder')},review?.text||'');
 const seasonNo=el('input',{type:'number',min:1,value:seasons.length+1,placeholder:t('seasonNumber')});
 const seasonTitle=el('input',{placeholder:t('seasonTitle')});
 const episodeNo=el('input',{type:'number',min:1,value:1,placeholder:t('episodeNumber')});
 const episodeTitle=el('input',{placeholder:t('episodeTitle')});
 const seasonPick=el('select',{},seasons.map(s=>el('option',{value:s.id},t('season')+' '+s.number)));
 const blocks=seasons.map(s=>el('div',{class:'card'},el('h3',{},t('season')+' '+s.number+' '+s.title),...s.episodes.map(ep=>el('label',{class:'row'},el('input',{type:'checkbox',checked:!!ep.watched,onchange:e=>toggleEpisode(ep.id,e.target.checked)}),el('span',{},'E'+ep.number+' '+ep.title)))));
 const section=el('section',{},el('a',{href:'#/library'},'← '+t('back')),
 el('div',{class:'card item p3'},posterImg(m.posterPath,true),el('div',{},el('h1',{},m.title),el('div',{class:'muted'},[t(m.mediaType),m.releaseYear,m.runtime&&m.runtime+' min',m.tmdbRating&&'TMDB ★ '+m.tmdbRating].filter(Boolean).join(' · ')),(m.genres||[]).join(', '))),
 m.overview?el('p',{},m.overview):null,
 el('label',{},t('status'),sel(STATUSES,m.status,v=>updateMedia(id,{status:v}))),
 el('label',{},t('priority'),sel(PRIORITIES,m.priority,v=>updateMedia(id,{priority:v}))),
 el('button',{class:'btn',onclick:async()=>{await toggleFavorite(id);rerender();}},(m.favorite?'★ ':'☆ ')+t('favorite')),
 el('div',{class:'card'},el('h3',{},t('personalReview')),el('label',{},t('rating'),rating),el('label',{},t('review'),reviewText),el('button',{class:'btn',onclick:async()=>{try{await saveReview(id,rating.value,reviewText.value);toast(t('saved'));}catch{toast(t('ratingInvalid'));}}},t('saveReview'))),
 el('div',{class:'card'},el('h3',{},t('logWatch')),el('button',{class:'btn',onclick:async()=>{await logWatch(id);toast(t('watchLogged'));}},t('logWatch'))),
 m.tmdbId?el('button',{class:'btn',onclick:async()=>{try{const r=await refreshTmdb(id,fetchDetails);toast(r.ok?t('refreshed'):t('invalid'));rerender();}catch(e){toast(t(e.message==='network'?'network':'tmdbError'));}}},t('refresh')):null,
 el('div',{class:'card'},el('h3',{},t('episodeTracking')),el('label',{},t('seasonNumber'),seasonNo),seasonTitle,el('button',{class:'btn small',onclick:async()=>{await addSeason(id,seasonNo.value,seasonTitle.value);rerender();}},t('addSeason')),
 el('label',{},t('season'),seasonPick),el('label',{},t('episodeNumber'),episodeNo),episodeTitle,el('button',{class:'btn small',onclick:async()=>{if(seasonPick.value){await addEpisode(id,seasonPick.value,episodeNo.value,episodeTitle.value);rerender();}},},t('addEpisode')),...blocks),
 el('button',{class:'btn danger',onclick:async()=>{if(confirm(t('confirmDelete'))){await deleteMedia(id);location.hash='#/library';}}},t('delete')));
 return section;
}
