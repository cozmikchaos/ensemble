'use client';
import type { Raster } from './report';
const SCALE=3;
/** Draws text with the browser's own fonts, which cover scripts the PDF fonts cannot (including joined and right-to-left ones). */
export const rasterText:Raster=async(text,{size,bold,italic,color,maxWidth})=>{
 const canvas=document.createElement('canvas');const context=canvas.getContext('2d');if(!context)throw new Error('Export failed.');
 const font=`${italic?'italic ':''}${bold?'700 ':'400 '}${size*SCALE}px system-ui, "Noto Sans", Arial, sans-serif`;
 const strong=text.match(/\p{L}/u)?.[0]??'';const rtl=/[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Thaana}\p{Script=Syriac}\p{Script=Nko}]/u.test(strong);
 context.font=font;context.direction=rtl?'rtl':'ltr';
 const limit=maxWidth*SCALE;const fits=(s:string)=>context.measureText(s).width<=limit;
 const split=(s:string,granularity:'word'|'grapheme')=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity}).segment(s)].map(p=>p.segment):granularity==='word'?s.split(/(\s+)/):[...s];
 const lines:string[]=[];
 for(const paragraph of text.split('\n')){
  let current='';
  for(const word of split(paragraph,'word'))for(const piece of fits(word)?[word]:split(word,'grapheme')){
   if(current&&!fits(current+piece)){
    // Keep closing punctuation on the line it belongs to.
    if(/^[\p{Pe}\p{Pf}\p{Po}]$/u.test(piece)){current+=piece;continue;}
    lines.push(current.trimEnd());current=piece.trimStart();
   }else current+=piece;
  }
  if(current.trim())lines.push(current.trimEnd());
 }
 const height=Math.ceil(size*1.6*SCALE);const result=[];
 for(const line of lines){
  const width=Math.max(1,Math.ceil(context.measureText(line).width)+4*SCALE);
  canvas.width=width;canvas.height=height;// Resizing resets the context.
  context.font=font;context.direction=rtl?'rtl':'ltr';context.textBaseline='alphabetic';context.fillStyle=color;context.textAlign=rtl?'right':'left';
  context.fillText(line,rtl?width-2*SCALE:0,Math.round(size*1.2*SCALE));
  const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('Export failed.');
  const shrink=Math.min(1,maxWidth/(width/SCALE));
  result.push({png:new Uint8Array(await blob.arrayBuffer()),width:width/SCALE*shrink,height:height/SCALE*shrink,rtl});
  context.font=font;context.direction=rtl?'rtl':'ltr';
 }
 return result;
};
