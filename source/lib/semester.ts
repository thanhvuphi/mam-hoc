import recipes from "../db/semester-sets.json";
import questions from "../db/exercises.json";
import {papers,type Paper,type Item} from "./exams";
import type {Exercise,Subject} from "./exercises";
const bank=questions as Exercise[];
const names={math:"Toán",vi:"Tiếng Việt",en:"Tiếng Anh"};
type Ref=[number,string[]|null];
const plans=new Map(recipes as [string,Ref[][]][]);
const originals=new Map(papers.map(p=>[p.id,p]));
export const sets=[...plans.keys()].map(id=>{const [g,t,s,n]=id.split("-"),subject=s as Subject;
return {id,grade:+g,term:+t,subject,topic:"Cuối học kì "+t,lesson:"Thang điểm 10",prompt:"Đề "+n+" · "+names[subject]+" lớp "+g+" · Học kì "+t};});
export type SetInfo=typeof sets[number];
function gradeFiveWritten(n:number):Item[]{
 const f=(v:number)=>Number(v.toFixed(4)).toLocaleString("vi-VN",{useGrouping:false,maximumFractionDigits:4});
 const a=23+n/10,b=4+n/100,k=12+n,side=8+n,ht=4+n%7,packs=10+n,left=6+n%5,weight=1.5+n%3, digit=n%10;
 const items:Item[]=[];
 function add(label:string,points:number,prompt:string,value:number,why:string,unit?:string,level="M2"){
 items.push({label,points,prompt,answer:f(value),why,unit,level});}
 add("Bài 1a",.5,"Đặt tính rồi tính: "+f(a)+" + "+f(b),a+b,"Đặt thẳng cột các dấu phẩy, cộng từ phải sang trái. Kết quả: "+f(a+b),undefined,"M1");
 add("Bài 1b",.5,"Đặt tính rồi tính: "+f(a)+" − "+f(b),a-b,"Viết thêm số 0 ở phần thập phân cho thẳng hàng rồi trừ: "+f(a-b),undefined,"M1");
 add("Bài 1c",.5,"Tính: "+f(k/10)+" × 2,5",k/10*2.5,"Nhân "+k+" với 25 rồi chia 100, được "+f(k*.25),undefined,"M1");
 add("Bài 1d",.5,"Tính: "+f(k*.6)+" : 0,6",k,"Nhân cả số bị chia và số chia với 10, rồi lấy "+(k*6)+" chia 6.",undefined,"M1");
 add("Bài 2a",.5,"Đổi "+f(n/10)+" ha ra mét vuông.",n*1000,"Một héc-ta bằng 10 000 mét vuông.","m²");
 add("Bài 2b",.5,"Đổi "+(n*3)+" phút ra giờ.",n/20,"Lấy số phút chia cho 60.","giờ");
 const bags="Kho có "+f((packs+left)*weight)+" kg gạo. Mỗi túi chứa "+f(weight)+" kg.";
 add("Bài 3a",.75,bags+" Đã đóng "+packs+" túi. Tính khối lượng gạo còn lại.",left*weight,"Lấy tổng khối lượng trừ "+packs+" × "+f(weight)+" = "+f(packs*weight)+" kg.","kg");
 add("Bài 3b",.75,bags+" Sau khi đóng "+packs+" túi, phần còn lại đóng được thêm mấy túi?",left,"Lấy "+f(left*weight)+" chia "+f(weight)+", được "+left+" túi.","túi");
 add("Bài 4",1,"Một tấm bìa hình chữ nhật dài "+side+" cm, rộng "+ht+" cm. Cắt bỏ một tam giác có đáy 4 cm và chiều cao tương ứng 3 cm. Diện tích còn lại bằng bao nhiêu?",side*ht-6,"Lấy diện tích hình chữ nhật trừ diện tích tam giác: "+side+" × "+ht+" − 4 × 3 : 2 = "+(side*ht-6)+".","cm²");
 add("Bài 5",.5,"Tìm chữ số a sao cho "+k+",a5 + 0,25 = "+f(k+digit/10+.30)+".",digit,"Lấy vế phải trừ 0,25 được "+k+","+digit+"5. Đọc chữ số hàng phần mười.",undefined,"M3");
 return items;
}
export function semesterPaper(id:string):Paper|undefined{
 const spec=plans.get(id);if(!spec)return undefined;
 const original=originals.get(id);if(original)return original;
 const [,t,s,n]=id.split("-");const math=s==="math";
 return {id,title:"Đề "+n,sections:spec.map((part,section)=>({title:section===0?"I. Trắc nghiệm":math?"II. Tự luận":"II. Trả lời ngắn và viết",items:section===1&&id.startsWith("5-1-math")?gradeFiveWritten(+n):part.map(([ix,extra],j):Item=>{
 const q=bank[ix],options=section===0?(extra||q.options):undefined;
 const labels=["Bài 1a","Bài 1b","Bài 2a","Bài 2b","Bài 3a","Bài 3b","Bài 4","Bài 5"];
 return {label:section===0?"Câu "+(j+1):part.length===8?labels[j]:"Bài "+(j+1),points:section===0?.5:part.length===8?[.5,.5,.5,.5,.75,.75,1,1.5][j]:[1,1,1,1.5,1.5][j],level:"",prompt:q.prompt,options,answer:options?String.fromCharCode(65+options.indexOf(q.answer)):q.answer,aliases:q.aliases,why:q.why};
 })}))};
}
