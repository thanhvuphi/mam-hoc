import data from "../db/exercises.json";
import type {Paper} from "./exams";
export type Subject="math"|"vi"|"en";
export type Exercise={id:string,subject:Subject,grade:number,term:number,topic:string,lesson:string,prompt:string,answer:string,why:string,options?:string[],aliases?:string[],source?:string};
export const exercises=data as Exercise[];
export const subjectLabel={math:"Toán",vi:"Tiếng Việt",en:"Tiếng Anh"};
export const exerciseKey=(q:Exercise)=>[q.grade,q.term,q.subject,q.id].join("-");
export function toPaper(q:Exercise):Paper{
 const answer=q.options?String.fromCharCode(65+q.options.indexOf(q.answer)):q.answer;
 return {id:exerciseKey(q),title:q.id+" · "+q.topic,sections:[{title:q.lesson,items:[{label:"Bài tập",prompt:q.prompt,answer,options:q.options,why:q.why,aliases:q.aliases,points:10,level:""}]}]};
}
export function lookupExercise(key:string){const q=exercises.find(q=>exerciseKey(q)===key);return q?toPaper(q):undefined}
