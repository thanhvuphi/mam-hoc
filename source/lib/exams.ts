import content from "../db/papers.json";
export type Item={label:string,prompt:string,level:string,points:number,answer:string,options?:string[],aliases?:string[],unit?:string,why:string,figure?:string};
export type Paper={id:string,title:string,note?:string,sections:{title:string,items:Item[]}[]};
export type ExamRecord={id:string,key:string,version:2,created:number,paper:Paper,answers:string[],working:string[],score:number};
export const papers:Paper[]=content;
export const formatPoint=(n:number)=>n.toLocaleString("vi-VN",{maximumFractionDigits:3});
export const itemsOf=(p:Paper)=>p.sections.flatMap(s=>s.items);
const clean=(s:string)=>s.normalize("NFC").trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ");
function number(s:string){const v=s.replace(/\s/g,"").replace(",",".").replace("−","-");if(!/^[+-]?\d+(?:\.\d+)?(?:\/[1-9]\d*)?$/.test(v))return NaN;const [n,d="1"]=v.split("/");return Number(n)/Number(d)}
export function matches(q:Item,s:string){let v=clean(s);if(!v)return false;if(q.options)return v===clean(q.answer);if(q.unit&&v.endsWith(clean(q.unit)))v=v.slice(0,-clean(q.unit).length).trim();return [q.answer,...(q.aliases||[])].some(a=>clean(a)===v||Math.abs(number(a)-number(v))<1e-10)}
export function displayAnswer(q:Item,s:string){if(!s.trim())return "Chưa trả lời";return q.options?s+". "+(q.options[s.charCodeAt(0)-65]||""):s+(q.unit&&!clean(s).endsWith(clean(q.unit))?" "+q.unit:"")}
export function gradePaper(paper:Paper,id:string,answers:string[],working:string[]):ExamRecord{return {paper,id,key:paper.id,created:Date.now(),version:2,answers,working,score:Math.round(itemsOf(paper).reduce((n,q,i)=>n+(matches(q,answers[i])?q.points:0),0)*1000)/1000}}
