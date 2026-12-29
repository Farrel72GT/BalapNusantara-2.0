// Balap Nusantara: mode developer, editor map, dan isi buatan developer
(function(){
if(!SB)return;
const css=document.createElement('style');css.textContent=`body.dev #chip::after{content:'🛠 DEV';margin-left:auto;background:#1c6fb0;border-radius:6px;padding:1px 6px;font-size:11px}
.dv{position:fixed;inset:0;z-index:13;background:#101622f5;color:#fff;display:none;flex-direction:column;align-items:center;gap:8px;padding:10px;box-sizing:border-box;overflow:auto;touch-action:pan-y;font-size:13px}.dv *{touch-action:pan-y}.dv>*{flex:none}.dv button,#eb button{margin:2px;padding:6px 10px;border-radius:6px;font-size:13px}.dv input{font-size:14px;padding:6px;text-align:center}
.pl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center;border-bottom:1px solid #345;padding:4px;width:100%;max-width:640px}.pl b{min-width:130px;text-align:left}.pl input{width:80px}
#eb{position:fixed;z-index:12;left:0;right:0;bottom:0;display:none;background:#0d1117e8;padding:4px;color:#fff;text-align:center;font-size:12px}#eb div{display:flex;overflow-x:auto;justify-content:safe center;touch-action:pan-x}#eb button{flex:none;touch-action:pan-x}#eb button.on{background:#188a3c!important}
#bnObjects{position:fixed;z-index:22;left:8px;right:8px;bottom:118px;max-height:46vh;overflow:auto;display:none;background:#111c2af5;border:2px solid #d5a24c;border-radius:12px;padding:9px;color:#fff;box-shadow:0 5px 24px #0009}
#bnObjects .bn-tabs{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}
#bnObjects .bn-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
#bnObjects button{min-height:38px;background:#24577b;color:#fff;border:1px solid #72b8df}
#bnObjects button.on{background:#188a3c!important}
#eb button{white-space:nowrap}
body.ed #menu,body.ed #coin,body.ed #zm,body.ed #kat,body.ed #tm{display:none!important}#ban{position:fixed;inset:0;z-index:30;background:#300;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-size:20px}`;document.head.append(css);
const lay=()=>{const d=el('div',document.body);d.className='dv';return d},tb=(p,t,f)=>{const b=el('button',p,t);b.onclick=f;return b},inp=(p,ph,type)=>{const i=el('input',p);i.placeholder=ph;i.type=type||'text';i.onkeydown=e=>e.stopPropagation();return i};
let dev=false;const masukL=lay(),panel=lay();
// ----- masuk kode -----
el('h3',masukL,'🛠 Mode Developer');const kode=inp(masukL,'Masukkan kode minggu ini'),kmsg=el('small',masukL);
tb(masukL,'Aktifkan',async()=>{const{data,error}=await SB.rpc('dev_login',{kode:kode.value});if(error||data!='ok'){kmsg.textContent=error?error.message:data;return}kode.value='';masukL.style.display='none';await status();buka()});tb(masukL,'Batal',()=>masukL.style.display='none');
tb(pages[4][1],'🛠 Mode Developer',()=>{if(!user)return $('auth').style.display='flex';if(dev)return buka();kmsg.textContent='';masukL.style.display='flex'});
async function status(){if(!user)return;const{data}=await SB.rpc('status_saya');if(!data)return;
if(data.banned){const b=el('div',document.body,'Akun Anda diblokir oleh developer.');b.id='ban';state='menu';await SB.auth.signOut();return}
if(data.coins||data.keys){P.c=Math.max(0,P.c+data.coins);P.k=Math.max(0,P.k+data.keys);save();profile()}
dev=data.dev;document.body.classList.toggle('dev',dev);if(!dev){panel.style.display='none';if(map!=null)selesai()}}
// ----- panel -----
const kepala=el('div',panel),isi=el('div',panel);isi.style.width='100%';isi.style.display='flex';isi.style.flexDirection='column';isi.style.alignItems='center';
tb(kepala,'✏️ Editor / Buat map',()=>mulai());tb(kepala,'👥 Pemain',pemain);tb(kepala,'📦 Unggah .glb',()=>pilih('.glb',async(f,url)=>{const a=(K.aset||{daftar:[]});a.daftar.push({n:f.name.replace(/\.glb$/i,'').slice(0,20),url});await simpan('aset',a);alert_('Model tersimpan: '+f.name)}));
tb(kepala,'🧱 Tekstur foto tanah',()=>pilih('image/*',async(f,url)=>{if(!/^image\/(png|jpeg|webp)/i.test(f.type))return alert_('Gunakan PNG, JPG, atau WebP.');if(await simpan('terrainPhoto',url)){alert_('Photo texture tersimpan. Memuat ulang map…');if(map!==null)await muatMap(map)}}));tb(kepala,'Keluar mode developer',async()=>{await SB.rpc('dev_logout');status()});tb(kepala,'Tutup',()=>panel.style.display='none');
const note=el('b',panel),alert_=t=>{note.textContent=t;info2.textContent=t};
function buka(){panel.style.display='flex';note.textContent='';isi.textContent=''}
async function pemain(){isi.textContent='Memuat…';const{data,error}=await SB.rpc('dev_players');if(error){isi.textContent=error.message;return}isi.textContent='';
const baris=(judul,id,banned)=>{const r=el('div',isi);r.className='pl';el('b',r,judul);const c=inp(r,'± koin','number'),k=inp(r,'± kunci','number');tb(r,'Kirim',async()=>{const{error}=await SB.rpc('dev_grant',{target:id,coins:+c.value|0,keys:+k.value|0});alert_(error?error.message:'Terkirim. Masuk saat pemain online.');c.value=k.value=''});
if(id)tb(r,banned?'Buka banned':'Banned',async()=>{const{error}=await SB.rpc('dev_ban',{target:id,ban:!banned});alert_(error?error.message:'Berhasil');pemain()})};
baris('SEMUA PEMAIN',null);for(const p of data)baris(`${p.name} (${p.code}) · ${p.coins} koin · ${p.keys} kunci${p.banned?' · BANNED':''}`,p.id,p.banned)}
// ----- konten -----
let K={};const simpan=async(id,data)=>{const{error}=await SB.from('konten').upsert({id,data});if(error){alert_('Gagal: '+error.message);return false}K[id]=data;return true};
function pilih(tipe,lanjut){const f=document.createElement('input');f.type='file';f.accept=tipe;f.onchange=async()=>{const x=f.files[0];if(!x)return;alert_('Mengunggah…');const path=Date.now()+'-'+x.name.replace(/[^\w.]+/g,'_');const{error}=await SB.storage.from('aset').upload(path,x);if(error)return alert_('Gagal: '+error.message);lanjut(x,SB.storage.from('aset').getPublicUrl(path).data.publicUrl)};f.click()}
const cache={},model=url=>cache[url]||(cache[url]=fetch(url).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>new T.GLTFLoader().parse(b,'',g=>ok(g.scene),no))));
const BAWAAN=[['Pohon rindang','pohon'],['Kelapa','kelapa'],['Pisang','pisang'],['Cemara','cemara'],['Beringin','beringin'],['Gapura start','gapura'],['Rumah mewah','h1'],['Rumah teras','h2']];
const daftarModel=()=>[...BAWAAN,...((K.aset||{}).daftar||[]).map(a=>[a.n,a.url])];
function bahanDaun(warna){return materialDaunPBR(warna)}
function daun3D(lebar,panjang,warna,melengkung=0){
const verts=[],idx=[],seg=12;
for(let i=0;i<=seg;i++){
 const t=i/seg,w=Math.sin(Math.PI*t)*lebar*(.18+.82*Math.pow(Math.sin(Math.PI*t),.45));
 const y=panjang*t, z=melengkung*t*t;
 verts.push(-w,y,z,0,y+.10,z+.08,w,y,z);
 if(i<seg){const q=i*3;idx.push(q,q+1,q+3,q+1,q+4,q+3,q+1,q+2,q+4,q+2,q+5,q+4)}
}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();
const leaf=new T.Mesh(geo,bahanDaun(warna));leaf.castShadow=true;leaf.receiveShadow=true;return leaf
}
function pohonModel(jenis){
const g=new T.Group(),batangMat=mat(0x654329),hijau=[0x286b2d,0x347d32,0x438c38,0x4e963e,0x205d2a];
function batang(x,y,z,h,r1,r2,rot=0){const q=new T.Mesh(new T.CylinderGeometry(r1,r2,h,10),batangMat);q.position.set(x,y+h/2,z);q.rotation.z=rot;q.castShadow=true;g.add(q);return q}
function rantingDaun(x,y,z,ang,tilt,scale=1,color=0x347d32){const d=daun3D(.72*scale,3.8*scale,color,.25*scale);d.position.set(x,y,z);d.rotation.y=ang;d.rotation.x=tilt;g.add(d)}
if(jenis==='kelapa'){
 // Batang kelapa ramping dan sedikit melengkung, dengan pelepah panjang menjuntai.
 for(let i=0;i<7;i++){const y=i*1.05;const q=new T.Mesh(new T.CylinderGeometry(.24-i*.012,.31-i*.012,1.15,9),mat(i%2?0x795333:0x68452c));q.position.set(.10*Math.sin(i*.3),y+.58,0);q.rotation.z=.07;g.add(q)}
 for(let i=0;i<11;i++){
  const a=i*Math.PI*2/11, d=daun3D(.48,5.5,hijau[i%hijau.length],.5);
  d.position.set(0,7.1,0);d.rotation.y=a;d.rotation.x=1.02+(.12*Math.sin(a*2));g.add(d);
  // Leaflets along each frond create a recognizable feathered coconut crown.
  for(let j=1;j<=10;j++)for(const side of [-1,1]){
   const f=daun3D(.16,1.25,hijau[(i+j)%hijau.length],.12);
   f.position.set(Math.cos(a)*(.15+j*.08),7.05+j*.27,Math.sin(a)*(.15+j*.08));
   f.rotation.y=a+side*(.45+j*.035);f.rotation.x=1.1+j*.018;g.add(f)
  }
 }
 const nutMat=mat(0x80613a);
 for(let i=0;i<3;i++){const nut=new T.Mesh(new T.SphereGeometry(.38,10,8),nutMat);const a=i*2.1;nut.position.set(Math.cos(a)*.42,6.85,Math.sin(a)*.42);nut.scale.set(.85,1.15,.85);g.add(nut)}
}else if(jenis==='pisang'){
 // Broad overlapping banana leaves growing from a compact pseudostem.
 const stem=new T.Mesh(new T.CylinderGeometry(.42,.58,3.8,12),mat(0x6c8b3b));stem.position.y=1.9;g.add(stem);
 for(let i=0;i<12;i++){
  const a=i*Math.PI*2/12, d=daun3D(1.18,5.8,hijau[i%hijau.length],.42);
  d.position.set(0,3.1+Math.sin(i*1.4)*.28,0);d.rotation.y=a;d.rotation.x=.9+(.18*Math.sin(i));d.rotation.z=.12*Math.cos(a);g.add(d)
 }
}else if(jenis==='cemara'){
 batang(0,0,0,7,.22,.38);
 for(let i=0;i<7;i++){const y=1.2+i*.82,r=2.65-i*.29;
  const layer=new T.Mesh(new T.ConeGeometry(r,2.1,12,1),mat(i%2?0x285f2b:0x347b35));
  layer.position.y=y;layer.castShadow=true;g.add(layer)}
}else{
 // Rounded, irregular multi-cluster canopy rather than one geometric ball.
 batang(0,0,0,5.2,.42,.65);
 for(let i=0;i<5;i++){const q=new T.Mesh(new T.CylinderGeometry(.10,.22,2.2,7),batangMat);const a=i*1.25;q.position.set(Math.cos(a)*.9,3.8,Math.sin(a)*.9);q.rotation.z=(i-2)*.17;g.add(q)}
 for(let i=0;i<26;i++){const a=i*2.399,r=.85+(i%5)*.29;
  const geo=new T.IcosahedronGeometry(1.12+(i%3)*.16,2);
  const leaf=new T.Mesh(geo,materialDaunPBR(hijau[i%hijau.length]));
  leaf.position.set(Math.cos(a)*r,4.55+Math.sin(i*1.8)*1.18,Math.sin(a)*r);
  leaf.scale.set(1.05+(i%3)*.08,.78+(i%4)*.06,.96);leaf.rotation.set((i%5)*.13,a*.3,(i%7)*.09);
  leaf.castShadow=true;leaf.receiveShadow=true;g.add(leaf)}
}
return g
}
function gapuraModel(){
const g=new T.Group(),batu=mat(0x77736b),merah=mat(0xc92b22),putih=mat(0xf0e9d5);
function balok(x,y,z,sx,sy,sz,m){const q=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);q.position.set(x,y,z);q.castShadow=true;g.add(q)}
balok(-6,4,0,1.5,8,1.5,batu);balok(6,4,0,1.5,8,1.5,batu);balok(0,8,0,14,2,2,merah);balok(0,9.2,0,12,.35,2,putih);return g}
async function buat(o){
let g=new T.Group();const m=o.m;
if(['pohon','kelapa','pisang','cemara','beringin'].includes(m))g=pohonModel(m);
else if(m=='gapura')g=gapuraModel();
else{const src=m=='h1'||m=='h2'?G[m].scene:await model(m),c=src.clone(true),b=new T.Box3().setFromObject(c),sz=b.getSize(V(0,0,0)),k=(m=='h1'||m=='h2'?12:8)/Math.max(sz.x,sz.y,sz.z,.001);c.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);const w=new T.Group();w.add(c);w.scale.setScalar(k);g.add(w)}
g.position.set(o.x,0,o.z);g.rotation.y=o.r||0;g.scale.setScalar(o.s||1);scene.add(g);return g}

