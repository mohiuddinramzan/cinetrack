import {db} from '../database/db.js';
export const BACKUP_VERSION=1;
const TABLES=['media','watchHistory','reviews','collections','collectionItems','seasons','episodes','reminders','settings','metadata'];
export async function exportBackup({includePosters=false}={}) {
 const data={}; for(const t of TABLES)data[t]=await db[t].toArray();
 const backup={app:'CineTrack',schemaVersion:BACKUP_VERSION,createdAt:new Date().toISOString(),data};
 if(includePosters&&'caches'in globalThis){const cache=await caches.open('cinetrack-posters-v1'),keys=await cache.keys(),posters=[];
  for(const req of keys){const res=await cache.match(req);if(res){const blob=await res.blob();posters.push({url:req.url,type:blob.type,data:await blobToBase64(blob)});}} backup.posters=posters;}
 return backup;
}
function blobToBase64(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]);r.onerror=reject;r.readAsDataURL(blob);});}
export function validateBackup(b){
 if(!b||b.app!=='CineTrack'||!Number.isInteger(b.schemaVersion)||b.schemaVersion>BACKUP_VERSION||!b.data)return{ok:false,error:'invalidBackup'};
 for(const t of TABLES)if(b.data[t]!==undefined&&!Array.isArray(b.data[t]))return{ok:false,error:'invalidBackup'};
 return{ok:true};
}
export async function importBackup(b,{mode='merge'}={}){
 const v=validateBackup(b);if(!v.ok)throw new Error(v.error);
 const rows={};for(const t of TABLES)rows[t]=b.data[t]||[];
 for(const m of rows.media)if(!m||typeof m.title!=='string'||!m.title.trim())throw new Error('invalidBackup');
 await db.transaction('rw',...TABLES.map(t=>db[t]),async()=>{
  if(mode==='replace'){for(const t of TABLES)await db[t].clear();for(const t of TABLES)if(rows[t].length)await db[t].bulkPut(rows[t]);return;}
  const mediaMap=new Map(),existing=await db.media.toArray();
  for(const m of rows.media){
   const duplicate=existing.find(x=>(m.tmdbId&&x.tmdbId===m.tmdbId)||(x.title.toLowerCase()===m.title.toLowerCase()&&x.mediaType===m.mediaType&&x.releaseYear===m.releaseYear));
   if(duplicate)mediaMap.set(m.id,duplicate.id);
   else {const copy={...m};delete copy.id;mediaMap.set(m.id,await db.media.add(copy));}
  }
  const collectionMap=new Map(),seasonMap=new Map();
  for(const c of rows.collections){const old=await db.collections.where('name').equalsIgnoreCase(c.name).first();if(old)collectionMap.set(c.id,old.id);else{const x={...c};delete x.id;collectionMap.set(c.id,await db.collections.add(x));}}
  for(const s of rows.seasons){const mid=mediaMap.get(s.mediaId);if(!mid)continue;const old=await db.seasons.where('[mediaId+number]').equals([mid,s.number]).first();if(old)seasonMap.set(s.id,old.id);else{const x={...s,mediaId:mid};delete x.id;seasonMap.set(s.id,await db.seasons.add(x));}}
  for(const h of rows.watchHistory){const x={...h,mediaId:mediaMap.get(h.mediaId)};delete x.id;if(x.mediaId)await db.watchHistory.add(x);}
  for(const r of rows.reviews){const mid=mediaMap.get(r.mediaId);if(!mid)continue;const x={...r,mediaId:mid};delete x.id;const old=await db.reviews.where('mediaId').equals(mid).first();if(old)await db.reviews.update(old.id,x);else await db.reviews.add(x);}
  for(const i of rows.collectionItems){const cid=collectionMap.get(i.collectionId),mid=mediaMap.get(i.mediaId);if(cid&&mid){const old=await db.collectionItems.where('[collectionId+mediaId]').equals([cid,mid]).first();if(old)await db.collectionItems.update(old.id,{addedAt:i.addedAt||Date.now()});else await db.collectionItems.add({collectionId:cid,mediaId:mid,addedAt:i.addedAt||Date.now()});}}
  for(const e of rows.episodes){const mid=mediaMap.get(e.mediaId),sid=seasonMap.get(e.seasonId);if(!mid||!sid)continue;const x={...e,mediaId:mid,seasonId:sid};delete x.id;await db.episodes.add(x);}
  for(const r of rows.reminders){const mid=mediaMap.get(r.mediaId);if(!mid)continue;const x={...r,mediaId:mid};delete x.id;await db.reminders.add(x);}
  for(const t of ['settings','metadata'])for(const x0 of rows[t]){const x={...x0};delete x.id;await db[t].put(x);}
 });
 return{ok:true,mediaImported:rows.media.length};
}
export async function exportCSV(){
 const rows=await db.media.toArray(),cols=['title','mediaType','status','priority','releaseYear','runtime','genres','favorite','tmdbRating'];
 const q=v=>'"'+String(Array.isArray(v)?v.join(';'):v??'').replace(/"/g,'""')+'"';
 return[cols.join(','),...rows.map(r=>cols.map(c=>q(r[c])).join(','))].join('\r\n');
}
