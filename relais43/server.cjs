'use strict';
const {WebSocketServer}=require('ws'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(process.env.SIO_DATA||'./sio-data'),users=process.env.SIO_USERS?JSON.parse(fs.readFileSync(process.env.SIO_USERS,'utf8')):{};
const allowed=(process.env.SIO_ORIGINS||'http://localhost:3000,http://127.0.0.1:3000').split(',');
const wss=new WebSocketServer({host:process.env.SIO_HOST||'127.0.0.1',port:Number(process.env.PORT||8787),maxPayload:64*1024*1024});
const rooms=new Map(),send=(c,p)=>{if(c.readyState===1)c.send(JSON.stringify(p));};
const valid=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,48}$/.test(s);
function login(name,secret){
 if(!valid(name)||!Object.hasOwn(users,name)||typeof secret!=='string')return false;
 const a=crypto.createHash('sha256').update(secret).digest(),b=Buffer.from(users[name],'hex');
 return b.length===32&&crypto.timingSafeEqual(a,b);
}
function vault(c,p){
 if(!c.account)return;
 const dir=path.join(root,p.catalog?'_catalogue':'personnel',p.catalog?'modeles':c.account);
 fs.mkdirSync(dir,{recursive:true,mode:0o700});
 if(p.type==='save'&&valid(p.name)&&typeof p.data==='string'){
  const file=path.join(dir,(p.catalog?c.account+'--':'')+p.name+'.json');
  const value=JSON.parse(p.data);if(value.format!=='wengine-project')return;
  fs.writeFileSync(file+'.tmp',p.data,{mode:0o600});fs.renameSync(file+'.tmp',file);
 }else if(p.type==='read'&&typeof p.name==='string'&&/^[a-zA-Z0-9_-]{1,98}$/.test(p.name)){
  const file=path.join(dir,p.name+'.json');if(fs.existsSync(file))send(c,{type:'file',data:fs.readFileSync(file,'utf8')});
  return;
 }
 send(c,{type:'list',catalog:!!p.catalog,names:fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>n.slice(0,-5))});
}
wss.on('connection',(c,req)=>{
 if(!allowed.includes(req.headers.origin))return c.close(1008,'Origine non autorisée');
 c.on('error',()=>c.terminate());let room,slot,windowTime=0,count=0,stamp=0;
 const timeout=setTimeout(()=>c.close(1008,'Délai dépassé'),12000);
 const emit=(p,except)=>{for(const socket of room.members.values())if(socket!==except)send(socket,p);};
 const roster=()=>emit({type:'members',names:[...room.members].map(([id,x])=>[id,x.nickname])});
 c.on('message',raw=>{
  try{
   if(Date.now()>windowTime){count=0;windowTime=Date.now()+1000;}
   if(++count>65)return c.close(1008,'Trop de messages');
   const p=JSON.parse(raw);
   if(!room){
    if(p.type!=='join'||typeof p.room!=='string'||!/^[a-f0-9]{32}$/.test(p.room))return c.close(1008,'Code incorrect');
    const auth=login(p.account,p.secret);
    if(Object.keys(users).length&&!auth)return c.close(1008,'Compte requis ou clé incorrecte');
    if(auth)c.account=p.account;
    const existing=rooms.get(p.room);
    if(p.host&&existing||!p.host&&!existing)return c.close(1008,'Salon indisponible');
    if(existing&&(existing.next>62||existing.members.size>=16))return c.close(1008,'Salon complet');
    clearTimeout(timeout);
    room=existing||{id:p.room,members:new Map(),next:0,edit:p.edit===true,clock:0};
    slot=room.next++;rooms.set(p.room,room);room.members.set(slot,c);
    c.nickname=String(c.account||p.nickname||'Créateur').slice(0,32);
    send(c,{type:'welcome',slot,edit:room.edit,account:c.account});
    if(slot)send(room.members.get(0),{type:'sync',to:slot});
    roster();return;
   }
   if(['read','save','list'].includes(p.type))return vault(c,p);
   if(p.type==='state'&&slot===0&&room.members.has(p.to))send(room.members.get(p.to),{type:'state',data:p.data,clock:room.clock});
   if(p.type==='changes'&&(!slot||room.edit)&&Array.isArray(p.changes)&&Number.isSafeInteger(p.stamp?.[0])&&p.stamp[0]>stamp&&p.stamp[0]<room.clock+1000){
    stamp=p.stamp[0];room.clock=Math.max(stamp,room.clock);emit({type:'changes',stamp:[stamp,slot],changes:p.changes},c);
   }
   if(p.type==='chat')emit({type:'chat',name:c.nickname,text:String(p.text).slice(0,400)});
   if(p.type==='point'&&Array.isArray(p.xyz)&&p.xyz.length===3&&p.xyz.every(v=>Number.isFinite(v)&&Math.abs(v)<1e6))emit({type:'point',slot,xyz:p.xyz,playing:!!p.playing},c);
  }catch{c.close(1008,'Message incorrect');}
 });
 c.on('close',()=>{
  clearTimeout(timeout);if(!room)return;room.members.delete(slot);
  if(!slot){rooms.delete(room.id);for(const socket of room.members.values())socket.close(1000,'Hôte parti');}
  else roster();
 });
});
wss.on('listening',()=>console.log('SIO équipe',wss.address()));