// ----- PBR terrain pipeline: albedo/photo + tangent-space normal + roughness -----
function petaDetailTanah(){
 const make=(kind)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),im=x.createImageData(512,512);
 let seed=918273;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let y=0;y<512;y++)for(let z=0;z<512;z++){
  const i=(y*512+z)*4,n=rand(),wave=(Math.sin(z*.11)+Math.sin(y*.075))*9;
  if(kind==='normal'){im.data[i]=128+Math.round((n-.5)*38+wave);im.data[i+1]=128+Math.round((rand()-.5)*34-wave*.55);im.data[i+2]=242+Math.round(rand()*13);im.data[i+3]=255}
  else{const v=178+Math.round(rand()*48);im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255}
 }
 x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(36,36);t.anisotropy=8;return t};
 return {normal:make('normal'),roughness:make('rough')}
}
const detailTanah=petaDetailTanah();
function materialTanah(){
 return new T.MeshStandardMaterial({color:0xffffff,roughness:.96,metalness:0,normalMap:detailTanah.normal,normalScale:new T.Vector2(.42,.42),roughnessMap:detailTanah.roughness});
}
function pasangPhotoTexture(meshTanah){
 const url=K.terrainPhoto;
 if(!url)return;
 const loader=new T.TextureLoader();
 loader.load(url,tex=>{
  if(!meshTanah||!meshTanah.material)return;
  tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(36,36);tex.anisotropy=8;
  meshTanah.material.map=tex;meshTanah.material.needsUpdate=true;
 },undefined,err=>console.warn('Photo texture tanah gagal dimuat:',err));
}
function materialDaunPBR(hex){
 return new T.MeshStandardMaterial({color:hex,roughness:.88,metalness:0,side:T.DoubleSide});
}

