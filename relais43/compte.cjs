const crypto=require('node:crypto'),fs=require('node:fs');
const file=process.env.SIO_USERS||'comptes.json',name=process.argv[2];
if(!name||!/^[a-zA-Z0-9_-]{1,48}$/.test(name))throw Error('Indique un nom simple de 1 à 48 caractères.');
const db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};
if(Object.hasOwn(db,name)||name==='__proto__')throw Error('Nom indisponible.');
const secret=crypto.randomBytes(24).toString('hex');
db[name]=crypto.createHash('sha256').update(secret).digest('hex');
fs.writeFileSync(file,JSON.stringify(db,null,2),{mode:0o600});
console.log('Clé privée de '+name+' à conserver hors du dépôt',secret);
