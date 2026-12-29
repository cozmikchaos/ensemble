/** @jsxImportSource @/lib/translatable */
'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Check, Globe, Search } from 'lucide-react';
import { LANGUAGES, isLanguage, languageOf, matchLocale } from '@/lib/languages';
import { Button } from './ui/button';
type Google={translate:{TranslateElement:new(options:{autoDisplay:boolean},id:string)=>unknown}};
declare global{interface Window{google?:Google;ensembleTranslateReady?:()=>void}}
const STORAGE='ensemble-language',WIDGET='google-translate';
const wait=(ms:number)=>new Promise(resolve=>setTimeout(resolve,ms));
let script:Promise<void>|null=null;
/** Loads Google's website translator once. */
function loadGoogle(){
 return script??=new Promise<void>((resolve,reject)=>{
  const tag=document.createElement('script');
  const fail=()=>{clearTimeout(timer);tag.remove();script=null;reject(new Error('Translation is unavailable.'));};
  const timer=setTimeout(fail,15000);
  window.ensembleTranslateReady=()=>{clearTimeout(timer);tolerateReplacedText();resolve();};
  tag.src='https://translate.google.com/translate_a/element.js?cb=ensembleTranslateReady';tag.async=true;tag.onerror=fail;document.body.append(tag);
 });
}
/** Google swaps text nodes for its own; tolerate the rare one React still tries to move. */
function tolerateReplacedText(){
 const remove=Node.prototype.removeChild,insert=Node.prototype.insertBefore;
 Node.prototype.removeChild=function<T extends Node>(child:T):T{return child.parentNode===this?remove.call(this,child) as T:child;};
 Node.prototype.insertBefore=function<T extends Node>(child:T,before:Node|null):T{return insert.call(this,child,before&&before.parentNode!==this?null:before) as T;};
}
const menu=()=>document.querySelector<HTMLSelectElement>(`#${WIDGET} select`);
async function until(done:()=>boolean,ms:number){for(const end=Date.now()+ms;Date.now()<end;await wait(100))if(done())return true;return done();}
/** Picks a language in Google's menu and confirms the page changed. A menu that does not respond is rebuilt. */
async function translatePage(language:string,current:()=>boolean){
 for(let attempt=0;;attempt++){try{await loadGoogle();break;}catch(error){if(attempt>=2||!current())throw error;await wait(800*(attempt+1));}}
 for(let attempt=0;attempt<2&&current();attempt++){
  if(attempt||!menu()){document.getElementById(WIDGET)!.replaceChildren();new window.google!.translate.TranslateElement({autoDisplay:false},WIDGET);}
  if(!await until(()=>(menu()?.options.length??0)>5,4000)||!current())continue;
  menu()!.value=language;menu()!.dispatchEvent(new Event('change'));
  const root=document.documentElement;
  if(await until(()=>!current()||(/translated-/.test(root.className)&&root.lang===language),3000))return true;
 }
 return !current();
}
type Value={language:string;setLanguage:(code:string)=>void;setTeaching:(teaching:boolean)=>void;failed:boolean};
const Context=createContext<Value|null>(null);
export function useLanguage(){const value=useContext(Context);if(!value)throw new Error('LanguageProvider is missing.');return value;}
export function LanguageProvider({children}:{children:ReactNode}){
 const [language,choose]=useState('en');const [teaching,setTeaching]=useState(false);const [failed,setFailed]=useState(false);const [attempt,setAttempt]=useState(0);const used=useRef(false);
 // Tabs keep their own choice, so a teacher and a student can share one browser; new tabs start from the latest one.
 useEffect(()=>{try{const saved=sessionStorage.getItem(STORAGE)??localStorage.getItem(STORAGE);if(isLanguage(saved))choose(saved);}catch{/* Storage can be blocked. */}},[]);
 const setLanguage=useCallback((code:string)=>{choose(code);setAttempt(n=>n+1);try{sessionStorage.setItem(STORAGE,code);localStorage.setItem(STORAGE,code);}catch{/* The choice still applies to this visit. */}},[]);
 useEffect(()=>{
  // English students need nothing from Google; English teachers do, for answers in other languages.
  if(language==='en'&&!teaching&&!used.current){setFailed(false);return;}
  let current=true;used.current=true;
  translatePage(language,()=>current).then(done=>{if(current)setFailed(!done);},()=>{if(current)setFailed(true);});
  return()=>{current=false;};
 },[language,teaching,attempt]);
 useEffect(()=>{
  const root=document.documentElement;const sync=()=>{const dir=root.classList.contains('translated-rtl')?'rtl':'ltr';if(root.dir!==dir)root.dir=dir;};
  const observer=new MutationObserver(sync);observer.observe(root,{attributes:true,attributeFilter:['class']});return()=>observer.disconnect();
 },[]);
 const value=useMemo(()=>({language,setLanguage,setTeaching,failed}),[language,setLanguage,failed]);
 return <Context.Provider value={value}>{children}<div id={WIDGET} className="notranslate px-6 pb-4 text-center text-xs text-stone-500"/></Context.Provider>;
}
export function TranslationStatus(){
 const {failed}=useLanguage();if(!failed)return null;
 return <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><p>Google Translate could not be reached. The original text is shown.</p><Button type="button" variant="outline" size="sm" onClick={()=>window.location.reload()}>Try again</Button></div>;
}
export function LanguageButton({onClick,className=''}:{onClick:()=>void;className?:string}){
 const {language}=useLanguage();const {name,native}=languageOf(language);
 return <Button type="button" variant="outline" size="sm" className={`notranslate ${className}`} aria-haspopup="dialog" aria-label={`Language: ${name}`} onClick={onClick}><Globe size={14}/><bdi className="max-w-[130px] truncate">{native}</bdi></Button>;
}
const fold=(s:string)=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
export function LanguageList({onPick}:{onPick:()=>void}){
 const {language,setLanguage}=useLanguage();const [search,setSearch]=useState('');const input=useRef<HTMLInputElement>(null);
 useEffect(()=>input.current?.focus(),[]);
 const suggested=useMemo(()=>[...new Set([language,...navigator.languages.map(matchLocale),'en'].filter(isLanguage))],[language]);
 const query=fold(search.trim());
 const items=query?LANGUAGES.filter(l=>fold(`${l.name} ${l.native} ${l.code}`).includes(query)):[...suggested.map(languageOf),...LANGUAGES.filter(l=>!suggested.includes(l.code))];
 return <><div className="relative"><Search size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-stone-400"/><input ref={input} type="search" dir="auto" value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search languages" placeholder="Search languages" style={{paddingInlineStart:42}}/></div>
  <ul className="notranslate mt-4 max-h-[50vh] space-y-1 overflow-y-auto">{items.map(l=><li key={l.code}><button type="button" aria-pressed={l.code===language} onClick={()=>{setLanguage(l.code);onPick();}} className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-start text-sm hover:bg-stone-100 ${l.code===language?'bg-[#e9edf5] font-semibold':''}`}><bdi lang={l.code}>{l.native}</bdi><span className="flex items-center gap-2 text-xs font-normal text-stone-500">{l.name!==l.native&&<bdi>{l.name}</bdi>}{l.code===language&&<Check size={14}/>}</span></button></li>)}</ul>
  {!items.length&&<p className="p-6 text-center text-sm text-stone-500">No matching languages.</p>}</>;
}