// ----- map buatan developer -----
function bangun(d){scene=new T.Scene();scene.background=C(0x9fd2f2);scene.fog=new T.Fog(C(0xbfe0f2),220,800);lights();water=null;SC=null;haz=[];N=600;
const cu=new T.CatmullRomCurve3(d.p.map(p=>V(p[0],0,p[1])),true,'centripetal');len=cu.getLength();N=Math.max(200,Math.round(len/1.4));S=[];for(let i=0;i<N;i++){const p=cu.getPointAt(i/N),t=cu.getTangentAt(i/N);S.push({p,t,n:V(t.z,0,-t.x)})}
const g=mesh(new T.PlaneGeometry(2000,2000),0xffffff,0,-.15,0,0,0);g.rotation.x=-1.5708;g.material=materialTanah();pasangPhotoTexture(g);ribbon(-11,11,-.02,()=>0xc9c2b4);ribbon(-8,8,.02,()=>0x44444a);for(const o of[-1,1])ribbon(8*o,9.2*o,.08,i=>(i/5|0)%2?0xd22222:0xf4f4f4);
const dm=soft();dust=[];for(let i=0;i<30;i++)dust.push(sprite(dm,0xffffff,0,0,-9,0,1,1))}
function tombolMap(){const grup=opt[2];(K.maps?K.maps.daftar:[]).forEach((d,j)=>{const i=d.i;if(MAPS[i])return;MAPS[i]={n:d.n,g:0x6a9c45,p:d.p};U['m'+i]=U.m0;const b=el('button',grup,d.n);b.className='map';b.style.backgroundImage=`url(${U.m0})`;b.onclick=()=>{sel.m=i;[...grup.children].forEach(c=>c.classList.toggle('on',c==b));best();lobby()}})}
const duniaAsli=world;world=function(){const d=K.maps&&K.maps.daftar.find(q=>q.i==sel.m);if(d)bangun(d);else duniaAsli();const jalur=K['jalur'+sel.m]||{jalan:[],sungai:[]};for(const jenis of ['jalan','sungai'])for(const points of jalur[jenis]||[]){const m=meshJalur(points,jenis);if(m)scene.add(m)}for(const o of((K['obj'+sel.m]||{}).daftar||[]))buat(o).catch(()=>{})};
// ----- musik per map -----
const AudioCtx=window.AudioContext||window.webkitAudioContext;
const audioCtx=AudioCtx?new AudioCtx():null,audioGain=audioCtx?audioCtx.createGain():null,audioCache=new Map();
if(audioGain)audioGain.connect(audioCtx.destination);
let audioSource=null,audioUrl=null,audioBusy=false,audioToken=0;
async function playMapMusic(url){
if(!audioCtx||!url||audioBusy)return;
audioBusy=true;const token=++audioToken;
try{
await audioCtx.resume();
let buffer=audioCache.get(url);
if(!buffer){const response=await fetch(url,{cache:'force-cache'});if(!response.ok)throw Error('Unduhan musik gagal ('+response.status+')');const bytes=await response.arrayBuffer();buffer=await audioCtx.decodeAudioData(bytes);audioCache.set(url,buffer)}
if(token!==audioToken)return;
if(audioSource){try{audioSource.stop()}catch(e){}audioSource.disconnect()}
const source=audioCtx.createBufferSource();source.buffer=buffer;source.loop=true;source.connect(audioGain);audioSource=source;audioUrl=url;
audioGain.gain.setTargetAtTime(Math.max(0,Math.min(1,+$('mv').value||0)),audioCtx.currentTime,.06);source.start(0);
}catch(error){console.error('BalapNusantara music:',error);alert_('Musik gagal dimuat: '+error.message)}
finally{audioBusy=false}}
function stopMapMusic(){audioToken++;if(audioSource){try{audioSource.stop()}catch(e){}audioSource.disconnect();audioSource=null}audioUrl=null}
setInterval(()=>{
const url=state=='race'&&P.music&&K.musik&&K.musik[sel.m]?K.musik[sel.m]:null;
if(url){if(audioGain)audioGain.gain.setTargetAtTime(Math.max(0,Math.min(1,+$('mv').value||0)),audioCtx.currentTime,.06);if(url!==audioUrl&&!audioBusy)playMapMusic(url);for(const a of window.laguBawaan||[])a.pause()}
else if(audioSource)stopMapMusic()
},350);
document.addEventListener('pointerdown',()=>{if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})},{passive:true});
// ----- editor -----
let map=null,objek=[],terpilih=null,merek='pohon',titik=null,garis=null,lihat={x:0,z:0,h:160},ptr=null;
let kategoriObjek='Pohon',toolJalur=null,titikJalur=[],jalurAktif=-1,dragTitik=-1,jalurMeshes=[];
const eb=el('div',document.body);eb.id='eb';const info2=el('span',eb),inv=el('div',eb),alat=el('div',eb);
inv.style.display='none';
const panelObjek=el('div',document.body);panelObjek.id='bnObjects';
function inventaris(){
panelObjek.replaceChildren();const head=el('b',panelObjek,'📦 KATALOG OBJEK');head.style.display='block';
const tabs=el('div',panelObjek);tabs.className='bn-tabs';
const kategori={Pohon:['pohon','kelapa','pisang','cemara','beringin'],Bangunan:['h1','h2','gapura'],Aset:[]};
Object.keys(kategori).forEach(k=>{const b=tb(tabs,k,()=>{kategoriObjek=k;inventaris()});b.className=k===kategoriObjek?'on':''});
const grid=el('div',panelObjek);grid.className='bn-grid';
for(const[n,m]of daftarModel()){
const custom=typeof m==='string'&&/^https?:\/\//i.test(m);
if(kategoriObjek==='Aset'?!custom:!kategori[kategoriObjek].includes(m))continue;
const b=tb(grid,n,()=>{merek=m;terpilih=null;panelObjek.style.display='none';info2.textContent='Dipilih: '+n+' · ketuk tanah untuk menempatkan';});b.className=merek===m?'on':'';
}
}
function toggleObjek(){if(panelObjek.style.display==='block')panelObjek.style.display='none';else{inventaris();panelObjek.style.display='block'}}
function gambarGaris(){if(garis)scene.remove(garis);garis=null;if(!titik||!titik.length)return;garis=new T.Group();titik.forEach((p,i)=>{const s=new T.Mesh(new T.SphereGeometry(i?2.5:4,8,6),mat(i?0xffd23a:0xe0202a));s.position.set(p[0],2,p[1]);garis.add(s)});const pts=[...titik,titik[0]].map(p=>V(p[0],1,p[1]));garis.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffffff})));scene.add(garis)}
function hapusJalurMeshes(){
function buang(o){if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}for(const c of o.children||[])buang(c)}
for(const m of jalurMeshes){scene.remove(m);buang(m)}
jalurMeshes=[]
}
let teksturAspal=null;
function buatTeksturAspal(){
if(teksturAspal)return teksturAspal;
const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
x.fillStyle='#45484c';x.fillRect(0,0,512,256);
let seed=7351;for(let i=0;i<18000;i++){seed=(seed*16807)%2147483647;const px=seed%512;seed=(seed*16807)%2147483647;const py=seed%256;const v=90+(seed%85);x.fillStyle=`rgba(${v},${v},${v},${.12+(seed%20)/100})`;x.fillRect(px,py,1+(seed%2),1+(seed%2))}
teksturAspal=new T.CanvasTexture(c);teksturAspal.wrapS=T.RepeatWrapping;teksturAspal.wrapT=T.RepeatWrapping;teksturAspal.repeat.set(1,Math.max(1,1));teksturAspal.anisotropy=4;return teksturAspal
}
function meshJalur(points,jenis,preview=false){
if(!points||points.length<2)return null;
const curve=new T.CatmullRomCurve3(points.map(p=>V(p[0],0,p[1])),false,'centripetal'),count=Math.max(48,points.length*28),width=jenis==='jalan'?16:7,vertices=[],uv=[],indices=[];
for(let i=0;i<=count;i++){
 const t=i/count,p=curve.getPoint(t),d=curve.getTangent(t),l=Math.hypot(d.x,d.z)||1,nx=d.z/l,nz=-d.x/l,y=jenis==='jalan'?.13:.065;
 vertices.push(p.x-nx*width/2,y,p.z-nz*width/2,p.x+nx*width/2,y,p.z+nz*width/2);
 uv.push(0,t*curve.getLength()/18,1,t*curve.getLength()/18);
 if(i<count){const q=i*2;indices.push(q,q+1,q+2,q+1,q+3,q+2)}
}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
const material=jenis==='jalan'
 ?new T.MeshStandardMaterial({map:buatTeksturAspal(),normalMap:detailTanah.normal,normalScale:new T.Vector2(.18,.18),roughnessMap:detailTanah.roughness,color:preview?0xb9a36b:0xffffff,roughness:1,metalness:0,side:T.DoubleSide})
 :new T.MeshStandardMaterial({color:preview?0x8bd8ef:0x258fc4,roughness:.28,metalness:.08,transparent:true,opacity:.9,side:T.DoubleSide});
const group=new T.Group(),base=new T.Mesh(geo,material);base.userData.bnJalur=true;group.add(base);
if(jenis==='jalan'){
 // Broken yellow centerline and alternating red/white edge kerbs like a race circuit.
 const dashMat=new T.MeshStandardMaterial({color:0xf5d54a,roughness:.8});
 const curbMats=[new T.MeshStandardMaterial({color:0xd52d27}),new T.MeshStandardMaterial({color:0xf4f0e8})];
 for(let i=0;i<count;i+=9){
  const t=(i+4)/count,p=curve.getPoint(t),d=curve.getTangent(t),l=Math.hypot(d.x,d.z)||1;
  const dash=new T.Mesh(new T.BoxGeometry(.32,.035,3.1),dashMat);dash.position.set(p.x,.18,p.z);dash.rotation.y=Math.atan2(d.x,d.z);group.add(dash)
 }
 for(const side of [-1,1])for(let i=0;i<count;i+=5){
  const t=(i+2.5)/count,p=curve.getPoint(t),d=curve.getTangent(t),l=Math.hypot(d.x,d.z)||1,nx=d.z/l,nz=-d.x/l;
  const curb=new T.Mesh(new T.BoxGeometry(2.0,.10,2.2),curbMats[(i/5|0)%2]);
  curb.position.set(p.x+nx*side*(width/2+.65),.17,p.z+nz*side*(width/2+.65));curb.rotation.y=Math.atan2(d.x,d.z);group.add(curb)
 }
}
return group
}
function gambarJalurMap(){
hapusJalurMeshes();const data=K['jalur'+map]||{jalan:[],sungai:[]};
for(const jenis of ['jalan','sungai'])for(const points of data[jenis]||[]){const m=meshJalur(points,jenis);if(m){scene.add(m);jalurMeshes.push(m)}}
}
function gambarPreviewJalur(){
hapusJalurMeshes();const m=meshJalur(titikJalur,toolJalur,true);if(m){scene.add(m);jalurMeshes.push(m)}
for(const p of titikJalur){const dot=new T.Mesh(new T.SphereGeometry(1.35,8,6),mat(0xffdf62));dot.position.set(p[0],.9,p[1]);scene.add(dot);jalurMeshes.push(dot)}
}
function mulaiEditJalur(jenis){toolJalur=jenis;titikJalur=[];jalurAktif=-1;dragTitik=-1;panelObjek.style.display='none';alat_();info2.textContent='Mode '+jenis+': ketuk peta untuk menambah titik, lalu simpan. Titik bisa diseret.'}
async function simpanJalur(){
if(titikJalur.length<2)return alert_('Jalur membutuhkan minimal 2 titik.');
const data=K['jalur'+map]||{jalan:[],sungai:[]};if(!Array.isArray(data.jalan))data.jalan=[];if(!Array.isArray(data.sungai))data.sungai=[];
if(jalurAktif>=0)data[toolJalur][jalurAktif]=titikJalur.map(p=>[...p]);else data[toolJalur].push(titikJalur.map(p=>[...p]));
if(await simpan('jalur'+map,data)){toolJalur=null;titikJalur=[];jalurAktif=-1;gambarJalurMap();alat_();alert_('Jalur berhasil disimpan.')}
}
function daftarJalurTersimpan(){
const data=K['jalur'+map]||{jalan:[],sungai:[]};
for(const jenis of ['jalan','sungai'])for(let i=0;i<(data[jenis]||[]).length;i++){
const row=el('span',alat);row.style.display='inline-flex';row.style.alignItems='center';
tb(row,'Edit '+(jenis==='jalan'?'jalan ':'sungai ')+(i+1),()=>{
toolJalur=jenis;jalurAktif=i;titikJalur=data[jenis][i].map(p=>[...p]);gambarPreviewJalur();alat_()
});
tb(row,'Hapus '+(jenis==='jalan'?'jalan ':'sungai ')+(i+1),async()=>{
if(!confirm('Hapus jalur '+jenis+' '+(i+1)+' dari map ini?'))return;
const fresh=K['jalur'+map]||{jalan:[],sungai:[]};
fresh[jenis].splice(i,1);
if(await simpan('jalur'+map,fresh)){K['jalur'+map]=fresh;gambarJalurMap();alat_();alert_('Jalur berhasil dihapus.')}
});
}
}
async function muatMap(i){map=i;sel.m=i;terpilih=null;world();await new Promise(r=>setTimeout(r,50));
objek=[];const lama=((K['obj'+i]||{}).daftar||[]);scene.fog.far=3000;cam.far=3200;cam.updateProjectionMatrix();
for(const c of[...scene.children])if(c.userData.ed)scene.remove(c);
duniaKosong(i);for(const o of lama){const g=await buat(o).catch(()=>null);if(g){g.userData.ed=1;objek.push({o:{...o},g})}}inventaris();gambarJalurMap();alat_()}
function duniaKosong(i){const d=K.maps&&K.maps.daftar.find(q=>q.i==i);const s=K['obj'+i];if(s)delete K['obj'+i];if(d)bangun(d);else duniaAsli();if(s)K['obj'+i]=s;scene.fog.far=3000}
async function mulai(){if(!G.h1)return;panelObjek.style.display='none';panel.style.display='none';state='edit';document.body.classList.add('ed');$('menu').style.display='none';eb.style.display='block';lihat={x:0,z:0,h:220};titik=null;await muatMap(sel.m)}
function selesai(){map=null;titik=null;toolJalur=null;panelObjek.style.display='none';eb.style.display='none';document.body.classList.remove('ed');state='menu';N=600;$('menu').style.display='flex';size();lobby()}
function alat_(){
alat.textContent='';
info2.textContent=titik?`Map baru: ketuk tanah untuk titik jalan (${titik.length}, min. 4).`:
toolJalur?`Edit ${toolJalur}: ketuk untuk tambah titik, seret titik kuning untuk mengubah lengkungan.`:
`${MAPS[map].n}: pilih objek, ketuk tanah untuk menaruh, seret objek untuk memindah.`;
if(titik){
tb(alat,'Hapus titik',()=>{titik.pop();gambarGaris();alat_()});
tb(alat,'✔ Simpan map',async()=>{if(titik.length<4)return alert_('Minimal 4 titik');const n=prompt_.value.trim();if(!n)return alert_('Isi nama map');const a=K.maps||{daftar:[]},i=10+a.daftar.length;a.daftar.push({i,n,p:titik});if(await simpan('maps',a)){tombolMap();titik=null;gambarGaris();await muatMap(i)}});
alat.append(prompt_);tb(alat,'Batal',()=>{titik=null;muatMap(map)});
}else if(toolJalur){
tb(alat,'↶ Hapus titik terakhir',()=>{titikJalur.pop();gambarPreviewJalur()});
tb(alat,'💾 Simpan jalur',simpanJalur);
if(jalurAktif>=0)tb(alat,'🗑 Hapus jalur ini',async()=>{
if(!confirm('Yakin ingin menghapus jalur ini?'))return;
const data=K['jalur'+map]||{jalan:[],sungai:[]};data[toolJalur].splice(jalurAktif,1);
if(await simpan('jalur'+map,data)){K['jalur'+map]=data;toolJalur=null;titikJalur=[];jalurAktif=-1;gambarJalurMap();alat_();alert_('Jalur dihapus.')}
});
tb(alat,'Batal',()=>{toolJalur=null;titikJalur=[];jalurAktif=-1;gambarJalurMap();alat_()});
}else{
const ubah=f=>{if(!terpilih)return alert_('Pilih benda dulu');f(terpilih.o);const g=terpilih.g;g.position.set(terpilih.o.x,0,terpilih.o.z);g.rotation.y=terpilih.o.r||0;g.scale.setScalar(terpilih.o.s||1)};
tb(alat,'📦 Objek',toggleObjek);
tb(alat,'🛣 Jalan',()=>mulaiEditJalur('jalan'));
tb(alat,'🌊 Sungai',()=>mulaiEditJalur('sungai'));
tb(alat,'⟳ Putar',()=>ubah(o=>o.r=(o.r||0)+Math.PI/12));
tb(alat,'＋ Besar',()=>ubah(o=>o.s=Math.min(6,(o.s||1)*1.2)));
tb(alat,'－ Kecil',()=>ubah(o=>o.s=Math.max(.2,(o.s||1)/1.2)));
tb(alat,'🗑 Hapus objek',()=>{if(!terpilih)return alert_('Pilih benda dulu');scene.remove(terpilih.g);objek=objek.filter(q=>q!==terpilih);terpilih=null});
tb(alat,'💾 Simpan objek',async()=>{if(await simpan('obj'+map,{daftar:objek.map(q=>q.o)}))alert_('Objek tersimpan untuk semua pemain')});
tb(alat,'Zoom +',()=>lihat.h=Math.max(30,lihat.h*.7));tb(alat,'Zoom −',()=>lihat.h=Math.min(900,lihat.h/.7));
tb(alat,'Ganti map',()=>{const ids=Object.keys(MAPS).map(Number);muatMap(ids[(ids.indexOf(map)+1)%ids.length])});
tb(alat,'➕ Map baru',()=>{toolJalur=null;titikJalur=[];titik=[];terpilih=null;panelObjek.style.display='none';scene=new T.Scene();scene.background=C(0x9fd2f2);lights();const g=mesh(new T.PlaneGeometry(2000,2000),0x6a9c45,0,-.15,0,0,0);g.rotation.x=-1.5708;garis=null;inventaris();alat_()});
tb(alat,'🎵 Musik',()=>pilih('audio/*',async(f,url)=>{const m=K.musik||{};m[map]=url;stopMapMusic();audioCache.clear();if(await simpan('musik',m))alert_('Musik map diganti')}));
daftarJalurTersimpan();tb(alat,'Keluar',selesai);
}
}
const prompt_=document.createElement('input');prompt_.placeholder='Nama map';prompt_.maxLength=16;prompt_.onkeydown=e=>e.stopPropagation();
const ray=new T.Raycaster(),tanah=e=>{ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const t=-ray.ray.origin.y/ray.ray.direction.y;return ray.ray.at(t,V(0,0,0))};
const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{
if(state!=='edit')return;
const p=tanah(e);let k=null,m=18;
if(toolJalur){for(let i=0;i<titikJalur.length;i++){const d=Math.hypot(titikJalur[i][0]-p.x,titikJalur[i][1]-p.z);if(d<m){m=d;dragTitik=i}}}
else if(!titik)for(const q of objek){const d=Math.hypot(q.o.x-p.x,q.o.z-p.z);if(d<m*Math.max(.8,(q.o.s||1))){m=d;k=q}}
if(k)terpilih=k;
ptr={x:e.clientX,y:e.clientY,gerak:0,k};
});
cv.addEventListener('pointermove',e=>{
if(state!=='edit'||!ptr)return;
const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;
if(!ptr.gerak&&Math.hypot(dx,dy)<6)return;
ptr.gerak=1;
if(toolJalur&&dragTitik>=0){const p=tanah(e);titikJalur[dragTitik]=[+p.x.toFixed(1),+p.z.toFixed(1)];gambarPreviewJalur()}
else if(ptr.k){const p=tanah(e);ptr.k.o.x=+p.x.toFixed(1);ptr.k.o.z=+p.z.toFixed(1);ptr.k.g.position.set(p.x,0,p.z)}
else{const f=lihat.h/innerHeight*1.3;lihat.x+=dx*f;lihat.z+=dy*f}
ptr.x=e.clientX;ptr.y=e.clientY
});
cv.addEventListener('pointerup',async e=>{
if(state!=='edit'||!ptr)return;const q=ptr;ptr=null;
if(q.gerak){dragTitik=-1;return}
if(toolJalur&&dragTitik>=0){dragTitik=-1;return}
if(q.k)return;
const p=tanah(e),x=+p.x.toFixed(1),z=+p.z.toFixed(1);
if(toolJalur){titikJalur.push([x,z]);gambarPreviewJalur();return}
if(titik){titik.push([x,z]);gambarGaris();return alat_()}
if(objek.length>=300)return alert_('Maksimal 300 benda per map');
const o={m:merek,x,z,r:0,s:1},g=await buat(o).catch(error=>{console.error(error);alert_('Model gagal dimuat: '+error.message);return null});
if(g){g.userData.ed=1;terpilih={o,g};objek.push(terpilih)}
});
const putar=loop;loop=function(t){if(state!='edit')return putar(t);requestAnimationFrame(loop);cam.position.set(lihat.x,lihat.h,lihat.z-lihat.h*.75);cam.lookAt(lihat.x,0,lihat.z);if(sun){sun.position.set(lihat.x+30,80,lihat.z+20);sun.target.position.set(lihat.x,0,lihat.z)}R.render(scene,cam)};
SB.from('konten').select('id,data').then(({data})=>{for(const r of data||[])K[r.id]=r.data;tombolMap()});
let n=0;setInterval(()=>{if(user&&state=='menu'&&n++%8==0)status()},2000);
})();
