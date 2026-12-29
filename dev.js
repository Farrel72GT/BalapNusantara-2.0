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
tb(kepala,'✏️ Editor / Buat map',()=>mulai());tb(kepala,'👥 Pemain',pemain);tb(kepala,'📦 Unggah .glb',()=>pilih('.glb',async(f,url)=>{const a=(K.aset||{daftar:[]});a.daftar.push({n:f.name.replace(/\.glb$/i,'').slice(0,20),url});await simpan('aset',a);alert_('Model tersimpan: '+f.name)}));tb(kepala,'Keluar mode developer',async()=>{await SB.rpc('dev_logout');status()});tb(kepala,'Tutup',()=>panel.style.display='none');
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
function daun(lebar,panjang,warna){
const sh=new T.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(lebar,panjang*.3,0,panjang);sh.quadraticCurveTo(-lebar,panjang*.3,0,0);
return new T.Mesh(new T.ShapeGeometry(sh,8),new T.MeshStandardMaterial({color:warna,side:T.DoubleSide,roughness:.9}))}
function pohonModel(jenis){
const g=new T.Group(),tinggi=jenis=='kelapa'?8:5;
const batang=new T.Mesh(new T.CylinderGeometry(.28,.48,tinggi,8),mat(0x75502c));batang.position.y=tinggi/2;g.add(batang);
if(jenis=='pisang'){
for(let i=0;i<9;i++){const d=daun(1.65,5.1,i%2?0x338c32:0x4a9f39);d.position.set(0,3.8,0);d.rotation.y=i*Math.PI*2/9;d.rotation.x=-.48;g.add(d)}
}else if(jenis=='kelapa'){
for(let i=0;i<10;i++){const d=daun(1.05,5.6,0x27853a);d.position.set(0,7.7,0);d.rotation.y=i*Math.PI*2/10;d.rotation.x=.62;g.add(d)}
}else if(jenis=='cemara'){
for(let i=0;i<5;i++){const d=new T.Mesh(new T.ConeGeometry(2.5-i*.35,3,9),mat(0x24652c));d.position.y=3+i*1.2;g.add(d)}
}else if(jenis=='beringin'){
const d=new T.Mesh(new T.IcosahedronGeometry(3.1,1),mat(0x347d32));d.scale.set(1.5,.85,1.2);d.position.y=5;g.add(d);
for(let i=0;i<6;i++){const c=new T.Mesh(new T.CylinderGeometry(.09,.18,2.5,6),mat(0x65452b));c.position.set(Math.sin(i)*1.1,3.3,Math.cos(i)*1.1);c.rotation.z=(i-2.5)*.25;g.add(c)}
}else{
for(let i=0;i<7;i++){const d=new T.Mesh(new T.IcosahedronGeometry(1.9,1),mat(i%2?0x367e30:0x4b963b));d.position.set(Math.sin(i*2.4)*1.15,4.7+Math.cos(i*1.7)*.65,Math.cos(i*2.4)*1.15);d.scale.set(1.1,.85,1);g.add(d)}
}return g}
function gapuraModel(){
const g=new T.Group(),batu=mat(0x77736b),merah=mat(0xc92b22),putih=mat(0xf0e9d5);
function balok(x,y,z,sx,sy,sz,m){const q=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);q.position.set(x,y,z);g.add(q)}
balok(-6,4,0,1.5,8,1.5,batu);balok(6,4,0,1.5,8,1.5,batu);balok(0,8,0,14,2,2,merah);balok(0,9.2,0,12,.35,2,putih);return g}
async function buat(o){
let g=new T.Group();const m=o.m;
if(['pohon','kelapa','pisang','cemara','beringin'].includes(m))g=pohonModel(m);
else if(m=='gapura')g=gapuraModel();
else{const src=m=='h1'||m=='h2'?G[m].scene:await model(m),c=src.clone(true),b=new T.Box3().setFromObject(c),sz=b.getSize(V(0,0,0)),k=(m=='h1'||m=='h2'?12:8)/Math.max(sz.x,sz.y,sz.z,.001);c.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);const w=new T.Group();w.add(c);w.scale.setScalar(k);g.add(w)}
g.position.set(o.x,0,o.z);g.rotation.y=o.r||0;g.scale.setScalar(o.s||1);scene.add(g);return g}
// ----- map buatan developer -----
function bangun(d){scene=new T.Scene();scene.background=C(0x9fd2f2);scene.fog=new T.Fog(C(0xbfe0f2),220,800);lights();water=null;SC=null;haz=[];N=600;
const cu=new T.CatmullRomCurve3(d.p.map(p=>V(p[0],0,p[1])),true,'centripetal');len=cu.getLength();N=Math.max(200,Math.round(len/1.4));S=[];for(let i=0;i<N;i++){const p=cu.getPointAt(i/N),t=cu.getTangentAt(i/N);S.push({p,t,n:V(t.z,0,-t.x)})}
const g=mesh(new T.PlaneGeometry(2000,2000),0x6a9c45,0,-.15,0,0,0);g.rotation.x=-1.5708;ribbon(-11,11,-.02,()=>0xc9c2b4);ribbon(-8,8,.02,()=>0x44444a);for(const o of[-1,1])ribbon(8*o,9.2*o,.08,i=>(i/5|0)%2?0xd22222:0xf4f4f4);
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
function hapusJalurMeshes(){for(const m of jalurMeshes){scene.remove(m);if(m.geometry)m.geometry.dispose()}jalurMeshes=[]}
function meshJalur(points,jenis,preview=false){
if(!points||points.length<2)return null;
const curve=new T.CatmullRomCurve3(points.map(p=>V(p[0],0,p[1])),false,'centripetal'),count=Math.max(32,points.length*20),width=jenis==='jalan'?9:6,vertices=[],indices=[];
for(let i=0;i<=count;i++){const t=i/count,p=curve.getPoint(t),d=curve.getTangent(t),nx=d.z,nz=-d.x,y=jenis==='jalan'?.10:.045;vertices.push(p.x-nx*width/2,y,p.z-nz*width/2,p.x+nx*width/2,y,p.z+nz*width/2);if(i<count){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2)}}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();
const material=new T.MeshStandardMaterial({color:preview?0xffc247:(jenis==='jalan'?0x45484c:0x258fc4),roughness:jenis==='jalan'?.95:.35,side:T.DoubleSide});
const mesh=new T.Mesh(geo,material);mesh.userData.bnJalur=true;return mesh}
function gambarJalurMap(){
hapusJalurMeshes();const data=K['jalur'+map]||{jalan:[],sungai:[]};
for(const jenis of ['jalan','sungai'])for(const points of data[jenis]||[]){const m=meshJalur(points,jenis);if(m){scene.add(m);jalurMeshes.push(m)}}
}
function gambarPreviewJalur(){
hapusJalurMeshes();const m=meshJalur(titikJalur,toolJalur,true);if(m){scene.add(m);jalurMeshes.push(m)}
for(const p of titikJalur){const dot=new T.Mesh(new T.SphereGeometry(1.35,8,6),mat(0xffdf62));dot.position.set(p[0],.9,p[1]);scene.add(dot);jalurMeshes.push(dot)}
}
function mulaiEditJalur(jenis){toolJalur=jenis;titikJalur=[];jalurAktif=-1;panelObjek.style.display='none';alat_();info2.textContent='Mode '+jenis+': ketuk peta untuk menambah titik, lalu simpan. Titik bisa diseret.'}
async function simpanJalur(){
if(titikJalur.length<2)return alert_('Jalur membutuhkan minimal 2 titik.');
const data=K['jalur'+map]||{jalan:[],sungai:[]};if(!Array.isArray(data.jalan))data.jalan=[];if(!Array.isArray(data.sungai))data.sungai=[];
if(jalurAktif>=0)data[toolJalur][jalurAktif]=titikJalur.map(p=>[...p]);else data[toolJalur].push(titikJalur.map(p=>[...p]));
if(await simpan('jalur'+map,data)){toolJalur=null;titikJalur=[];jalurAktif=-1;gambarJalurMap();alat_();alert_('Jalur berhasil disimpan.')}
}
function daftarJalurTersimpan(){
const data=K['jalur'+map]||{jalan:[],sungai:[]};
for(const jenis of ['jalan','sungai'])for(let i=0;i<(data[jenis]||[]).length;i++){
tb(alat,'Edit '+(jenis==='jalan'?'jalan ':'sungai ')+(i+1),()=>{toolJalur=jenis;jalurAktif=i;titikJalur=data[jenis][i].map(p=>[...p]);gambarPreviewJalur();alat_()});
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
const p=tanah(e);let k=null,m=12;
if(toolJalur){for(let i=0;i<titikJalur.length;i++){const d=Math.hypot(titikJalur[i][0]-p.x,titikJalur[i][1]-p.z);if(d<m){m=d;dragTitik=i}}}
else if(!titik)for(const q of objek){const d=Math.hypot(q.o.x-p.x,q.o.z-p.z);if(d<m*(q.o.s||1)){m=d;k=q}}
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
