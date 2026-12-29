import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import type { AnswerImage } from './content';
import type { Analysis } from './types';
type Node={type:string;value?:string;children?:Node[];ordered?:boolean};
export type ReportRoom={code:string;name:string;createdAt:string;students:{id:string;name:string;points:number;submissions:number;selections:number}[];rounds:{number:number;status:'open'|'closed';analysis:Analysis|null;answers:{studentId:string;body:string;images:AnswerImage[];points:0|1|null}[]}[]};
export type Raster=(text:string,style:{size:number;bold:boolean;italic:boolean;color:string;maxWidth:number})=>Promise<{png:Uint8Array;width:number;height:number;rtl:boolean}[]>;
type Options={equation:(latex:string)=>Promise<Uint8Array>;raster?:Raster};
const LEFT=48,RIGHT=547,WIDTH=RIGHT-LEFT;
const BLUE='#005cc7',INK='#1f2633',GREY='#737373';
const pdfColor=(hex:string)=>rgb(parseInt(hex.slice(1,3),16)/255,parseInt(hex.slice(3,5),16)/255,parseInt(hex.slice(5,7),16)/255);
/** Built-in PDF fonts draw Western European text; `raster` draws every other script. */
export async function buildReport(room:ReportRoom,{equation,raster}:Options):Promise<Uint8Array> {
 const doc=await PDFDocument.create();
 const regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold),italic=await doc.embedFont(StandardFonts.HelveticaOblique),boldItalic=await doc.embedFont(StandardFonts.HelveticaBoldOblique);
 let page=doc.addPage([595,842]),y=785,x=LEFT,prefix='';
 const tidy=(s:string)=>s.normalize('NFC').replace(/\r\n?/g,'\n').replace(/[\t\u00a0\u202f]/g,' ').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,'');
 const encodable=(s:string)=>{try{regular.encodeText(s.replaceAll('\n',' '));return true;}catch{return false;}};
 const clean=(s:string)=>encodable(s)?s:[...s].map(c=>encodable(c)?c:'?').join('');
 const newPage=()=>{page=doc.addPage([595,842]);y=785;x=LEFT;};
 const ensure=(height:number)=>{if(y-height<60)newPage();};
 const flush=(height=17)=>{y-=height;x=LEFT;};
 async function write(raw:string,size=11,strong=false,emphasis=false,color=INK){
  const text=tidy(prefix+raw);prefix='';
  if(raster&&!encodable(text)){
   if(x>LEFT)flush(size+6);
   const lines=await raster(text,{size,bold:strong,italic:emphasis,color,maxWidth:WIDTH});
   for(const [i,l] of lines.entries()){
    if(i)flush(l.height);ensure(l.height);
    page.drawImage(await doc.embedPng(l.png),{x:l.rtl?RIGHT-l.width:LEFT,y:y-l.height*.25,width:l.width,height:l.height});
    x=RIGHT;
   }
   return;
  }
  const font:PDFFont=strong?(emphasis?boldItalic:bold):(emphasis?italic:regular),ink=pdfColor(color);
  for(const token of clean(text).split(/(\s+)/)){
   if(token.includes('\n')){flush(size+6);continue;}
   const width=font.widthOfTextAtSize(token,size);
   if(x+width>RIGHT&&x>LEFT)flush(size+6);
   if(width>WIDTH){for(const c of token){const w=font.widthOfTextAtSize(c,size);if(x+w>RIGHT)flush(size+6);ensure(size+6);page.drawText(c,{x,y,size,font,color:ink});x+=w;}continue;}
   if(x===LEFT&&!token.trim())continue;ensure(size+6);page.drawText(token,{x,y,size,font,color:ink});x+=width;
  }
 }
 const line=async(text:string,size=11,strong=false,color=INK)=>{await write(text,size,strong,false,color);flush(size+7);};
 async function picture(data:Uint8Array|string,isEquation=false){
  if(x>LEFT)flush();
  const img=typeof data==='string'&&data.startsWith('data:image/jpeg')?await doc.embedJpg(data):await doc.embedPng(data);
  const scale=Math.min(1,WIDTH/img.width,(isEquation?60:260)/img.height);const width=img.width*scale,height=img.height*scale;
  ensure(height+20);page.drawImage(img,{x:LEFT,y:y-height,width,height});y-=height+16;
 }
 const equationCache=new Map<string,Uint8Array>();
 const plain=(node:Node):string=>node.type==='html'||node.type==='image'?'':node.type==='break'?'\n':node.value??(node.children||[]).map(plain).join('');
 const hasMath=(node:Node):boolean=>node.type==='inlineMath'||Boolean(node.children?.some(hasMath));
 async function render(node:Node,strong=false,emphasis=false):Promise<void>{
  if(node.type==='text'||node.type==='inlineCode'){await write(node.value||'',11,strong,emphasis);return;}
  if(node.type==='html'||node.type==='image')return;
  if(node.type==='break'){flush();return;}
  if(node.type==='inlineMath'||node.type==='math'){
   if(x>LEFT)flush();
   try{const latex=node.value||'';let bytes=equationCache.get(latex);if(!bytes){bytes=await equation(latex);equationCache.set(latex,bytes);}await picture(bytes,true);}catch{await line(`Equation: ${node.value||''}`,10);}
   return;
  }
  if(node.type==='code'){await line(node.value||'',10);return;}
  if(node.type==='listItem'){if(x>LEFT)flush();prefix='- ';}
  if(node.type==='heading'){if(x>LEFT)flush();ensure(45);}
  const heavy=strong||node.type==='strong'||node.type==='heading',slanted=emphasis||node.type==='emphasis';
  if(raster&&(node.type==='paragraph'||node.type==='heading')&&!encodable(tidy(plain(node)))){
   // Lay out the sentence as one piece so differently styled words stay in reading order.
   const children=node.children||[];let run:Node[]=[];
   const draw=async()=>{const text=run.map(plain).join('');if(text.trim())await write(text,11,heavy||run.every(n=>n.type==='strong'),slanted||run.every(n=>n.type==='emphasis'));run=[];};
   for(const child of children){if(hasMath(child)){await draw();await render(child,heavy,slanted);}else run.push(child);}
   await draw();
  }else for(const child of node.children||[])await render(child,heavy,slanted);
  if(['paragraph','heading','listItem','tableRow','blockquote'].includes(node.type)){if(x>LEFT)flush();y-=4;}
  if(node.type==='tableCell')await write(' | ');
 }
 const parser=unified().use(remarkParse).use(remarkGfm).use(remarkMath);
 const body=async(text:string)=>{await render(parser.parse(text) as Node);prefix='';if(x>LEFT)flush();};

 await line('ensemble++',26,true,BLUE);
 // Draw the complete heading together so PDF viewers preserve word spacing.
 page.drawText('Class participation report',{x:LEFT,y,size:11,font:bold,color:pdfColor(INK)});flush(18);
 y-=12;await line(room.name,20,true);
 await line(new Date(room.createdAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'America/New_York'}));await line(`Session ${room.code} | Exported ${new Date().toISOString()}`,9);y-=15;
 const students=[...room.students].sort((a,b)=>a.name.localeCompare(b.name));const responses=room.rounds.reduce((n,r)=>n+r.answers.length,0);const denominator=students.length*room.rounds.length;
 await line('Class overview',15,true);await line(`${students.length} students | ${room.rounds.length} rounds | ${responses} responses`);await line(`Participation: ${denominator?Math.round(responses/denominator*100):0}% of possible responses`);await line(`Total points awarded: ${students.reduce((n,s)=>n+s.points,0)}`);y-=12;
 await line('Student participation',15,true);
 for(const student of students){ensure(65);await line(student.name,12,true);await line(`Points: ${student.points} | Responses: ${student.submissions} | Times selected: ${student.selections}`,10);y-=5;}
 if(!students.length)await line('No students have joined yet.');
 for(const round of room.rounds){
  newPage();await line(`Round ${round.number} - Student responses`,18,true,BLUE);await line(`${round.answers.length} responses | ${round.status==='open'?'Submissions open at export':'Submissions closed'}`,10);y-=10;
  for(const student of students){
   ensure(80);await line(student.name,12,true);const answer=round.answers.find(a=>a.studentId===student.id);
   if(!answer){await line('No response submitted.',10);y-=12;continue;}
   await line(answer.points===null?'Not scored':`Participation points: ${answer.points}`,9);
   if(answer.body)await body(answer.body);
   for(const image of answer.images){try{await picture(image.data);}catch{await line('Picture could not be included.',10);}if(image.caption)await line(image.caption,9);}
   if(x>LEFT)flush();y-=12;
  }
  if(round.analysis){ensure(100);await line(`AI analysis - Round ${round.number}`,15,true);await line('AI-generated guidance. Review it alongside your own classroom observations.',9);await line(round.analysis.summary);
   for(const [label,items] of [['Common themes',round.analysis.themes],['Misconceptions to explore',round.analysis.misconceptions],['Areas to revisit',round.analysis.weakAreas],['Suggested follow-up questions',round.analysis.followUpQuestions]] as const){if(items.length){ensure(50);await line(label,11,true);for(const item of items)await line(`- ${item}`,10);}}
  }
 }
 const pages=doc.getPages();pages.forEach((p,i)=>p.drawText(`ensemble++ | ${room.code} | ${i+1} / ${pages.length}`,{x:LEFT,y:30,size:8,font:regular,color:pdfColor(GREY)}));return doc.save();
}
