import { en2, bn2 } from './phase2.js';
const en = { appName:'CineTrack', home:'Home', library:'Library', add:'Add', stats:'Statistics', settings:'Settings',
 total:'Total', wantToWatch:'Want to Watch', watching:'Currently Watching', completed:'Completed', onHold:'On Hold', dropped:'Dropped', favorites:'Favorites',
 movie:'Movie', anime:'Anime', animeMovie:'Anime Movie', animeSeries:'Anime Series', webSeries:'Web Series', tvSeries:'TV Series',
 title:'Title', type:'Type', status:'Status', priority:'Priority', year:'Release year', runtime:'Runtime (min)', genres:'Genres (comma separated)', overview:'Overview',
 low:'Low', medium:'Medium', high:'High', save:'Save', delete:'Delete', search:'Search', all:'All', theme:'Theme', language:'Language',
 dark:'Dark', light:'Light', system:'System', emptyTitle:'Your library is empty', emptyHelp:'Tap Add to save your first movie or series.',
 statsLater:'Statistics will appear here once you have watch history.', saved:'Saved', deleted:'Deleted', confirmDelete:'Delete this item?',
 required:'Required', tooLong:'Too long', invalid:'Invalid value', duplicate:'Already in your library', welcome:'Your Movies. Your Memories. Your Universe.' };
const bn = { appName:'সিনেট্র্যাক', home:'হোম', library:'লাইব্রেরি', add:'যোগ', stats:'পরিসংখ্যান', settings:'সেটিংস',
 total:'মোট', wantToWatch:'দেখতে চাই', watching:'এখন দেখছি', completed:'দেখা শেষ', onHold:'স্থগিত', dropped:'বাদ', favorites:'প্রিয়',
 movie:'মুভি', anime:'অ্যানিমে', animeMovie:'অ্যানিমে মুভি', animeSeries:'অ্যানিমে সিরিজ', webSeries:'ওয়েব সিরিজ', tvSeries:'টিভি সিরিজ',
 title:'শিরোনাম', type:'ধরন', status:'অবস্থা', priority:'অগ্রাধিকার', year:'মুক্তির বছর', runtime:'সময়কাল (মিনিট)', genres:'জনরা (কমা দিয়ে)', overview:'সারসংক্ষেপ',
 low:'কম', medium:'মাঝারি', high:'বেশি', save:'সংরক্ষণ', delete:'মুছুন', search:'খুঁজুন', all:'সব', theme:'থিম', language:'ভাষা',
 dark:'ডার্ক', light:'লাইট', system:'সিস্টেম', emptyTitle:'আপনার লাইব্রেরি খালি', emptyHelp:'প্রথম মুভি বা সিরিজ যোগ করতে "যোগ" চাপুন।',
 statsLater:'দেখার ইতিহাস জমলে এখানে পরিসংখ্যান দেখা যাবে।', saved:'সংরক্ষিত', deleted:'মুছে ফেলা হয়েছে', confirmDelete:'এটি মুছবেন?',
 required:'আবশ্যক', tooLong:'অতি দীর্ঘ', invalid:'ভুল মান', duplicate:'ইতিমধ্যে লাইব্রেরিতে আছে', welcome:'আপনার মুভি। আপনার স্মৃতি। আপনার জগৎ।' };

