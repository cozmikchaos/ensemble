import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { equationImage } from './equation-image';
import { buildReport, type ReportRoom } from './report';
import type { Room } from './rooms';
type Node={type:string;value?:string;children?:Node[]};
/** Everything the report needs and nothing else: session tokens never leave the server. */
export function reportRoom(room:Room):ReportRoom {
 return {code:room.code,name:room.name,createdAt:room.createdAt,
  students:[...room.students.values()].map(({id,name,points,submissions,selections})=>({id,name,points,submissions,selections})),
  rounds:room.rounds.map(r=>({number:r.number,status:r.status,analysis:r.analysis,answers:[...r.answers].map(([studentId,a])=>({studentId,body:a.body,images:a.images.map(i=>({...i})),points:a.points}))}))};
}
export async function makeReport(room:Room) {return Buffer.from(await buildReport(reportRoom(room),{equation:equationImage}));}
/** Browser exports cannot run the equation renderer, so its pictures are prepared here. */
export async function reportEquations(room:ReportRoom) {
 const parser=unified().use(remarkParse).use(remarkGfm).use(remarkMath);const found=new Set<string>();
 const visit=(node:Node)=>{if(node.type==='math'||node.type==='inlineMath')found.add(node.value||'');node.children?.forEach(visit);};
 for(const round of room.rounds)for(const a of round.answers)if(a.body)visit(parser.parse(a.body) as Node);
 const equations:Record<string,string>={};
 for(const latex of found)try{equations[latex]=(await equationImage(latex)).toString('base64');}catch{/* The report prints the source instead. */}
 return equations;
}
