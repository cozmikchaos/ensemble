import type { ElementType, Key } from 'react';
import { Fragment, jsx, jsxs } from './jsx-runtime';
export type { JSX } from 'react';
export { Fragment };
export const jsxDEV=(type:ElementType,props:{children?:unknown},key:Key|undefined,isStatic:boolean)=>isStatic?jsxs(type,props,key):jsx(type,props,key);
