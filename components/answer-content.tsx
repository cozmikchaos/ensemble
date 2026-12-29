'use client';
import { useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type { AnswerImage } from '@/lib/content';
export function AnswerContent({body,images=[]}:{body:string;images?:AnswerImage[]}) {
 return <div className="answer-content" dir="auto"><Markdown key={body} remarkPlugins={[remarkGfm,remarkMath]} rehypePlugins={[[rehypeKatex,{trust:false,strict:'ignore',throwOnError:false,maxExpand:100,maxSize:20}]]} skipHtml components={{img:()=>null,a:({children})=><span>{children}</span>,span:({node:_node,className,...props})=><span {...props} className={className?.includes('katex')?`${className} notranslate`:className}/>,code:({node:_node,className,...props})=><code {...props} className={`${className??''} notranslate`}/>}}>{body}</Markdown>{images.map((image,index)=><figure key={index} className="my-3"><img src={image.data} alt={image.caption||`Attached picture ${index+1}`} className="max-h-80 max-w-full rounded-xl object-contain"/>{image.caption&&<figcaption className="mt-2 text-xs text-slate-500">{image.caption}</figcaption>}</figure>)}</div>;
}

/** The page translator changes this text in place; the original is shown by exempting it. */
export function TeacherAnswer({body,images}:{body:string;images:AnswerImage[]}) {
 const [original,setOriginal]=useState(false);const hasText=Boolean(body||images.some(i=>i.caption));
 return <><div key={original?'original':'translated'} className={original?'notranslate':undefined}><AnswerContent body={body} images={images}/></div>
  {hasText&&<button type="button" className="mt-3 text-[11px] font-semibold text-[#0071e3]" onClick={()=>setOriginal(!original)}>{original?'Show translation':'Show original'}</button>}</>;
}
