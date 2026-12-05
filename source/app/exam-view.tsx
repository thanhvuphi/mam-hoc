"use client";
import {useState} from "react";
import type {Paper, ExamRecord} from "../lib/exams";
import {matches,formatPoint,displayAnswer} from "../lib/exams";
import "./exam.css";
type Props={paper:Paper,record?:ExamRecord,learner:string,onBack:()=>void,onSubmit:(answers:string[],working:string[])=>void,busy:boolean,error:string};
export default function ExamView({paper,record,learner,onBack,onSubmit,busy,error}:Props){
  const [g,t,s]=paper.id.split("-");
  const subject=({math:"Toán",vi:"Tiếng Việt",en:"Tiếng Anh"} as Record<string,string>)[s];
  const single=paper.sections.length===1;
  const total=paper.sections.reduce((n,sec)=>n+sec.items.length,0);
  const empty=()=>Array<string>(total).fill("");
  const [answers,setAnswers]=useState<string[]>(empty),[working,setWorking]=useState<string[]>(empty),[confirm,setConfirm]=useState(false);
  const responses=record?.answers??answers, notes=record?.working??working;
  const count=responses.filter(v=>v.trim()).length;
  const edit=(i:number,v:string,isNote=false)=>{(isNote?setWorking:setAnswers)(a=>a.map((old,k)=>k===i?v:old));setConfirm(false)};
  const submit=()=>{if(count<total&&!confirm){setConfirm(true);return}onSubmit(answers,working)};
  let offset=0;
  return <div className="ex-page"><div className="ex-toolbar"><button className="back" onClick={onBack}>{record?"Về lịch sử":"Về kho bài tập"}</button><button className="outline" onClick={()=>window.print()}>{record?"In bài đã chấm":"In đề"}</button></div>
    <div className="ex-grid"><div className="ex-paper"><div className="ex-meta"><b>{paper.title}</b><span>Năm học 2026–2027</span></div>
      <h1>{single?"Bài tập":"Đề ôn tập cuối học kì "+(t==="1"?"I":"II")}</h1><h2 className="ex-subject">Môn {subject} · Lớp {g}</h2>
      <div className="ex-details"><span>Họ và tên <b>{learner||"........................"}</b></span><span>Lớp <b>{g}</b></span><span>Điểm <b>{record?formatPoint(record.score):"......"} / 10</b></span></div>
      {paper.note&&<p className="ex-note">{paper.note}</p>}
      {paper.sections.map((sec,j)=>{const start=offset;offset+=sec.items.length;
        const points=sec.items.reduce((sum,item)=>sum+item.points,0);
        const score=sec.items.reduce((sum,item,k)=>sum+(record&&matches(item,responses[start+k]||"")?item.points:0),0);
        return <section className="ex-section" key={j} id={"section-"+j}><div className="ex-heading"><h2>{sec.title}</h2><b>{record?formatPoint(score)+" / ":""}{formatPoint(points)} điểm</b></div><p className="ex-note">{sec.items.every(q=>q.options)?"Chọn một đáp án đúng cho mỗi câu.":"Nhập đáp án từng ý. Em có thể ghi thêm các bước giải để đối chiếu sau khi nộp."}</p>
        {sec.items.map((item,k)=>{const i=start+k,v=responses[i]||"",correct=record&&matches(item,v);return <fieldset className="ex-item" key={i} id={"answer-"+i}><legend><b>{item.label}</b><small>{item.level?item.level+" · ":""}{formatPoint(item.points)} điểm</small></legend><p className="ex-prompt">{item.prompt}</p>
          {item.figure&&<img className="ex-figure" src={item.figure} alt={"Hình minh họa cho "+item.label}/>}
          {item.options?<div className="ex-options">{item.options.map((o,n)=>{const code=String.fromCharCode(65+n);return <label className={v===code?"selected":""} key={code}><input type="radio" name={"opt"+i} disabled={!!record||busy} checked={v===code} onChange={()=>edit(i,code)}/><b>{code}.</b> {o}</label>})}</div>:<div className="ex-writing">{record?(notes[i]&&<p className="ex-prompt"><b>Cách làm của em</b><br/>{notes[i]}</p>):<><details><summary>Trình bày cách làm</summary><textarea aria-label={"Cách làm "+item.label} maxLength={1000} value={notes[i]||""} onChange={e=>edit(i,e.target.value,true)}/></details><label>Đáp án <input aria-label={"Đáp án "+item.label} maxLength={300} value={v} disabled={busy} onChange={e=>edit(i,e.target.value)}/> {item.unit}</label></>}</div>}
          {record&&<div className={"ex-review "+(correct?"right":"wrong")}><b>{correct?"Đúng":v?"Chưa đúng":"Bỏ trống"} · {formatPoint(correct?item.points:0)}/{formatPoint(item.points)} điểm</b><p>Em trả lời: {v?displayAnswer(item,v):"Chưa trả lời"}</p><p>Đáp án: <b>{displayAnswer(item,item.answer)}</b></p><p>{item.why}</p></div>}</fieldset>})}</section>})}
      <div className="ex-submit">{error&&<p role="alert">{error}</p>}{confirm&&<p role="alert">Còn {total-count} ý chưa trả lời. Các ý bỏ trống nhận 0 điểm.</p>}{confirm&&<button className="outline" onClick={()=>{setConfirm(false);document.getElementById("answer-"+responses.findIndex(v=>!v.trim()))?.scrollIntoView({block:"center"})}}>Làm tiếp</button>} <button className="primary" disabled={busy} onClick={record?onBack:submit}>{record?"Về lịch sử":busy?"Đang lưu…":confirm?"Xác nhận nộp bài":"Nộp bài"}</button></div>
    </div><aside className="ex-summary"><strong>{record?"Kết quả bài làm":"Bài làm của em"}</strong><b>{record?formatPoint(record.score)+"/10":count+" / "+total}</b><span>{record?"điểm luyện tập":"ý đã trả lời"}</span><progress value={record?record.score:count} max={record?10:total}/>{paper.sections.map((sec,i)=><a key={i} href={"#section-"+i}>{sec.title}</a>)}<p>Điểm tự động tính theo đáp án từng ý. Phần trình bày cách làm để em và phụ huynh xem lại.</p></aside></div>
  </div>
}
