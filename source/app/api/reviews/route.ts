import {getChatGPTUser} from "../../chatgpt-auth";
import {getDb} from "../../../db";
import {reviews} from "../../../db/schema";
import {sets as exercises} from "../../../lib/semester";
export const dynamic="force-dynamic";
const json=(x:unknown,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"private, no-store"}});
async function canReview(){const user=await getChatGPTUser();if(!user)return false;
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(user.email.toLowerCase().trim()));
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("")==="b91ddeb21cbb8f3664bf99d6ff2a586a042bd0b8d7f4ca2324441dc3a7d6d3c7";
}
export async function GET(){if(!await canReview())return json({canReview:false,rows:await getDb().select({id:reviews.id,status:reviews.status}).from(reviews)});return json({canReview:true,rows:await getDb().select().from(reviews)});}
export async function POST(req:Request){if(!await canReview() || req.headers.get("sec-fetch-site")==="cross-site")return json({},403);
 const b=await req.json().catch(()=>null) as {id:string,status:string,note:string}|null;
 if(!b||!exercises.some(q=>q.id===b.id)||!["pending","approved","revise"].includes(b.status)||typeof b.note!=="string"||b.note.length>1200)return json({},400);
 await getDb().insert(reviews).values({id:b.id,status:b.status,note:b.note}).onConflictDoUpdate({target:reviews.id,set:{status:b.status,note:b.note}});return json({ok:true});
}
