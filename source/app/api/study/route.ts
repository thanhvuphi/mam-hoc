import {semesterPaper} from "../../../lib/semester";
import {getChatGPTUser} from "../../chatgpt-auth";
import {getDb} from "../../../db";
import {learners,attempts} from "../../../db/schema";
import {eq,desc} from "drizzle-orm";
import {papers,gradePaper,itemsOf} from "../../../lib/exams";
import {lookupExercise} from "../../../lib/exercises";
import bank from "../../../db/bank.json";
export const dynamic="force-dynamic";
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"private, no-store"}});
export async function GET(){
 const u=await getChatGPTUser();if(!u)return json({signed:false,records:[]});
 const db=getDb(),profile=await db.select().from(learners).where(eq(learners.owner,u.userId)).get();
 const rows=await db.select().from(attempts).where(eq(attempts.owner,u.userId)).orderBy(desc(attempts.created));
 return json({signed:true,profile:profile?{name:profile.name,grade:profile.grade}:null,records:rows.map(r=>JSON.parse(r.payload))});
}
export async function POST(req:Request){
 const u=await getChatGPTUser();if(!u)return json({error:"Cần đăng nhập."},401);
 if(req.headers.get("origin") && req.headers.get("origin")!==new URL(req.url).origin)return json({},403);
 const b=await req.json().catch(()=>null) as {action?:string,name?:string,grade:number,key:string,picks:number[],id:string,answers:unknown,working:unknown}|null;if(!b)return json({},400);
 const db=getDb();
 if(b.action==="profile"){
 const name=typeof b.name==="string"?b.name.trim():"";if(!name||name.length>32||![1,2,3,4,5].includes(b.grade))return json({},400);
 await db.insert(learners).values({owner:u.userId,name,grade:b.grade}).onConflictDoUpdate({target:learners.owner,set:{name,grade:b.grade}});return json({ok:true});
 }
 const profile=await db.select().from(learners).where(eq(learners.owner,u.userId)).get();
 if(!profile)return json({},403);
 if(b.action==="exam"){
   const paper=semesterPaper(b.key)??lookupExercise(b.key);
   if(!paper||typeof b.id!=="string"||!/^[-a-f0-9]{36}$/.test(b.id))return json({},400);
   const valid=(x:unknown,max:number):x is string[]=>Array.isArray(x)&&x.length===itemsOf(paper).length&&x.every(v=>typeof v==="string"&&v.length<=max);
   if(!valid(b.answers,500)||!valid(b.working,2000))return json({},400);
   const record=gradePaper(paper,b.id,b.answers,b.working),id=u.userId+":"+b.id;
   await db.insert(attempts).values({id,owner:u.userId,created:record.created,payload:JSON.stringify(record)}).onConflictDoNothing();
   const saved=await db.select().from(attempts).where(eq(attempts.id,id)).get();
   return json({record:JSON.parse(saved!.payload)});
 }
 const set=bank[b.key as keyof typeof bank];
 if(!Array.isArray(set)||!Array.isArray(b.picks)||set.length!==b.picks.length||!set.every((x,i)=>Number.isInteger(b.picks[i])&&b.picks[i]>=0&&b.picks[i]<x.options.length)||typeof b.id!=="string"||!/^[-a-f0-9]{36}$/.test(b.id))return json({},400);
 const created=Date.now(),record={id:b.id,key:b.key,created,picks:b.picks,questions:set,score:Math.round(100*set.filter((x,i)=>x.answer===b.picks[i]).length/set.length)/10};
 await db.insert(attempts).values({id:u.userId+":"+b.id,owner:u.userId,created,payload:JSON.stringify(record)}).onConflictDoNothing();
 return json({ok:true});
}
