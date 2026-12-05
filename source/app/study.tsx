"use client";
import {semesterPaper} from "../lib/semester";
import {useEffect,useState} from "react";
import {LayoutDashboard,BookOpen,History,UserRound,ChevronDown,Sun,Sparkles,Play,LibraryBig,Layers,BookMarked,Clock,FileText,ClipboardList,Star,X,Check,Trophy,ChevronLeft,GraduationCap,Menu} from "lucide-react";
import Catalog from "./catalog";
import {lookupExercise} from "../lib/exercises";
import ExamView from "./exam-view";
import {papers,gradePaper,formatPoint,type ExamRecord,type Paper} from "../lib/exams";
type Sub="math"|"vi"|"en";
type Q={q:string,options:string[],answer:number,why:string};
type Legacy={id:string,key:string,created:number,questions:Q[],picks:number[],score:number};
type Result=Legacy|ExamRecord;
const isExam=(r:Result):r is ExamRecord=>"version" in r&&r.version===2;
type AccountData={signed:boolean,profile:{name:string,grade:number}|null,records:Result[]};
const labels={math:"Toán",vi:"Tiếng Việt",en:"Tiếng Anh"};
const descs={math:"Con số và phép tính",vi:"Đọc hiểu và từ ngữ",en:"Từ vựng và mẫu câu"};
const subjectKeys=Object.keys(labels) as Sub[];
const tabs=["Góc học tập","Đề mẫu","Lịch sử","Kho đề kiểm tra"];
const numbers=[1,2,3,4,5];
const papersFor=(key:string)=>papers.filter(p=>p.id.startsWith(key+"-"));
const meta=(key:string)=>{const [g,t,s]=key.split("-");return {g,t,s:s as Sub}};
function getGuest():Result[]{try{return JSON.parse(localStorage.getItem("mam-guest")||"[]")}catch{return []}}
export default function Dashboard(){
 const [tab,setTab]=useState(3),[grade,G]=useState(1),[term,T]=useState(1),[sub,S]=useState<Sub|"all">("all"),[records,R]=useState<Result[]>([]),[signed,Signed]=useState(false),[profile,P]=useState<{name:string,grade:number}|null>(null),[modal,M]=useState(""),[name,N]=useState(""),[pg,PG]=useState(1),[error,E]=useState(""),[busy,B]=useState(false),[quiz,K]=useState(""),[attempt,ID]=useState(""),[result,V]=useState<Result|null>(null),[ready,Ready]=useState(false);
 useEffect(()=>{R(getGuest());fetch("/api/study").then(async r=>{if(!r.ok)throw Error();const d=await r.json() as AccountData;Signed(d.signed);if(d.profile){P(d.profile);G(d.profile.grade);R(d.records)}}).catch(()=>E("Chưa kết nối được tài khoản. Em vẫn có thể luyện tập trên thiết bị này.")).finally(()=>Ready(true))},[]);
 const scroll=()=>window.scrollTo({top:0,behavior:"smooth"});
 const navigate=(n:number)=>{setTab(n);K("");V(null);M("");scroll()};
 const nav=(n:number)=>{if(quiz){M("leave"+n);return}navigate(n)};
 const start=(p:Paper)=>{K(p.id);ID(crypto.randomUUID());V(null);E("");scroll()};
 const openProfile=()=>{N(profile?.name||"");PG(profile?.grade||grade);M("profile");E("")};
 async function saveProfile(e:React.FormEvent){e.preventDefault();if(!name.trim()||busy)return;B(true);E("");try{const r=await fetch("/api/study",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"profile",name,grade:pg})});if(!r.ok)throw Error();const data=await (await fetch("/api/study")).json() as AccountData;if(!data.profile)throw Error();P(data.profile);R(data.records);G(pg);M("")}catch{E("Chưa lưu được hồ sơ. Hãy thử lại.")}finally{B(false)}}
 const selected=quiz?(semesterPaper(quiz)??lookupExercise(quiz)):undefined;
 async function submitExam(answers:string[],working:string[]){
   if(!selected||busy)return;B(true);E("");
   try{
     let record=gradePaper(selected,attempt,answers,working);
     if(profile){const res=await fetch("/api/study",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"exam",id:attempt,key:quiz,answers,working})});
       if(!res.ok)throw Error();record=((await res.json()) as {record:ExamRecord}).record;}
     const updated=[record,...records.filter(r=>r.id!==record.id)];
     if(!profile)localStorage.setItem("mam-guest",JSON.stringify(updated));
     R(updated);K("");V(record);scroll();
   }catch{E("Chưa lưu được bài. Em hãy thử nộp lại.")}finally{B(false)}
 }
 const filters=<div className="filters"><label><GraduationCap/><select aria-label="Chọn lớp" value={grade} onChange={e=>G(+e.target.value)}>{numbers.map(n=><option key={n} value={n}>Lớp {n}</option>)}</select><ChevronDown/></label><label><BookMarked/><select aria-label="Chọn học kì" value={term} onChange={e=>T(+e.target.value)}>{[1,2].map(n=><option key={n} value={n}>Học kì {n}</option>)}</select><ChevronDown/></label></div>;
 const list=(all:boolean)=><div className="tests">{subjectKeys.filter(s=>!all||sub==="all"||sub===s).flatMap(s=>{
 const choices=papersFor(grade+"-"+term+"-"+s);return (all?choices:choices.slice(0,1)).map(p=><div className={"row "+s} key={p.id}><span className="rowicon"><FileText/></span><div className="rowtext"><strong>{p.title} · {labels[s]} lớp {grade}</strong><small>Cuối học kì {term}<i/> 2 phần · 10 điểm</small></div><button className="outline" onClick={()=>start(p)}>Làm bài</button></div>);})}</div>;
 return <><header><div className="headerinner"><button className="brand" onClick={()=>nav(3)}><img src="/mark.svg" alt=""/>Mầm Học</button><nav aria-label="Điều hướng">{tabs.map((x,n)=>{const Icon=[LayoutDashboard,BookOpen,History,LibraryBig][n];return <button key={x} className={tab===n?"active":""} onClick={()=>nav(n)}><Icon/>{x}</button>})}</nav><button disabled={!ready} className="account" onClick={openProfile}><UserRound/>{profile?.name||"Tài khoản"}</button></div></header>
 <main>{tab===3&&!quiz&&!result&&<Catalog onPractice={start}/>}
 {!quiz&&!result&&tab!==3&&<><div className="intro"><div><div className="kicker"><span className="miniline"/> TIỂU HỌC · LỚP 1–5</div><h1>{tabs[tab]}</h1><p>{["Chọn môn học yêu thích và bắt đầu luyện tập nhé!","Chọn lớp, học kì và môn em muốn ôn tập.","Xem lại điểm số, đáp án và lời giải của từng bài."][tab]}</p></div>{tab!==2&&filters}</div>
 {tab===0&&<><section className="hero"><div className="herocopy"><span className="herotag"><Sparkles/> HỌC KÌ {term} · LỚP {grade}</span><h2>Học điều mới,<br/>giỏi hơn mỗi ngày!</h2><button onClick={()=>{S("all");navigate(1)}}><Play fill="currentColor"/> Bắt đầu luyện tập</button></div><img src="/hero.svg" alt="Bạn sao vàng ngồi trên chồng sách"/></section>
 <section><div className="sectitle"><h2>Môn học của em</h2><span className="muted">3 môn học</span></div><div className="subjects">{subjectKeys.map((s,i)=><button className={"subject "+s} key={s} onClick={()=>{S(s);navigate(1)}}><div><small>{papersFor(grade+"-"+term+"-"+s).length} ĐỀ ÔN TẬP</small><h3>{labels[s]}</h3><p>{descs[s]}</p></div><img src={"/"+s+".svg"} alt=""/></button>)}</div></section>
 <section><button className="collection" onClick={()=>{G(5);T(1);S("math");navigate(1)}}><LibraryBig/><span><strong>Bộ 10 đề cuối học kì 1 · Toán lớp 5</strong><small>Năm học 2026–2027 · Trắc nghiệm và tự luận</small></span><BookOpen/></button><div className="sectitle"><h2>Đề ôn tập gợi ý</h2><button className="link" onClick={()=>{S("all");navigate(1)}}>Xem tất cả</button></div>{list(false)}</section></>}
 {tab===1&&<section className="library"><div className="chips">{(["all",...subjectKeys] as const).map(s=><button key={s} className={s===sub?"sel":""} onClick={()=>S(s)}>{s==="all"?"Tất cả":labels[s]}</button>)}</div>{list(true)}<p className="note">Bộ 10 đề Toán lớp 5 học kì 1 được chuyển thể từ tài liệu ôn tập năm học 2026–2027. Các đề còn lại được biên soạn theo định hướng Chương trình GDPT 2018. Phân bổ học kì mang tính tham khảo và có thể khác kế hoạch của trường. Tiếng Anh lớp 1–2 tập trung vào làm quen với ngôn ngữ. <a href="https://moet.gov.vn/content/tintuc/Lists/News/Attachments/8421/chuong-trinh-tong-the-ctgdpt-2018.pdf" target="_blank" rel="noreferrer">Xem khung chương trình của Bộ GDĐT</a>.</p></section>}
 {tab===2&&<section>{!profile&&<p className="note">Lịch sử luyện tập của khách được lưu trên trình duyệt này.</p>}{records.length===0?<div className="empty"><ClipboardList/><h2>Em chưa làm bài nào</h2><p>Hãy chọn một môn học để bắt đầu bài đầu tiên.</p><button className="primary" onClick={()=>navigate(1)}>Chọn bài luyện tập</button></div>:<div className="tests">{records.map(r=>{const {g,t,s}=meta(r.key);return <div key={r.id} className={"row "+s}><span className="rowicon"><Check/></span><div className="rowtext"><strong>{isExam(r)?r.paper.title+" · ":""}{labels[s]} · Lớp {g} · Học kì {t}</strong><small>{new Date(r.created).toLocaleString("vi-VN")}</small></div><b>{formatPoint(r.score)}/10</b><button className="outline" onClick={()=>{V(r);scroll()}}>Xem lại</button></div>})}</div>}</section>}</>}
 {selected&&<ExamView key={attempt} paper={selected} learner={profile?.name||""} onBack={()=>M("leave"+(tab===3?"3":"1"))} onSubmit={submitExam} busy={busy} error={error}/>}
 {result&&isExam(result)&&<ExamView key={result.id+"-review"} paper={result.paper} record={result} learner={profile?.name||""} onBack={()=>navigate(2)} onSubmit={()=>{}} busy={false} error=""/>}
 {result&&!isExam(result)&&<section className="work"><button className="back" onClick={()=>navigate(2)}><ChevronLeft/> Lịch sử</button><div className="paper"><div className="kicker"><Trophy/> KẾT QUẢ LUYỆN TẬP</div><h1>{result.score}/10 điểm</h1><p>{labels[meta(result.key).s]} · Lớp {meta(result.key).g} · Học kì {meta(result.key).t} · Đúng {result.questions.filter((q,i)=>q.answer===result.picks[i]).length}/{result.questions.length} câu</p>{result.questions.map((q,i)=><article key={i}><strong>Câu {i+1}. {q.q}</strong><div className={q.answer===result.picks[i]?"right":"wrong"}>{q.answer===result.picks[i]?"✓ Chính xác":"✕ Chưa đúng"} · Em chọn {q.options[result.picks[i]]}</div><b>Đáp án đúng: {q.options[q.answer]}</b><p>{q.why}</p></article>)}<button className="primary" onClick={()=>navigate(1)}>Chọn bài tiếp theo</button></div></section>}
 {error&&!modal&&!selected&&<p role="alert">{error}</p>}</main>
 {modal&&<div className="overlay"><div role="dialog" aria-modal="true" aria-label="Tuỳ chọn" className="dialog"><button aria-label="Đóng" className="close" onClick={()=>M("")}><X/></button>{modal==="profile"?<><div className="avatar"><UserRound/></div><h2>{profile?"Hồ sơ học tập":"Tạo hồ sơ học tập"}</h2>{signed?<form onSubmit={saveProfile}><label>Tên gọi của em<input required maxLength={32} value={name} onChange={e=>N(e.target.value)} placeholder="Nhập biệt danh"/></label><label>Lớp của em<select value={pg} onChange={e=>PG(+e.target.value)}>{numbers.map(n=><option key={n} value={n}>Lớp {n}</option>)}</select></label><button className="primary" disabled={busy}>Lưu hồ sơ</button><a href="/signout-with-chatgpt">Đăng xuất</a></form>:<><p>Phụ huynh đăng nhập bằng tài khoản Mầm Học để tạo hồ sơ cho bé và lưu kết quả qua nhiều thiết bị.</p><a className="primary" target="_top" href="/signin-with-chatgpt?return_to=%2F">Đăng nhập để tạo hồ sơ</a></>}{error&&<p role="alert">{error}</p>}</>:<><h2>Rời bài luyện tập?</h2><p>Các câu trả lời trong bài đang làm sẽ chưa được lưu.</p><div className="actions"><button className="outline" onClick={()=>navigate(Number(modal.slice(5)))}>Rời bài</button><button className="primary" onClick={()=>M("")}>Tiếp tục làm</button></div></>}</div></div>}</>
}
