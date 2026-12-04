/** Canonical groups shared by bottom menus, drawer and PIKK Directory. */
import { TABBAR } from './data.js';
import { MUSIC_MENU_GROUPS } from './music-menu.js';
import { SECTION_MENU_GROUPS } from './section-menus.js';
import { CREATE_MENU_GROUPS } from './create-menu.js';
import { PROMOTE_SECTIONS, promoteHref } from './promote-data.js';
const norm=(i)=>({title:i.title||i.label,href:i.href||'',detail:i.detail||''});
export function sectionGroups(key){
 const groups=key==='music'?MUSIC_MENU_GROUPS:key==='create'?CREATE_MENU_GROUPS:SECTION_MENU_GROUPS[key]||[];
 return groups.map(g=>({title:g.title,items:g.items.map(norm)}));
}
export function sectionItems(key){return sectionGroups(key).flatMap(g=>g.items.map(i=>({...i,group:g.title})));}
export const TAB_KEYS=TABBAR.map(t=>t.href.replace('#/',''));
export const PROMOTE_GROUP=Object.freeze({id:'promote',label:'Promote',links:PROMOTE_SECTIONS.map(s=>({href:promoteHref(s.id),label:s.title}))});
export const UTILITY_GROUPS=Object.freeze([
 {id:'account',label:'Account & Settings',links:[
   {href:'#/profile',label:'Profile / Sign in'},{href:'#/signup',label:'Signup / Creator Apps'},
   {href:'#/notifications',label:'Notifications'},{href:'#/settings',label:'Settings'},
   {label:'PIKK Translation',detail:'Planned · translation'},{href:'#/support',label:'Support · Help & tickets'}]},
 {id:'owner',label:'Owner & App Progress',links:[
   {href:'#/admin',label:'Admin'},{href:'#/mastermind',label:'Master Mind'},
   {href:'#/phases',label:'Development Phases'},{href:'#/launch',label:'Launch Readiness'}]}
]);
export function drawerGroups(){
 const tabs=TAB_KEYS.map(key=>{const tab=TABBAR.find(t=>t.href==='#/'+key);return {id:key,label:tab.label,links:sectionItems(key).map(i=>({href:i.href,label:i.title,soon:!i.href,detail:i.detail,group:i.group}))};});
 return [{id:'home',label:'Home',href:'#/home'},...tabs,PROMOTE_GROUP,
  {id:'directory',label:'PIKK Directory · All Sections',href:'#/directory'},
  {id:'explore',label:'Explore / Search',href:'#/explore'},...UTILITY_GROUPS,{id:'updates',label:"What's New · App Updates",href:'#/updates'}];
}
