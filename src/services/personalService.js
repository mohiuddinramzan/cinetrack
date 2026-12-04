import { db } from '../database/db.js';
export async function saveReview(mediaId, rating, text='') {
  const n=Number(rating);
  if (!Number.isFinite(n) || n<0 || n>10) throw new Error('ratingInvalid');
  const old=await db.reviews.where('mediaId').equals(Number(mediaId)).first();
  const row={mediaId:Number(mediaId),rating:n,text:String(text).slice(0,3000),updatedAt:Date.now()};
  if(old) await db.reviews.update(old.id,row); else await db.reviews.add(row);
  return row;
}
export const getReview = id => db.reviews.where('mediaId').equals(Number(id)).first();
export async function logWatch(mediaId, watchedAt=Date.now(), note='') {
  if(!await db.media.get(Number(mediaId))) throw new Error('mediaNotFound');
  return db.watchHistory.add({mediaId:Number(mediaId),watchedAt:Number(watchedAt),note:String(note).slice(0,1000)});
}
export async function diaryRows() {
  const rows=await db.watchHistory.toArray();
  const all=await db.media.toArray(), byId=new Map(all.map(m=>[m.id,m]));
  return rows.map(r=>({...r,media:byId.get(r.mediaId)})).filter(r=>r.media).sort((a,b)=>b.watchedAt-a.watchedAt);
}
export async function statsData() {
  const [media,history,reviews]=await Promise.all([db.media.toArray(),db.watchHistory.toArray(),db.reviews.toArray()]);
  const counts={}; for(const m of media) counts[m.status]=(counts[m.status]||0)+1;
  const byType={}; for(const m of media) byType[m.mediaType]=(byType[m.mediaType]||0)+1;
  const genreCounts={}; for(const m of media) for(const g of m.genres||[]) genreCounts[g]=(genreCounts[g]||0)+1;
  const rated=reviews.filter(r=>Number.isFinite(r.rating));
  return {total:media.length,watched:media.filter(m=>m.status==='completed').length,watchSessions:history.length,
    totalMinutes:history.reduce((s,h)=>s+(media.find(m=>m.id===h.mediaId)?.runtime||0),0),
    averageRating:rated.length?Math.round(rated.reduce((s,r)=>s+r.rating,0)/rated.length*10)/10:null,
    counts,byType,topGenres:Object.entries(genreCounts).sort((a,b)=>b[1]-a[1]).slice(0,5)};
}
export async function recommendations(limit=8) {
  const all=await db.media.toArray(), completed=new Set(all.filter(m=>m.status==='completed').map(m=>m.id));
  const genreCounts={}; for(const m of all.filter(x=>x.status==='completed')) for(const g of m.genres||[]) genreCounts[g]=(genreCounts[g]||0)+1;
  return all.filter(m=>!completed.has(m.id)&&['wantToWatch','onHold'].includes(m.status))
    .map(m=>({...m,score:(m.priority==='high'?3:m.priority==='medium'?2:1)+(m.favorite?2:0)+(m.genres||[]).reduce((s,g)=>s+(genreCounts[g]||0),0)}))
    .sort((a,b)=>b.score-a.score).slice(0,limit);
}
export async function randomPick() {
  const rows=await db.media.where('status').equals('wantToWatch').toArray();
  if(!rows.length) return null;
  return rows[Math.floor(Math.random()*rows.length)];
}
export async function addCollection(name, description='') {
  const clean=String(name).trim(); if(!clean || clean.length>80) throw new Error('collectionNameInvalid');
  if(await db.collections.where('name').equalsIgnoreCase(clean).first()) throw new Error('collectionExists');
  return db.collections.add({name:clean,description:String(description).slice(0,500),createdAt:Date.now()});
}
export async function collectionRows() {
  const [cs,items,media]=await Promise.all([db.collections.toArray(),db.collectionItems.toArray(),db.media.toArray()]);
  return cs.map(c=>({...c,items:items.filter(i=>i.collectionId===c.id).map(i=>media.find(m=>m.id===i.mediaId)).filter(Boolean)}));
}
export async function addToCollection(collectionId,mediaId) {
  const c=Number(collectionId),m=Number(mediaId),old=await db.collectionItems.where('[collectionId+mediaId]').equals([c,m]).first();
  if(old) return db.collectionItems.update(old.id,{addedAt:Date.now()});
  return db.collectionItems.add({collectionId:c,mediaId:m,addedAt:Date.now()});
}
export async function addReminder(mediaId,at,note='') {
  const time=Number(at); if(!Number.isFinite(time)||time<=Date.now()) throw new Error('reminderFuture');
  if(!await db.media.get(Number(mediaId))) throw new Error('mediaNotFound');
  return db.reminders.add({mediaId:Number(mediaId),at:time,note:String(note).slice(0,500),notified:0});
}
export async function reminderRows() {
  const [rs,ms]=await Promise.all([db.reminders.toArray(),db.media.toArray()]);
  return rs.map(r=>({...r,media:ms.find(m=>m.id===r.mediaId)})).filter(r=>r.media).sort((a,b)=>a.at-b.at);
}
export const deleteReminder = id => db.reminders.delete(Number(id));
export async function addSeason(mediaId,number,title='') {
  const n=Number(number); if(!Number.isInteger(n)||n<1) throw new Error('seasonInvalid');
  const mid=Number(mediaId),old=await db.seasons.where('[mediaId+number]').equals([mid,n]).first();
  if(old) return db.seasons.update(old.id,{title:String(title).slice(0,100)});
  return db.seasons.add({mediaId:mid,number:n,title:String(title).slice(0,100)});
}
export async function addEpisode(mediaId,seasonId,number,title='') {
  const n=Number(number); if(!Number.isInteger(n)||n<1) throw new Error('episodeInvalid');
  return db.episodes.add({mediaId:Number(mediaId),seasonId:Number(seasonId),number:n,title:String(title).slice(0,150),watched:0});
}
export async function toggleEpisode(id,watched) { return db.episodes.update(Number(id),{watched:watched?1:0,watchedAt:watched?Date.now():null}); }
export async function seriesData(mediaId) {
  const seasons=await db.seasons.where('mediaId').equals(Number(mediaId)).sortBy('number');
  const episodes=await db.episodes.where('mediaId').equals(Number(mediaId)).toArray();
  return seasons.map(s=>({...s,episodes:episodes.filter(e=>e.seasonId===s.id).sort((a,b)=>a.number-b.number)}));
}
