import 'fake-indexeddb/auto';
import {describe,it,expect,beforeEach} from 'vitest';
import {db} from '../src/database/db.js';
import {addMedia} from '../src/services/mediaService.js';
import {saveReview,logWatch,statsData,recommendations,addCollection,addToCollection,collectionRows,addSeason,addEpisode,seriesData,addReminder,reminderRows} from '../src/services/personalService.js';
import {exportBackup,importBackup,validateBackup,exportCSV} from '../src/services/backup.js';
beforeEach(async()=>{for(const t of ['media','watchHistory','reviews','collections','collectionItems','seasons','episodes','reminders','settings','metadata'])await db[t].clear();});
describe('personal features',()=>{
 it('saves review and watch diary and calculates stats',async()=>{const {id}=await addMedia({title:'Test',status:'completed',runtime:100,genres:['Drama']});await saveReview(id,8.5,'Good');await logWatch(id,Date.now(),'rewatch');const s=await statsData();expect(s.averageRating).toBe(8.5);expect(s.watchSessions).toBe(1);expect(s.totalMinutes).toBe(100);});
 it('recommends only eligible watchlist titles',async()=>{await addMedia({title:'Done',status:'completed',genres:['Drama']});await addMedia({title:'Next',status:'wantToWatch',genres:['Drama'],priority:'high'});expect((await recommendations()).map(x=>x.title)).toContain('Next');});
 it('creates collections with linked items',async()=>{const {id}=await addMedia({title:'One'});const cid=await addCollection('Favorites');await addToCollection(cid,id);expect((await collectionRows())[0].items[0].title).toBe('One');});
 it('tracks seasons and episodes',async()=>{const {id}=await addMedia({title:'Show',mediaType:'tvSeries'});const sid=await addSeason(id,1,'S1');await addEpisode(id,sid,1,'Pilot');expect((await seriesData(id))[0].episodes).toHaveLength(1);});
 it('validates future reminders',async()=>{const {id}=await addMedia({title:'Reminder'});await addReminder(id,Date.now()+60000);expect(await reminderRows()).toHaveLength(1);});
});
describe('backup',()=>{
 it('exports valid JSON and CSV',async()=>{await addMedia({title:'Export me'});const b=await exportBackup();expect(validateBackup(b).ok).toBe(true);expect(await exportCSV()).toContain('Export me');});
 it('round-trips data with replace mode',async()=>{const {id}=await addMedia({title:'Backup title'});await saveReview(id,9,'Nice');const b=await exportBackup();await db.media.clear();await db.reviews.clear();await importBackup(b,{mode:'replace'});expect((await db.media.toArray())[0].title).toBe('Backup title');expect((await db.reviews.toArray())[0].rating).toBe(9);});
 it('rejects malformed backup before modifying data',async()=>{await addMedia({title:'Keep'});await expect(importBackup({app:'bad',data:{}},{mode:'replace'})).rejects.toThrow();expect((await db.media.toArray())[0].title).toBe('Keep');});
});
