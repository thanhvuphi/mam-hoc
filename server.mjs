import http from 'node:http';
import {randomBytes,scrypt,timingSafeEqual,createHash} from 'node:crypto';
import {promisify} from 'node:util';
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,readFileSync,statSync,createReadStream,existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {sets,semesterPaper,lookupExercise,itemsOf,gradePaper} from './grading.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)), pub=path.join(root,'public');
const data=process.env.DATA_DIR||path.join(root,'data');
mkdirSync(data,{recursive:true,mode:0o700});
const db=new DatabaseSync(path.join(data,'mam-hoc.sqlite'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY,salt TEXT,hash TEXT,profile TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,name TEXT,expires INTEGER);
CREATE TABLE IF NOT EXISTS results(name TEXT,id TEXT,record TEXT,PRIMARY KEY(name,id));
CREATE TABLE IF NOT EXISTS reviews(id TEXT PRIMARY KEY,status TEXT,note TEXT);`);
const run=(sql,...args)=>db.prepare(sql).run(...args),get=(sql,...args)=>db.prepare(sql).get(...args),all=(sql,...args)=>db.prepare(sql).all(...args);
db.exec('BEGIN');
for(const q of sets)run("INSERT OR IGNORE INTO reviews VALUES(?,'approved','')",q.id);
db.exec('COMMIT');
const validIds=new Set(sets.map(q=>q.id)), hash=x=>createHash('sha256').update(x).digest('hex'), derive=promisify(scrypt);
if(process.argv[2]==='admin'){
 const name=process.argv[3];if(!get('SELECT name FROM users WHERE name=?',name)){console.error('Hãy đăng ký tài khoản trước.');process.exit(1)}
 db.exec('CREATE TABLE IF NOT EXISTS admins(name TEXT PRIMARY KEY)');run('INSERT OR IGNORE INTO admins VALUES(?)',name);console.log('Đã cấp quyền duyệt.');process.exit();
}
db.exec('CREATE TABLE IF NOT EXISTS admins(name TEXT PRIMARY KEY)');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png'};
const attempts=new Map();
setInterval(()=>{const now=Date.now();for(const [k,v] of attempts)if(v.until<now)attempts.delete(k);run('DELETE FROM sessions WHERE expires<?',now)},600000).unref();
const home='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tài khoản Mầm Học</title><link rel="stylesheet" href="/app.css"><main style="max-width:400px;margin:8vh auto;padding:24px;background:white;border-radius:16px"><a href="/">← Mầm Học</a><h1>Tài khoản Mầm Học</h1><form method="post"><label>Tên đăng nhập (3–40 chữ cái Latin, số, dấu gạch hoặc dấu chấm)<input name="name" required pattern="[A-Za-z0-9._\\-]{3,40}"></label><p><label>Mật khẩu (ít nhất 8 ký tự)<input type="password" name="password" required minlength="8" maxlength="128"></label></p><button class="primary" name="mode" value="login">Đăng nhập</button> <button name="mode" value="register">Đăng ký</button></form>';
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost'),p=url.pathname;
 const send=(code,body,type='application/json')=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(type==='application/json'?JSON.stringify(body):body)};
 try{
 if(req.method==='POST' && (req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host))return send(403,{});
 const token=(req.headers.cookie||'').match(/(?:^|;\s*)mh_session=([a-f0-9]{64})(?:;|$)/)?.[1];
 const user=token&&get('SELECT users.* FROM users JOIN sessions USING(name) WHERE token=? AND expires>?',hash(token),Date.now());
 let body='';
 if(req.method==='POST')for await(const chunk of req){body+=chunk.toString('latin1');if(body.length>150000)return send(413,{})}
 body=Buffer.from(body,'latin1').toString('utf8');
 if(p==='/signin-with-chatgpt'){
 const page=(status,msg='')=>send(status,home+'<p role="status">'+msg+'</p></main></html>','text/html; charset=utf-8');
 if(req.method==='GET')return page(200);
 if(req.method!=='POST')return send(405,{});
 const form=new URLSearchParams(body),name=(form.get('name')||'').toLowerCase(),password=form.get('password')||'';
 if(!/^[a-z0-9._-]{3,40}$/.test(name)||password.length<8||password.length>128)return page(400,'Tên đăng nhập hoặc độ dài mật khẩu chưa hợp lệ.');
 const ip=req.socket.remoteAddress,now=Date.now();let bucket=attempts.get(ip);if(!bucket||bucket.until<now){bucket={n:0,until:now+60000};attempts.set(ip,bucket)}
 if(++bucket.n>100)return page(429,'Vui lòng thử lại sau một phút.');
 const row=get('SELECT * FROM users WHERE name=?',name),register=form.get('mode')==='register',salt=row?.salt||randomBytes(16).toString('hex'),key=await derive(password,salt,64);
 if(register){if(row||!run('INSERT OR IGNORE INTO users VALUES(?,?,?,NULL)',name,salt,key.toString('hex')).changes)return page(409,'Tên đăng nhập đã được sử dụng.')}
 else if(!row||!timingSafeEqual(key,Buffer.from(row.hash,'hex')))return page(401,'Tên đăng nhập hoặc mật khẩu chưa đúng.');
 const t=randomBytes(32).toString('hex');run('INSERT INTO sessions VALUES(?,?,?)',hash(t),name,now+2592000000);
 res.writeHead(303,{Location:'/','Set-Cookie':'mh_session='+t+'; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000'+(process.env.COOKIE_SECURE==='1'?'; Secure':'')});return res.end();
 }
 if(p==='/signout-with-chatgpt'){if(token)run('DELETE FROM sessions WHERE token=?',hash(token));res.writeHead(303,{Location:'/','Set-Cookie':'mh_session=; Path=/; HttpOnly; Max-Age=0'});return res.end()}
 if(p==='/api/reviews'){
 const admin=!!(user&&get('SELECT name FROM admins WHERE name=?',user.name));
 if(req.method==='GET')return send(200,{canReview:admin,rows:all(admin?'SELECT * FROM reviews':"SELECT id,status,'' AS note FROM reviews")});
 if(req.method!=='POST'||!admin)return send(403,{});
 const b=JSON.parse(body);if(!validIds.has(b.id)||!['approved','revise','pending'].includes(b.status)||typeof b.note!=='string'||b.note.length>1200)return send(400,{});
 run('UPDATE reviews SET status=?,note=? WHERE id=?',b.status,b.note,b.id);return send(200,{ok:true});
 }
 if(p==='/api/study'){
 if(req.method==='GET')return send(200,{signed:!!user,profile:user?.profile?JSON.parse(user.profile):null,records:user?all('SELECT record FROM results WHERE name=? ORDER BY rowid DESC',user.name).map(x=>JSON.parse(x.record)):[]});
 if(!user||req.method!=='POST')return send(401,{});
 const b=JSON.parse(body);
 if(b.action==='profile'&&typeof b.name==='string'&&b.name.trim()&&b.name.length<=32&&[1,2,3,4,5].includes(b.grade)){run('UPDATE users SET profile=? WHERE name=?',JSON.stringify({name:b.name.trim(),grade:b.grade}),user.name);return send(200,{ok:true})}
 if(b.action!=='exam'||!user.profile||typeof b.key!=='string'||!/^[-a-f0-9]{36}$/.test(b.id))return send(400,{});
 const paper=semesterPaper(b.key)||lookupExercise(b.key);if(!paper)return send(400,{});
 const valid=(v,max)=>Array.isArray(v)&&v.length===itemsOf(paper).length&&v.every(x=>typeof x==='string'&&x.length<=max);
 if(!valid(b.answers,500)||!valid(b.working,2000))return send(400,{});
 const record=gradePaper(paper,b.id,b.answers,b.working);
 run('INSERT OR IGNORE INTO results VALUES(?,?,?)',user.name,b.id,JSON.stringify(record));
 return send(200,{record:JSON.parse(get('SELECT record FROM results WHERE name=? AND id=?',user.name,b.id).record)});
 }
 if(!['GET','HEAD'].includes(req.method))return send(405,{});
 const file=path.resolve(pub,'.'+decodeURIComponent(p==='/'?'/index.html':p));
 if(!file.startsWith(pub+path.sep)||!existsSync(file)||!statSync(file).isFile())return send(404,{});
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
 }catch(e){return send(e instanceof SyntaxError?400:500,{error:'Không thể xử lý yêu cầu.'})}
}).listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1');
