import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import sharp from 'sharp';
import { renderToStaticMarkup } from 'react-dom/server';
import { jsx, jsxs } from '../lib/translatable/jsx-runtime';
import { ClassroomStore } from '../lib/rooms';
import { LANGUAGES, isLanguage, matchLocale } from '../lib/languages';
import { reportFilename } from '../lib/report-filename';
import { makeReport, reportRoom } from '../lib/report-server';
import { buildReport } from '../lib/report';
const setup=()=>{const store=new ClassroomStore();const teacher=store.create('Ciencias','t');const ana=store.join(teacher.code,'Ana','a');store.start(teacher);return {store,teacher,ana,room:store.room(teacher.code)};};

test('language list is complete, unique and matches browser locales',()=>{
 assert.equal(new Set(LANGUAGES.map(l=>l.code)).size,LANGUAGES.length);
 assert.ok(LANGUAGES.every(l=>l.code&&l.name&&l.native));
 for(const code of ['en','es','ar','zh-CN','zh-TW','hi','so','ht','yue'])assert.ok(isLanguage(code),code);
 assert.equal(matchLocale('es-MX'),'es');assert.equal(matchLocale('zh-HK'),'zh-TW');assert.equal(matchLocale('zh-Hans'),'zh-CN');assert.equal(matchLocale('pt-BR'),'pt');assert.equal(matchLocale('nb'),'no');assert.equal(matchLocale('he'),'iw');assert.equal(matchLocale('xx'),null);
});
test('report hides session tokens and hands unsupported scripts to the browser text renderer',async()=>{
 const {store,teacher,ana,room}=setup();store.submit(ana,'**الماء** مهم\n\n- 水很重要\n\nCafé $x^2$');
 const data=reportRoom(room);assert.ok(!JSON.stringify(data).includes(teacher.token)&&!JSON.stringify(data).includes(ana.token));
 const png=new Uint8Array(await sharp({create:{width:30,height:10,channels:3,background:'#000'}}).png().toBuffer());const drawn:string[]=[];
 const pdf=await buildReport(data,{equation:async()=>png,raster:async text=>{drawn.push(text);return [{png,width:30,height:10,rtl:false}];}});
 assert.ok((await PDFDocument.load(pdf)).getPageCount()>=2);assert.deepEqual(drawn,['الماء مهم','- 水很重要']);
 assert.ok((await makeReport(room)).length>0);assert.equal(reportFilename('科学',new Date(2026,0,2)),'科学-2026-01-02.pdf');
});
test('answers in any script are stored exactly',()=>{
 const {store,ana}=setup();const body='光合作用 · التمثيل الضوئي · प्रकाश संश्लेषण 🌱';store.submit(ana,body);assert.equal(store.snapshot(ana).ownAnswer,body);
});
test('text beside other elements gets its own element, so page translation cannot detach it',()=>{
 const html=renderToStaticMarkup(jsxs('p',{children:['Hi, ',jsx('b',{children:'Ana'}),' ',jsx('i',{}),3,' ','points',null]}));assert.equal(html,'<p><span>Hi, </span><b>Ana</b> <i></i><span>3 points</span></p>');
});
