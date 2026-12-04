import '../styles/main.css';
import {applyTheme} from './theme.js'; import {el} from '../utils/dom.js'; import {t,setLang,getLang} from '../i18n/index.js';
import {home} from '../pages/home.js'; import {library} from '../pages/library.js'; import {add} from '../pages/add.js';
import {stats} from '../pages/stats.js'; import {settings} from '../pages/settings.js'; import {search} from '../pages/search.js'; import {mediaDetails} from '../pages/media.js';
import {diary} from '../pages/diary.js'; import {recommendationsPage} from '../pages/recommendations.js'; import {collections} from '../pages/collections.js'; import {reminders} from '../pages/reminders.js'; import {backupPage} from '../pages/backup.js';
const TABS=[['home','⌂'],['library','▤'],['add','＋'],['stats','◔'],['settings','⚙']];
const TAB_OF={media:'library',search:'add',diary:'library',recommendations:'home',collections:'library',reminders:'settings',backup:'settings'};
const view=document.getElementById('view'),nav=document.getElementById('nav');
async function render(){
 const [name,arg]=(location.hash.slice(2)||'home').split('/');
 const pages={home,library:()=>library(render),add,search,stats,settings:()=>settings(()=>render()),media:()=>mediaDetails(Number(arg),render),diary,recommendations:recommendationsPage,collections,reminders,backup:backupPage};
 try{view.replaceChildren(await(pages[name]||home)());}
 catch(e){console.error(e);view.replaceChildren(el('div',{class:'card empty'},'Error: '+e.message));}
 const on=TAB_OF[name]||name; nav.replaceChildren(...TABS.map(([k,i])=>el('a',{href:'#/'+k,class:k===on?'on':''},el('span',{},i),t(k))));
}
applyTheme();setLang(getLang());matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>applyTheme());
addEventListener('hashchange',()=>{render();scrollTo(0,0);}); addEventListener('online',render); addEventListener('offline',render); render();
