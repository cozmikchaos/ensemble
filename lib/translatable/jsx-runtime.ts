import { Fragment, jsx, jsxs as reactJsxs } from 'react/jsx-runtime';
import type { ElementType, Key } from 'react';
export type { JSX } from 'react';
export { Fragment, jsx };
const isText=(child:unknown)=>typeof child==='string'||typeof child==='number';
/**
 * Google Translate replaces text nodes, so React would keep updating ones no longer on the page.
 * Text that sits beside other children gets its own <span>, which React can always update or remove.
 * Neighbouring pieces such as {count} and " responses" share one, so whole phrases are translated.
 */
export function jsxs(type:ElementType,props:{children?:unknown},key?:Key) {
 if(!Array.isArray(props.children))return reactJsxs(type,props,key);
 const source:unknown[]=props.children;const children=[...source];
 for(let start=0;start<source.length;start++){
  if(!isText(source[start]))continue;
  let end=start;while(end+1<source.length&&isText(source[end+1]))end++;
  const text=source.slice(start,end+1).join('');
  // Emptied slots stay in place so the other children keep their positions, and their state.
  if(text.trim()){children[start]=jsx('span',{children:text});children.fill(null,start+1,end+1);}
  start=end;
 }
 return reactJsxs(type,{...props,children},key);
}
