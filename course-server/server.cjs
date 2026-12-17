// Relais de course SIO-Wengine. Les salons et les temps vivent en mémoire.
const http=require('node:http'),crypto=require('node:crypto'),{WebSocketServer}=require('ws');
const server=http.createServer((req,res)=>{res.setHeader('content-type','text/plain; charset=utf-8');res.end('SIO-Wengine · Relais de course 4.4')});
const wss=new WebSocketServer({server,maxPayload:4096,perMessageDeflate:false}),rooms=new Map();
const send=(c,p)=>{if(c.readyState===1&&c.bufferedAmount<200000)c.send(JSON.stringify(p))};
function broadcast(r,p,except){for(const c of r.players.values())if(c!==except)send(c,p)}
function scores(r){
 const rows=[...r.players.values()].map(c=>({name:c.name,slot:c.slot,time:c.time}));
 broadcast(r,{op:'list',rows,best:[...r.best].map(([name,time])=>({name,time})).sort((a,b)=>a.time-b.time)})
}
const num=(n,a,b)=>Number.isFinite(n)&&n>=a&&n<=b;
function roomCode(){let s;do{s=crypto.randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(s));return s}
wss.on('connection',c=>{
 c.alive=true;c.on('pong',()=>c.alive=true);c.on('error',()=>{});
 let r,frequency=0,stamp=Date.now();
 const guard=setTimeout(()=>c.close(1008,'Salon requis'),12000);
 const reject=why=>c.close(1008,why);
 c.on('message',(buf,binary)=>{
  if(binary||c.readyState!==1)return;
  if(Date.now()-stamp>=1000){frequency=0;stamp=Date.now()}
  if(++frequency>65)return reject('Trop de messages');
  try{
   const p=JSON.parse(buf.toString());
   if(!r){
    const name=String(p.name||'').trim().replace(/\s+/g,' ').slice(0,20);
    if(p.op!=='join'||!name||typeof p.track!=='string'||p.track.length>180||!Number.isInteger(p.max)||!num(p.max,1,20)||!num(p.wait,0,1800))return reject('Données incorrectes');
    let room;
    if(p.host===true){
     if(rooms.size>=200)return reject('Serveur complet');
     const code=roomCode();room={code,track:p.track,max:p.max,wait:p.wait,players:new Map(),best:new Map(),started:false};rooms.set(code,room)
    }else room=rooms.get(p.code);
    if(!room||room.track!==p.track)return reject('Code ou parcours incorrect');
    if(room.started)return reject('Course déjà lancée');
    if(room.players.size>=room.max)return reject('Grille complète');
    if([...room.players.values()].some(t=>t.name.toLowerCase()===name.toLowerCase()))return reject('Pseudo déjà pris');
    clearTimeout(guard);r=room;let id=0;while(r.players.has(id))id++;
    c.slot=id;c.name=name;c.time=null;r.players.set(id,c);
    send(c,{op:'seat',slot:id,code:r.code});scores(r);return
   }
   if(p.op==='start'&&c.slot===0&&!r.started){
    r.started=true;
    const wait=Math.round(r.wait*1000)+650;r.start=performance.now()+wait;
    broadcast(r,{op:'start',wait});return
   }
   if(!r.started)return;
   if(p.op==='position'&&Array.isArray(p.xyz)&&p.xyz.length===3&&p.xyz.every(v=>num(v,-1e5,1e5))&&num(p.yaw,-1e6,1e6)){
    broadcast(r,{op:'position',slot:c.slot,xyz:p.xyz,yaw:p.yaw},c)
   }
   if(p.op==='finish'&&c.time===null&&performance.now()>=r.start){
    c.time=Math.round(performance.now()-r.start)/1000;
    r.best.set(c.name,Math.min(r.best.get(c.name)??Infinity,c.time));
    send(c,{op:'finish',time:c.time});scores(r)
   }
  }catch{reject('Format incorrect')}
 });
 c.on('close',()=>{
  clearTimeout(guard);if(!r)return;
  r.players.delete(c.slot);
  if(!c.slot&&!r.started){rooms.delete(r.code);for(const t of r.players.values())t.close(1000,'Hôte parti')}
  else if(!r.players.size)rooms.delete(r.code);else scores(r)
 })
});
setInterval(()=>{for(const c of wss.clients){if(!c.alive)c.terminate();else{c.alive=false;c.ping()}}},25000).unref();
server.listen(Number(process.env.PORT)||3033,process.env.HOST||'127.0.0.1',()=>console.log('Relais actif sur le port '+server.address().port));
