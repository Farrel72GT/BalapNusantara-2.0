// Balap Nusantara: mode developer, editor map, dan isi buatan developer
(function(){
if(!SB)return;
const css=document.createElement('style');css.textContent=`body.dev #chip::after{content:'🛠 DEV';margin-left:auto;background:#1c6fb0;border-radius:6px;padding:1px 6px;font-size:11px}
.dv{position:fixed;inset:0;z-index:13;background:#101622f5;color:#fff;display:none;flex-direction:column;align-items:center;gap:8px;padding:10px;box-sizing:border-box;overflow:auto;touch-action:pan-y;font-size:13px}.dv *{touch-action:pan-y}.dv>*{flex:none}.dv button,#eb button{margin:2px;padding:6px 10px;border-radius:6px;font-size:13px}.dv input{font-size:14px;padding:6px;text-align:center}
.pl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center;border-bottom:1px solid #345;padding:4px;width:100%;max-width:640px}.pl b{min-width:130px;text-align:left}.pl input{width:80px}
#eb{position:fixed;z-index:12;left:0;right:0;bottom:0;display:none;background:#0d1117e8;padding:4px;color:#fff;text-align:center;font-size:12px}#eb div{display:flex;overflow-x:auto;justify-content:safe center;touch-action:pan-x}#eb button{flex:none;touch-action:pan-x}#eb button.on{background:#188a3c!important}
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
const BAWAAN=[['Pohon','pohon'],['Kelapa','kelapa'],['Rumah mewah','h1'],['Rumah teras','h2']];
const daftarModel=()=>[...BAWAAN,...((K.aset||{}).daftar||[]).map(a=>[a.n,a.url])];
async function buat(o){let g=new T.Group();const m=o.m;
if(m=='pohon'||m=='kelapa'){const t=new T.Mesh(new T.CylinderGeometry(.3,.5,m=='pohon'?3:8,8),mat(0x6b4a2a));t.position.y=m=='pohon'?1.5:4;const d=new T.Mesh(new T.IcosahedronGeometry(m=='pohon'?2.3:2,1),mat(0x3d8b34,{flatShading:true}));d.position.y=m=='pohon'?4:8.5;if(m=='kelapa')d.scale.set(1.6,.45,1.6);g.add(t,d)}
else{const src=m=='h1'||m=='h2'?G[m].scene:await model(m),c=src.clone(true),b=new T.Box3().setFromObject(c),s=b.getSize(V(0,0,0)),k=(m=='h1'||m=='h2'?12:8)/Math.max(s.x,s.y,s.z,.001);c.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);const w=new T.Group();w.add(c);w.scale.setScalar(k);g.add(w)}
g.position.set(o.x,0,o.z);g.rotation.y=o.r||0;g.scale.setScalar(o.s||1);scene.add(g);return g}
// ----- map buatan developer -----
function bangun(d){scene=new T.Scene();scene.background=C(0x9fd2f2);scene.fog=new T.Fog(C(0xbfe0f2),220,800);lights();water=null;SC=null;haz=[];N=600;
const cu=new T.CatmullRomCurve3(d.p.map(p=>V(p[0],0,p[1])),true,'centripetal');len=cu.getLength();N=Math.max(200,Math.round(len/1.4));S=[];for(let i=0;i<N;i++){const p=cu.getPointAt(i/N),t=cu.getTangentAt(i/N);S.push({p,t,n:V(t.z,0,-t.x)})}
const g=mesh(new T.PlaneGeometry(2000,2000),0x6a9c45,0,-.15,0,0,0);g.rotation.x=-1.5708;ribbon(-11,11,-.02,()=>0xc9c2b4);ribbon(-8,8,.02,()=>0x44444a);for(const o of[-1,1])ribbon(8*o,9.2*o,.08,i=>(i/5|0)%2?0xd22222:0xf4f4f4);
const dm=soft();dust=[];for(let i=0;i<30;i++)dust.push(sprite(dm,0xffffff,0,0,-9,0,1,1))}
function tombolMap(){const grup=opt[2];(K.maps?K.maps.daftar:[]).forEach((d,j)=>{const i=d.i;if(MAPS[i])return;MAPS[i]={n:d.n,g:0x6a9c45,p:d.p};U['m'+i]=U.m0;const b=el('button',grup,d.n);b.className='map';b.style.backgroundImage=`url(${U.m0})`;b.onclick=()=>{sel.m=i;[...grup.children].forEach(c=>c.classList.toggle('on',c==b));best();lobby()}})}
const duniaAsli=world;world=function(){const d=K.maps&&K.maps.daftar.find(q=>q.i==sel.m);if(d)bangun(d);else duniaAsli();for(const o of((K['obj'+sel.m]||{}).daftar||[]))buat(o).catch(()=>{})};
// ----- musik per map -----
const lagu=new Audio();lagu.loop=true;let diam=null;setInterval(()=>{const url=state=='race'&&K.musik&&K.musik[sel.m];if(url&&P.music){if(diam!=url){lagu.src=url;diam=url}lagu.volume=+$('mv').value;if(lagu.paused)lagu.play().catch(()=>{})}else if(!lagu.paused)lagu.pause();if(url)for(const a of window.laguBawaan||[])a.pause()},200);
// ----- editor -----
let map=null,objek=[],terpilih=null,merek='pohon',titik=null,garis=null,lihat={x:0,z:0,h:160},ptr=null;
const eb=el('div',document.body);eb.id='eb';const info2=el('span',eb),inv=el('div',eb),alat=el('div',eb);
function inventaris(){inv.textContent='';if(titik)return;for(const[n,m]of daftarModel()){const b=tb(inv,n,()=>{merek=m;terpilih=null;inventaris()});b.className=merek==m?'on':''}}
function gambarGaris(){if(garis)scene.remove(garis);garis=null;if(!titik||!titik.length)return;garis=new T.Group();titik.forEach((p,i)=>{const s=new T.Mesh(new T.SphereGeometry(i?2.5:4,8,6),mat(i?0xffd23a:0xe0202a));s.position.set(p[0],2,p[1]);garis.add(s)});const pts=[...titik,titik[0]].map(p=>V(p[0],1,p[1]));garis.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffffff})));scene.add(garis)}
async function muatMap(i){map=i;sel.m=i;terpilih=null;world();await new Promise(r=>setTimeout(r,50));
objek=[];const lama=((K['obj'+i]||{}).daftar||[]);scene.fog.far=3000;cam.far=3200;cam.updateProjectionMatrix();
for(const c of[...scene.children])if(c.userData.ed)scene.remove(c);
duniaKosong(i);for(const o of lama){const g=await buat(o).catch(()=>null);if(g){g.userData.ed=1;objek.push({o:{...o},g})}}inventaris();alat_()}
function duniaKosong(i){const d=K.maps&&K.maps.daftar.find(q=>q.i==i);const s=K['obj'+i];if(s)delete K['obj'+i];if(d)bangun(d);else duniaAsli();if(s)K['obj'+i]=s;scene.fog.far=3000}
async function mulai(){if(!G.h1)return;panel.style.display='none';state='edit';document.body.classList.add('ed');$('menu').style.display='none';eb.style.display='block';lihat={x:0,z:0,h:220};titik=null;await muatMap(sel.m)}
function selesai(){map=null;titik=null;eb.style.display='none';document.body.classList.remove('ed');state='menu';N=600;$('menu').style.display='flex';size();lobby()}
function alat_(){alat.textContent='';info2.textContent=titik?`Map baru: ketuk tanah untuk titik jalan (${titik.length}, min. 4). Geser untuk melihat.`:`${MAPS[map].n}: ketuk tanah = taruh, ketuk benda = pilih, seret = pindah`;
if(titik){tb(alat,'Hapus titik',()=>{titik.pop();gambarGaris();alat_()});tb(alat,'✔ Simpan map',async()=>{if(titik.length<4)return alert_('Minimal 4 titik');const n=prompt_.value.trim();if(!n)return alert_('Isi nama map');const a=K.maps||{daftar:[]},i=10+a.daftar.length;a.daftar.push({i,n,p:titik});if(await simpan('maps',a)){tombolMap();titik=null;gambarGaris();await muatMap(i)}});alat.append(prompt_);tb(alat,'Batal',()=>{titik=null;muatMap(map)})}
else{const ubah=f=>{if(!terpilih)return alert_('Pilih benda dulu');f(terpilih.o);const g=terpilih.g;g.position.set(terpilih.o.x,0,terpilih.o.z);g.rotation.y=terpilih.o.r||0;g.scale.setScalar(terpilih.o.s||1)};
tb(alat,'⟳',()=>ubah(o=>o.r=(o.r||0)+.39));tb(alat,'＋',()=>ubah(o=>o.s=Math.min(6,(o.s||1)*1.2)));tb(alat,'－',()=>ubah(o=>o.s=Math.max(.2,(o.s||1)/1.2)));tb(alat,'🗑',()=>{if(!terpilih)return;scene.remove(terpilih.g);objek=objek.filter(q=>q!=terpilih);terpilih=null});
tb(alat,'Zoom +',()=>lihat.h=Math.max(30,lihat.h*.7));tb(alat,'Zoom −',()=>lihat.h=Math.min(900,lihat.h/.7));tb(alat,'💾 Simpan',async()=>{if(await simpan('obj'+map,{daftar:objek.map(q=>q.o)}))alert_('Tersimpan untuk semua pemain')});
tb(alat,'Ganti map',()=>{const ids=Object.keys(MAPS).map(Number);muatMap(ids[(ids.indexOf(map)+1)%ids.length])});tb(alat,'➕ Map baru',()=>{titik=[];terpilih=null;scene=new T.Scene();scene.background=C(0x9fd2f2);lights();const g=mesh(new T.PlaneGeometry(2000,2000),0x6a9c45,0,-.15,0,0,0);g.rotation.x=-1.5708;garis=null;inventaris();alat_()});
tb(alat,'🎵 Musik',()=>pilih('audio/*',async(f,url)=>{const m=K.musik||{};m[map]=url;if(await simpan('musik',m))alert_('Musik map diganti')}));tb(alat,'Keluar',selesai)}}
const prompt_=document.createElement('input');prompt_.placeholder='Nama map';prompt_.maxLength=16;prompt_.onkeydown=e=>e.stopPropagation();
const ray=new T.Raycaster(),tanah=e=>{ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const t=-ray.ray.origin.y/ray.ray.direction.y;return ray.ray.at(t,V(0,0,0))};
const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{if(state!='edit')return;const p=tanah(e);let k=null,m=12;if(!titik)for(const q of objek){const d=Math.hypot(q.o.x-p.x,q.o.z-p.z);if(d<m*(q.o.s||1)){m=d;k=q}}if(k)terpilih=k;ptr={x:e.clientX,y:e.clientY,gerak:0,k}});
cv.addEventListener('pointermove',e=>{if(state!='edit'||!ptr)return;const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;if(!ptr.gerak&&Math.hypot(dx,dy)<6)return;ptr.gerak=1;
if(ptr.k){const p=tanah(e);ptr.k.o.x=+p.x.toFixed(1);ptr.k.o.z=+p.z.toFixed(1);ptr.k.g.position.set(p.x,0,p.z)}else{const f=lihat.h/innerHeight*1.3;lihat.x+=dx*f;lihat.z+=dy*f}ptr.x=e.clientX;ptr.y=e.clientY});
cv.addEventListener('pointerup',async e=>{if(state!='edit'||!ptr)return;const q=ptr;ptr=null;if(q.gerak||q.k)return;const p=tanah(e),x=+p.x.toFixed(1),z=+p.z.toFixed(1);if(titik){titik.push([x,z]);gambarGaris();return alat_()}if(objek.length>=300)return alert_('Maksimal 300 benda per map');const o={m:merek,x,z,r:0,s:1},g=await buat(o).catch(()=>alert_('Model gagal dimuat'));if(g){g.userData.ed=1;terpilih={o,g};objek.push(terpilih)}});
const putar=loop;loop=function(t){if(state!='edit')return putar(t);requestAnimationFrame(loop);cam.position.set(lihat.x,lihat.h,lihat.z-lihat.h*.75);cam.lookAt(lihat.x,0,lihat.z);if(sun){sun.position.set(lihat.x+30,80,lihat.z+20);sun.target.position.set(lihat.x,0,lihat.z)}R.render(scene,cam)};
SB.from('konten').select('id,data').then(({data})=>{for(const r of data||[])K[r.id]=r.data;tombolMap()});
let n=0;setInterval(()=>{if(user&&state=='menu'&&n++%8==0)status()},2000);
})();