Object.assign(en, en2, {
 diary:'Watch Diary',diaryNote:'Notes',date:'Date',logWatch:'Log a watch',diaryEmpty:'No watch entries yet.',
 recommendations:'Recommendations',smartPicks:'Smart picks',recommendationReason:'Based on your interests',recommendExplain:'Local suggestions use your watchlist, priorities, favorites and completed genres; no cloud AI is used.',recommendEmpty:'Add titles to your watchlist to get suggestions.',randomPick:'Random picker',pickForMe:'Pick for me',randomEmpty:'No titles in Want to Watch.',openDetails:'Open details',
 collections:'Collections',collectionName:'Collection name',collectionDescription:'Description (optional)',createCollection:'Create collection',addToCollection:'Add title',
 reminders:'Reminders',reminderNote:'Reminder note',createReminder:'Create reminder',reminderCreated:'Reminder saved',reminderFuture:'Choose a future date and time.',
 backup:'Backup & restore',backupWarning:'Keep regular backups. App data is stored on this device and may be lost if app/browser data is cleared.',exportJSON:'Export JSON backup',exportCSV:'Export CSV',backupDownloaded:'Backup exported',backupFile:'Backup file',restoreMode:'Restore mode',mergeBackup:'Merge (keep existing)',replaceBackup:'Replace all local data',restoreBackup:'Restore backup',replaceConfirm:'This replaces all CineTrack local data. Continue?',restoreDone:'Restore complete',restoreFailed:'Could not restore backup',invalidBackup:'Invalid or unsupported backup file',selectBackup:'Select a backup file first.',
 personalReview:'Personal review',rating:'Your rating (0–10)',review:'Review',reviewPlaceholder:'What did you think?',saveReview:'Save review',ratingInvalid:'Rating must be between 0 and 10.',watchLogged:'Watch entry saved',watchSessions:'Watch sessions',totalMinutes:'Minutes watched (estimated)',averageRating:'Average rating',byType:'Library by type',topGenres:'Top genres',noStats:'Not enough data yet.',
 episodeTracking:'Season & episode tracking',seasonNumber:'Season number',seasonTitle:'Season title',episodeNumber:'Episode number',episodeTitle:'Episode title',season:'Season',addSeason:'Add season',addEpisode:'Add episode',seasonInvalid:'Season number must be positive.',episodeInvalid:'Episode number must be positive.',mediaNotFound:'Title not found.',collectionNameInvalid:'Enter a collection name (max 80 characters).',collectionExists:'A collection with this name already exists.'
});
Object.assign(bn, bn2, {
 diary:'দেখার ডায়েরি',diaryNote:'নোট',date:'তারিখ',logWatch:'দেখার তথ্য যোগ',diaryEmpty:'এখনো কোনো দেখার তথ্য নেই।',
 recommendations:'আপনার জন্য সাজেশন',smartPicks:'স্মার্ট সাজেশন',recommendationReason:'আপনার পছন্দের ভিত্তিতে',recommendExplain:'আপনার ওয়াচলিস্ট, অগ্রাধিকার, প্রিয় ও দেখা জনরা থেকে স্থানীয়ভাবে সাজেশন তৈরি হয়; ক্লাউড AI ব্যবহার হয় না।',recommendEmpty:'সাজেশন পেতে ওয়াচলিস্টে শিরোনাম যোগ করুন।',randomPick:'র‍্যান্ডম পিকার',pickForMe:'একটি বেছে দাও',randomEmpty:'দেখতে চাই তালিকায় কোনো শিরোনাম নেই।',openDetails:'বিস্তারিত দেখুন',
 collections:'কালেকশন',collectionName:'কালেকশনের নাম',collectionDescription:'বিবরণ (ঐচ্ছিক)',createCollection:'কালেকশন তৈরি',addToCollection:'শিরোনাম যোগ',
 reminders:'রিমাইন্ডার',reminderNote:'রিমাইন্ডারের নোট',createReminder:'রিমাইন্ডার তৈরি',reminderCreated:'রিমাইন্ডার সংরক্ষিত',reminderFuture:'ভবিষ্যতের তারিখ ও সময় দিন।',
 backup:'ব্যাকআপ ও রিস্টোর',backupWarning:'নিয়মিত ব্যাকআপ রাখুন। অ্যাপের ডেটা এই ডিভাইসে থাকে; অ্যাপ বা ব্রাউজারের ডেটা মুছে গেলে হারিয়ে যেতে পারে।',exportJSON:'JSON ব্যাকআপ এক্সপোর্ট',exportCSV:'CSV এক্সপোর্ট',backupDownloaded:'ব্যাকআপ এক্সপোর্ট হয়েছে',backupFile:'ব্যাকআপ ফাইল',restoreMode:'রিস্টোর পদ্ধতি',mergeBackup:'মার্জ (আগের ডেটা রাখবে)',replaceBackup:'সব স্থানীয় ডেটা প্রতিস্থাপন',restoreBackup:'ব্যাকআপ রিস্টোর',replaceConfirm:'এতে CineTrack-এর সব স্থানীয় ডেটা প্রতিস্থাপিত হবে। চালিয়ে যাবেন?',restoreDone:'রিস্টোর সম্পন্ন',restoreFailed:'ব্যাকআপ রিস্টোর করা যায়নি',invalidBackup:'ভুল বা অসমর্থিত ব্যাকআপ ফাইল',selectBackup:'আগে ব্যাকআপ ফাইল নির্বাচন করুন।',
 personalReview:'নিজের রিভিউ',rating:'আপনার রেটিং (০–১০)',review:'রিভিউ',reviewPlaceholder:'আপনার কেমন লেগেছে?',saveReview:'রিভিউ সংরক্ষণ',ratingInvalid:'রেটিং ০ থেকে ১০-এর মধ্যে হতে হবে।',watchLogged:'দেখার তথ্য সংরক্ষিত',watchSessions:'দেখার সেশন',totalMinutes:'দেখা মিনিট (আনুমানিক)',averageRating:'গড় রেটিং',byType:'ধরন অনুযায়ী লাইব্রেরি',topGenres:'জনপ্রিয় জনরা',noStats:'এখনো যথেষ্ট তথ্য নেই।',
 episodeTracking:'সিজন ও এপিসোড ট্র্যাকিং',seasonNumber:'সিজন নম্বর',seasonTitle:'সিজনের নাম',episodeNumber:'এপিসোড নম্বর',episodeTitle:'এপিসোডের নাম',season:'সিজন',addSeason:'সিজন যোগ',addEpisode:'এপিসোড যোগ',seasonInvalid:'সিজন নম্বর অবশ্যই ধনাত্মক হতে হবে।',episodeInvalid:'এপিসোড নম্বর অবশ্যই ধনাত্মক হতে হবে।',mediaNotFound:'শিরোনাম পাওয়া যায়নি।',collectionNameInvalid:'কালেকশনের নাম লিখুন (সর্বোচ্চ ৮০ অক্ষর)।',collectionExists:'এই নামে কালেকশন আছে।'
});

const dict = { en, bn };
let lang = 'en';
try { lang = localStorage.getItem('lang') || 'en'; } catch {}
export const getLang = () => lang;
export function setLang(l) { lang = dict[l] ? l : 'en'; try { localStorage.setItem('lang', lang); } catch {} document.documentElement.lang = lang; }
export const t = k => dict[lang][k] ?? en[k] ?? k;
export const num = n => new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US').format(n);
