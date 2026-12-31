// Balap Nusantara: mode developer, editor map, dan isi buatan developer
(function(){
if(!SB)return;
const css=document.createElement('style');css.textContent=`body.dev #chip::after{content:'🛠 DEV';margin-left:auto;background:#1c6fb0;border-radius:6px;padding:1px 6px;font-size:11px}
.dv{position:fixed;inset:0;z-index:13;background:#101622f5;color:#fff;display:none;flex-direction:column;align-items:center;gap:8px;padding:10px;box-sizing:border-box;overflow:auto;touch-action:pan-y;font-size:13px}.dv *{touch-action:pan-y}.dv>*{flex:none}.dv button,#eb button{margin:2px;padding:6px 10px;border-radius:6px;font-size:13px}.dv input{font-size:14px;padding:6px;text-align:center}
.pl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center;border-bottom:1px solid #345;padding:4px;width:100%;max-width:640px}.pl b{min-width:130px;text-align:left}.pl input{width:80px}
#eb{position:fixed;z-index:12;left:0;right:0;bottom:0;display:none;background:#0d1117ee;padding:4px;color:#fff;text-align:center;font-size:12px;border-top:1px solid #ffd76a66}#eb div{display:flex;overflow-x:auto;justify-content:safe center;touch-action:pan-x}#eb input{width:110px;flex:none}#eb button{flex:none;touch-action:pan-x}#eb button.on{background:#188a3c!important;border-color:#5fff90!important}
#op{position:fixed;z-index:13;top:6px;bottom:96px;right:6px;width:min(58vw,380px);display:none;overflow-y:auto;touch-action:pan-y;background:#2a140ef5;border:2px solid #ffd76a;border-radius:12px;color:#fff;padding:8px;text-align:center}#op *{touch-action:pan-y}#op button{margin:3px;padding:7px 10px;border-radius:8px;font-size:12px}#op button.on{background:#188a3c!important}#op .x{float:right}
#objP{position:fixed;z-index:13;top:6px;left:6px;bottom:96px;width:min(52vw,260px);display:none;flex-direction:column;gap:5px;overflow-y:auto;touch-action:pan-y;background:#1b120ef2;border:2px solid #35ff8a;border-radius:12px;color:#fff;padding:8px;font-size:12px;box-sizing:border-box}#objP *{touch-action:pan-y}#objP .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #35ff8a55;padding-bottom:4px;color:#35ff8a;font-weight:700}#objP .hd button{padding:2px 8px;margin:0;border-radius:6px}#objP .sec{background:#ffffff10;border-radius:8px;padding:5px}#objP .sec label{display:flex;justify-content:space-between;align-items:center;font-size:11px;margin-bottom:2px;color:#ffd76a}#objP .sec input[type=range]{width:100%;margin:2px 0}#objP .row{display:flex;flex-wrap:wrap;gap:3px;justify-content:center}#objP .row button{flex:1;min-width:42px;padding:6px 4px;margin:0;font-size:12px;border-radius:6px}#objP .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;max-width:168px;margin:2px auto}#objP .pad button{padding:7px 2px;margin:0;font-size:12px;border-radius:6px}#objP .dgr{background:#a61f1f!important}#objP button.on{background:#188a3c!important}
.rngRow{display:flex;align-items:center;gap:6px;justify-content:center;margin:6px 0;font-size:12px}.rngRow input{flex:1}
#brP{position:fixed;z-index:13;top:6px;left:6px;width:min(54vw,245px);display:none;flex-direction:column;gap:5px;background:#1b0e0ef2;border:2px solid #ff5c4a;border-radius:12px;color:#fff;padding:8px;font-size:12px;box-sizing:border-box}#brP *{touch-action:pan-y}#brP .hd{display:flex;justify-content:space-between;align-items:center;color:#ff8070;font-weight:700;border-bottom:1px solid #ff5c4a55;padding-bottom:3px}#brP .hd button{padding:2px 8px;margin:0;border-radius:6px}#brP input[type=range]{width:100%}#brP .row{display:flex;flex-wrap:wrap;gap:3px}#brP .row button{flex:1;min-width:36px;padding:5px 4px;margin:0;font-size:11px;border-radius:6px}#brP button.on{background:#188a3c!important}
body.ed #chip,body.ed #menu,body.ed #coin,body.ed #zm,body.ed #kat,body.ed #tm{display:none!important}#ban{position:fixed;inset:0;z-index:30;background:#300;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-size:20px}`;document.head.append(css);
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

// ----- helper PBR: kanvas, normal map, roughness map, photo texture -----
function kanvas(w,h,gambar){const c=document.createElement('canvas');c.width=w;c.height=h;gambar(c.getContext('2d'),w,h);return c}
function normalDari(c,kuat){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data;return kanvas(w,h,g=>{const out=g.createImageData(w,h),H=(x,y)=>{const i=(((y+h)%h)*w+(x+w)%w)*4;return(s[i]+s[i+1]+s[i+2])/765*(s[i+3]/255)};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=(H(x-1,y)-H(x+1,y))*kuat,ny=(H(x,y+1)-H(x,y-1))*kuat,l=Math.hypot(nx,ny,1),i=(y*w+x)*4;out.data[i]=(nx/l*.5+.5)*255;out.data[i+1]=(ny/l*.5+.5)*255;out.data[i+2]=(1/l*.5+.5)*255;out.data[i+3]=255}g.putImageData(out,0,0)})}
function pbr(c,kasar,kuat,extra,foto){const t=x=>{const q=new T.CanvasTexture(x);q.wrapS=q.wrapT=T.RepeatWrapping;return q},map=t(c);map.encoding=T.sRGBEncoding;
const m=new T.MeshStandardMaterial({map,normalMap:t(normalDari(c,kuat)),roughnessMap:t(kanvas(64,64,g=>{for(let i=0;i<4096;i++){const v=Math.max(0,Math.min(255,kasar+Math.random()*40-20))|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(i%64,i/64|0,1,1)}})),roughness:1,metalness:0,...extra});
if(foto)new T.TextureLoader().load(foto,f=>{f.encoding=T.sRGBEncoding;f.wrapS=f.wrapT=T.RepeatWrapping;m.map=f;m.needsUpdate=true},undefined,()=>{});return m}

// ----- PBR Jalan & Sungai (prosedural geometri + PBR + photo texture + normal + roughness) -----
let JL;function bahanJalur(){if(JL)return JL;const R_=Math.random;
// Aspal realistis dengan butiran agregat dan marka tipis
const aspal=kanvas(256,256,g=>{g.fillStyle='#3b3d42';g.fillRect(0,0,256,256);for(let i=0;i<4200;i++){const v=44+R_()*38|0;g.fillStyle=`rgb(${v},${v},${v+2})`;g.fillRect(R_()*256,R_()*256,1+R_()*2,1+R_()*2)}for(let i=0;i<18;i++){g.fillStyle='rgba(20,20,24,0.2)';g.fillRect(28+R_()*200,0,6+R_()*18,256)}g.fillStyle='#e8edf2';g.fillRect(6,0,5,256);g.fillRect(245,0,5,256);for(let y=0;y<256;y+=64)g.fillRect(125,y+8,6,34)});
// Bahu jalan / kerikil tanah
const bahu=kanvas(128,128,g=>{g.fillStyle='#b5ab98';g.fillRect(0,0,128,128);for(let i=0;i<1800;i++){const s=['#8f8572','#ccc2ae','#726b5c','#a49984'][i%4];g.fillStyle=s;g.fillRect(R_()*128,R_()*128,1+R_()*3,1+R_()*3)}});
// Kerb merah-putih
const kerb=kanvas(64,128,g=>{for(let y=0;y<128;y+=32){g.fillStyle=(y/32)%2?'#d62828':'#f4f4f4';g.fillRect(0,y,64,32)}for(let i=0;i<240;i++){g.fillStyle='rgba(0,0,0,0.08)';g.fillRect(R_()*64,R_()*128,2,2)}});
// Air sungai dengan riak halus berlapis
const air=kanvas(256,256,g=>{g.fillStyle='#2a7fb2';g.fillRect(0,0,256,256);for(let i=0;i<650;i++){const rx=R_()*256,ry=R_()*256,rw=14+R_()*44,rh=3+R_()*9;g.fillStyle=i%3?'rgba(95,180,224,0.22)':'rgba(18,72,108,0.25)';g.beginPath();g.ellipse(rx,ry,rw,rh,0,0,6.283);g.fill()}});
// Tepian sungai / batu kali & tanah lembab
const tepi=kanvas(128,128,g=>{g.fillStyle='#7e715b';g.fillRect(0,0,128,128);for(let i=0;i<800;i++){g.fillStyle=['#645846','#998b72','#4f5e3b','#595247'][i%4];g.fillRect(R_()*128,R_()*128,2+R_()*6,2+R_()*5)}});
const mkAspal=pbr(aspal,215,3.2,{metalness:.02,side:T.DoubleSide},'aspal.jpg');
const mkBahu=pbr(bahu,235,3.8,{metalness:0,side:T.DoubleSide},'bahu-jalan.jpg');
const mkKerb=pbr(kerb,195,2.2,{metalness:0,side:T.DoubleSide},null);
const mkAir=pbr(air,42,3.6,{metalness:.14,transparent:true,opacity:.92,side:T.DoubleSide},'air.jpg');
const mkTepi=pbr(tepi,225,3.5,{metalness:0,side:T.DoubleSide},'tepi-sungai.jpg');
return JL={aspal:mkAspal,bahu:mkBahu,kerb:mkKerb,air:mkAir,tepi:mkTepi}}

function pitaProsedural(cu,closed,profil,tileV,mat_,airFlag){
const total=cu.getLength(),n=Math.max(closed?180:16,Math.round(total/(closed?2.2:3.5))),m=profil.length;
const v=[],uv=[],ix=[];let d=0,pr=cu.getPointAt(0);
for(let i=0;i<=n;i++){const t=closed?(i%n)/n:i/n,p=cu.getPointAt(t),tg=cu.getTangentAt(t);if(i>0)d+=p.distanceTo(pr);pr=p;const nx=tg.z,nz=-tg.x;
for(let j=0;j<m;j++){const[o,y,u]=profil[j];v.push(p.x+nx*o,y,p.z+nz*o);uv.push(u,d/tileV)}
if(i<n)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;ix.push(a,b,a+1,a+1,b,b+1)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
const o=new T.Mesh(g,mat_);o.receiveShadow=true;if(airFlag)o.userData.air=1;scene.add(o);return o}

function jalanRealistis(pts,closed=true,w=8,airFlag=false){
if(!pts||pts.length<2)return;const M=bahanJalur();
const cu=new T.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1])),closed,'centripetal');
// Bahu jalan (gravel berm)
pitaProsedural(cu,closed,[[-w-3.6,-.08,0],[-w-2.6,-.01,.3],[w+2.6,-.01,1.7],[w+3.6,-.08,2]],14,M.bahu,airFlag);
// Permukaan aspal dengan crown halus di tengah
pitaProsedural(cu,closed,[[-w,.015,0],[-w*.45,.045,.28],[0,.06,.5],[w*.45,.045,.72],[w,.015,1]],16,M.aspal,airFlag);
// Kerb merah-putih kiri & kanan
for(const s of[-1,1])pitaProsedural(cu,closed,[[s*w,.02,0],[s*w,.12,.3],[s*(w+1.1),.12,.7],[s*(w+1.1),-.02,1]],12,M.kerb,airFlag)}

// ----- map buatan developer -----
function bangun(d){scene=new T.Scene();scene.background=C(0x9fd2f2);scene.fog=new T.Fog(C(0xbfe0f2),220,800);lights();water=null;SC=null;haz=[];
const cu=new T.CatmullRomCurve3(d.p.map(p=>V(p[0],0,p[1])),true,'centripetal');len=cu.getLength();N=Math.max(200,Math.round(len/1.4));S=[];for(let i=0;i<N;i++){const p=cu.getPointAt(i/N),t=cu.getTangentAt(i/N);S.push({p,t,n:V(t.z,0,-t.x)})}
const g=mesh(new T.PlaneGeometry(2000,2000),0x6a9c45,0,-.15,0,0,0);g.rotation.x=-1.5708;
jalanRealistis(d.p,true,8,false);
const dm=soft();dust=[];for(let i=0;i<30;i++)dust.push(sprite(dm,0xffffff,0,0,-9,0,1,1))}
function tombolMap(){const grup=opt[2];(K.maps?K.maps.daftar:[]).forEach((d,j)=>{const i=d.i;if(MAPS[i])return;MAPS[i]={n:d.n,g:0x6a9c45,p:d.p};U['m'+i]=U.m0;const b=el('button',grup,d.n);b.className='map';b.style.backgroundImage=`url(${U.m0})`;b.onclick=()=>{sel.m=i;[...grup.children].forEach(c=>c.classList.toggle('on',c==b));best();lobby()}})}

// ----- pustaka benda -----
const MT={},M_=(c,f)=>MT[c+(f?'f':'')]||(MT[c+(f?'f':'')]=mat(c,{flatShading:!!f,side:T.DoubleSide}));
const P3=(g,geo,c,x,y,z,f)=>{const m=new T.Mesh(geo,M_(c,f));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
const bx=(g,w,h,d,c,x,y,z)=>P3(g,new T.BoxGeometry(w,h,d),c,x,y,z),sl=(g,a,b,h,c,x,y,z,s=8)=>P3(g,new T.CylinderGeometry(a,b,h,s),c,x,y,z),bola=(g,r,c,x,y,z)=>P3(g,new T.IcosahedronGeometry(r,1),c,x,y,z,1);
function daun(g,lebar,pj,c,y,n,x=0){const geo=new T.PlaneGeometry(lebar,pj,4,8),P=geo.attributes.position;for(let i=0;i<P.count;i++){const t=P.getY(i)/pj+.5,px=P.getX(i)*Math.sin(t*2.9+.15)*(1-(Math.floor(t*8)%2)*.18);P.setXYZ(i,px,t*pj*.45-t*t*pj*.55-Math.abs(px)*.35,t*pj*.9)}geo.computeVertexNormals();for(let k=0;k<n;k++){const m=P3(g,geo,k%2?c:c+0x0a1a05,x,y,0);m.rotation.y=k*6.283/n+(k%2)*.2}}
// ----- pohon PBR: geometri prosedural + albedo, normal map, roughness map -----
let PB;function bahanPohon(){if(PB)return PB;const R_=Math.random,daunOpsi={alphaTest:.45,side:T.DoubleSide};
const kulit=kanvas(128,256,g=>{g.fillStyle='#6e5238';g.fillRect(0,0,128,256);for(let i=0;i<900;i++){g.fillStyle=['#4a3423','#8a6b4a','#5d442e','#9a7d5b'][i%4];g.fillRect(R_()*128,R_()*256,1+R_()*4,4+R_()*18)}});
const gelang=kanvas(128,256,g=>{g.fillStyle='#8a7254';g.fillRect(0,0,128,256);for(let y=0;y<256;y+=16){g.fillStyle='#4f3d2a';g.fillRect(0,y,128,3);g.fillStyle='#a58d6b';g.fillRect(0,y+4,128,4)}for(let i=0;i<500;i++){g.fillStyle=i%2?'#6b563d':'#9c8465';g.fillRect(R_()*128,R_()*256,1,3+R_()*8)}});
const helai=(g,x,y,sudut,pj,lb,warna)=>{g.save();g.translate(x,y);g.rotate(sudut);g.fillStyle=warna;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(pj*.45,-lb,pj,0);g.quadraticCurveTo(pj*.45,lb,0,0);g.fill();g.strokeStyle='#b9d77a66';g.beginPath();g.moveTo(0,0);g.lineTo(pj*.9,0);g.stroke();g.restore()},hijau=()=>`hsl(${90+R_()*35},${45+R_()*25}%,${20+R_()*20}%)`;
const rumpun=kanvas(256,256,g=>{for(let i=0;i<170;i++){const a=R_()*6.283,r=Math.sqrt(R_())*92;helai(g,128+Math.cos(a)*r,128+Math.sin(a)*r,R_()*6.283,26+R_()*16,9,hijau())}});
const sirip=kanvas(128,512,g=>{for(let y=500;y>14;y-=9){const pj=62*Math.sin((y/512)*2.7+.2)+6;for(const s of[-1,1])helai(g,64,y,s>0?-.75:-2.39,pj,6,hijau())}g.fillStyle='#8c9a3c';g.fillRect(61,0,6,512)});
const pisang=kanvas(128,512,g=>{g.fillStyle='#4f9a2e';g.beginPath();g.moveTo(64,512);g.bezierCurveTo(-18,400,2,80,64,4);g.bezierCurveTo(126,80,146,400,64,512);g.fill();g.strokeStyle='#8cc455';for(let y=470;y>20;y-=9){g.beginPath();g.moveTo(64,y);g.lineTo(0,y-34);g.moveTo(64,y);g.lineTo(128,y-34);g.stroke()}g.globalCompositeOperation='destination-out';for(let i=0;i<7;i++){const y=80+R_()*340,s=i%2?1:-1;g.beginPath();g.moveTo(64+s*14,y);g.lineTo(64+s*70,y-44);g.lineTo(64+s*70,y-34);g.fill()}g.globalCompositeOperation='source-over';g.fillStyle='#c6da7c';g.fillRect(61,0,6,512)});
return PB={kulit:pbr(kulit,225,4,{},'kulit.jpg'),gelang:pbr(gelang,215,4,{},'batang-kelapa.jpg'),rumpun:pbr(rumpun,165,2,daunOpsi,'daun.png'),sirip:pbr(sirip,150,2,daunOpsi,'daun-kelapa.png'),pisang:pbr(pisang,140,2,daunOpsi,'daun-pisang.png')}}
// gabungkan banyak bagian menjadi satu geometri agar ringan di HP
function gabung(daftar){const o=new T.BufferGeometry();for(const[n,s]of[['position',3],['normal',3],['uv',2]]){const a=[];for(const g of daftar)a.push(...g.attributes[n].array);o.setAttribute(n,new T.Float32BufferAttribute(a,s))}return o}
const taruh=(geo,x,y,z,ry=0,rx=0,rz=0)=>{const g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(1,1,1)));return g};
function pelepah(lb,pj,naik){const g=new T.PlaneGeometry(lb,pj,4,10),P=g.attributes.position;for(let i=0;i<P.count;i++){const t=P.getY(i)/pj+.5,x=P.getX(i);P.setXYZ(i,x,pj*(naik*t-.62*t*t)-Math.abs(x)*.45,pj*.86*t)}g.computeVertexNormals();return g}
function tajuk(n,jari,ukuran){const d=[],kartu=new T.PlaneGeometry(ukuran,ukuran);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.399,q=taruh(kartu,Math.cos(a)*r*jari,y*jari*.75,Math.sin(a)*r*jari,a,-y*1.1+(i%3-1)*.4,i),N_=q.attributes.normal,P=q.attributes.position;for(let k=0;k<N_.count;k++){const v=V(P.getX(k),P.getY(k)+jari*.4,P.getZ(k)).normalize();N_.setXYZ(k,v.x,v.y,v.z)}d.push(q)}return gabung(d)}
const CETAK={};
function spesies(nama){if(CETAK[nama])return CETAK[nama];const B=bahanPohon(),bag=[],btg=(a,b,h)=>new T.CylinderGeometry(a,b,h,10),daun_=[];
if(nama=='Kelapa'){const c=new T.CatmullRomCurve3([V(0,0,0),V(.25,3.5,0),V(.9,7,0),V(1.7,10,0)]);bag.push([new T.TubeGeometry(c,24,.3,9),B.gelang]);for(let i=0;i<13;i++)daun_.push(taruh(pelepah(2.3,7,i%2?.75:.35),1.7,10,0,i*2.399,(i%3)*-.12));bag.push([gabung(daun_),B.sirip]);const buah=[];for(let i=0;i<5;i++)buah.push(taruh(new T.SphereGeometry(.38,8,6),1.7+Math.cos(i*1.3)*.45,9.55,Math.sin(i*1.3)*.45));bag.push([gabung(buah),mat(0x7d8f2c)])}
else if(nama=='Pisang'){const batang=[];for(const[x,z,h]of[[0,0,3.4],[1.2,.7,2.2],[-.9,1,1.6]]){batang.push(taruh(btg(.16,.3,h),x,h/2,z));for(let i=0;i<8;i++)daun_.push(taruh(pelepah(1.5,2.4+h*.45,i%3?1:.6),x,h-.15,z,i*2.399,(i%3)*-.2))}bag.push([gabung(batang),mat(0x8aa043)],[gabung(daun_),B.pisang])}
else{const P_={Mangga:[3,.5,3,110,2.2,4.6],Beringin:[4,1.1,4.8,240,2.6,6.2],Cemara:[6,.35,0,0,0,0]}[nama],btgs=[taruh(btg(P_[1]*.6,P_[1],P_[0]+1),0,(P_[0]+1)/2,0)];
for(let i=0;i<(nama=='Beringin'?9:5);i++){const a=i*1.26;btgs.push(taruh(btg(.08,.2,3),Math.cos(a),P_[0]+.8,Math.sin(a),0,Math.sin(a)*.7,-Math.cos(a)*.7));if(nama=='Beringin')btgs.push(taruh(btg(.07,.09,4.6),Math.cos(a)*2.6,2.3,Math.sin(a)*2.6))}
bag.push([gabung(btgs.map(g=>g)),B.kulit]);if(nama=='Cemara'){for(let l=0;l<11;l++)for(let i=0;i<7;i++)daun_.push(taruh(pelepah(2.1-l*.14,3.6-l*.26,.15),0,2.2+l*.62,0,i*.898+l*.45,0));bag.push([gabung(daun_),B.sirip])}else bag.push([taruh(tajuk(P_[3],P_[2],P_[4]),0,P_[5],0),B.rumpun])}
return CETAK[nama]=bag}
function pohonBaru(g,nama){for(const[geo,m]of spesies(nama)){const q=new T.Mesh(geo,m);q.castShadow=q.receiveShadow=true;g.add(q)}}
// pohon bawaan map ikut memakai daun bertekstur
let tajukMap,pelepahMap;function hiaskan(){const B=bahanPohon();tajukMap=tajukMap||tajuk(34,.9,.9);pelepahMap=pelepahMap||(()=>{const g=new T.PlaneGeometry(2.2,6,4,8),P=g.attributes.position;for(let i=0;i<P.count;i++){const t=P.getY(i)/6+.5;P.setXYZ(i,P.getX(i),6*(.45*t-.6*t*t),t*5.2)}g.computeVertexNormals();return g})();
for(const o of scene.children){if(!o.isInstancedMesh)continue;const tipe=o.geometry.type;if(tipe=='IcosahedronGeometry'){o.geometry=tajukMap;o.material=B.rumpun}else if(tipe=='PlaneGeometry'&&o.geometry.parameters.height==5){o.geometry=pelepahMap;o.material=B.sirip}}}

// Tekstur garis hitam-putih kotak catur untuk start
let matStart;function bahanStart(){if(matStart)return matStart;const c=kanvas(256,64,g=>{const kol=16,bar=3,cw=256/kol,ch=64/bar;for(let r=0;r<bar;r++)for(let k=0;k<kol;k++){g.fillStyle=(r+k)%2?'#141414':'#f4f4f4';g.fillRect(k*cw,r*ch,cw,ch)}});const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;return matStart=new T.MeshStandardMaterial({map:tx,roughness:.75,metalness:.05,side:T.DoubleSide})}

let matGunung,matTugu;
function bahanGunung(){if(matGunung)return matGunung;const R_=Math.random,c=kanvas(256,256,g=>{g.fillStyle='#5c4d40';g.fillRect(0,0,256,256);for(let i=0;i<3600;i++){g.fillStyle=['#483b31','#756250','#3b4c2d','#695b4e'][i%4];g.fillRect(R_()*256,R_()*256,2+R_()*5,2+R_()*6)}for(let y=0;y<65;y++){g.fillStyle=`rgba(120,108,98,${.28*(1-y/65)})`;g.fillRect(0,y,256,2)}});return matGunung=pbr(c,232,4.2,{metalness:.03},'batu-gunung.jpg')}
function bahanTugu(){if(matTugu)return matTugu;const R_=Math.random;
const cP=kanvas(256,256,g=>{g.fillStyle='#f3efe6';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=222+R_()*28|0;g.fillStyle=`rgb(${v},${v-3},${v-9})`;g.fillRect(R_()*256,R_()*256,1+R_()*3,1+R_()*3)}for(let y=0;y<256;y+=32){g.fillStyle='rgba(170,162,148,0.22)';g.fillRect(0,y,256,2)}});
const cE=kanvas(128,128,g=>{g.fillStyle='#e6b83a';g.fillRect(0,0,128,128);for(let i=0;i<1200;i++){g.fillStyle=i%2?'#f7d96b':'#c7941d';g.fillRect(R_()*128,R_()*128,1+R_()*3,1+R_()*2)}});
const cB=kanvas(128,128,g=>{g.fillStyle='#8c8982';g.fillRect(0,0,128,128);for(let i=0;i<1800;i++){const v=110+R_()*50|0;g.fillStyle=`rgb(${v},${v-2},${v-5})`;g.fillRect(R_()*128,R_()*128,2+R_()*3,2+R_()*3)}});
const cR=kanvas(128,128,g=>{g.fillStyle='#4f8d38';g.fillRect(0,0,128,128);for(let i=0;i<1800;i++){g.fillStyle=['#3e762a','#64a644','#55963a'][i%3];g.fillRect(R_()*128,R_()*128,2,2+R_()*4)}});
return matTugu={putih:pbr(cP,205,2.6,{metalness:.03},'tugu-putih.jpg'),emas:pbr(cE,58,2.2,{metalness:.88},'tugu-emas.jpg'),batu:pbr(cB,225,3.5,{metalness:.02},'tugu-batu.jpg'),rumput:pbr(cR,235,2.8,{metalness:0},'rumput.jpg'),aksen:pbr(cP,190,2.8,{color:C(0xdad2c4),metalness:.04},null)}}
function rakitTuguJogja(g){const M_=window.__tuguJogjaMat||bahanTugu(),add=(geo,m,px,py,pz,ry=0)=>{const q=new T.Mesh(geo,m);q.position.set(px,py,pz);q.rotation.y=ry;q.castShadow=q.receiveShadow=true;g.add(q);return q};
add(new T.CylinderGeometry(9.6,10.1,.7,32),M_.batu,0,.35,0);add(new T.CylinderGeometry(8.9,8.9,.82,32),M_.rumput,0,.41,0);
add(new T.BoxGeometry(6.8,.9,6.8),M_.batu,0,1.2,0);add(new T.BoxGeometry(5.6,.55,5.6),M_.putih,0,1.92,0);
add(new T.BoxGeometry(4.6,4.2,4.6),M_.putih,0,4.3,0);
for(const sx of[-2.15,2.15])for(const sz of[-2.15,2.15])add(new T.BoxGeometry(.62,4.5,.62),M_.aksen,sx,4.35,sz);
for(const a of[0,1.5708,3.1416,4.7124])add(new T.BoxGeometry(2.4,2.4,.18),M_.emas,Math.sin(a)*2.32,4.2,Math.cos(a)*2.32,a);
add(new T.BoxGeometry(5.4,.55,5.4),M_.aksen,0,6.65,0);add(new T.BoxGeometry(4.2,.45,4.2),M_.putih,0,7.15,0);
add(new T.CylinderGeometry(1.15,1.85,13.5,4),M_.putih,0,14.1,0,.7854);
for(const[y,r,h]of[[8.2,2.0,.28],[13.8,1.55,.26],[20.6,1.18,.35]])add(new T.CylinderGeometry(r,r,h,8),M_.emas,0,y,0,.3927);
add(new T.BoxGeometry(2.6,.5,2.6),M_.aksen,0,21.05,0);add(new T.BoxGeometry(1.9,.42,1.9),M_.putih,0,21.5,0);
add(new T.SphereGeometry(.92,16,12),M_.emas,0,22.35,0);add(new T.CylinderGeometry(.08,.95,4.6,8),M_.emas,0,25.0,0);add(new T.SphereGeometry(.22,10,8),M_.emas,0,27.35,0)}
function rakitGunungMerapi(g){const geo=new T.LatheGeometry([[38,0],[24,7],[13,19],[4.2,30],[2.6,28.5]].map(p=>new T.Vector2(...p)),24);const m=new T.Mesh(geo,bahanGunung());m.castShadow=m.receiveShadow=true;g.add(m);const asap=soft();for(let i=0;i<6;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:asap,color:0xeeeeee,opacity:.72-i*.08,transparent:true,depthWrite:false,fog:false}));sp.position.set(i*2.4,31+i*3.4,0);sp.scale.set(6.5+i*2.6,6.5+i*2.6,1);g.add(sp)}}

let matRS;
function bahanRumahSawah(){if(matRS)return matRS;if(window.__rsJogjaMat)return matRS=window.__rsJogjaMat;const R_=Math.random;
const cDind=kanvas(256,256,g=>{g.fillStyle='#ede4d3';g.fillRect(0,0,256,256);for(let i=0;i<2400;i++){const v=218+R_()*30|0;g.fillStyle=`rgba(${v},${v-6},${v-16},0.45)`;g.fillRect(R_()*256,R_()*256,2+R_()*4,2+R_()*4)}g.fillStyle='#78736a';g.fillRect(0,224,256,32);for(let x=0;x<256;x+=28){g.fillStyle='rgba(55,52,48,0.35)';g.fillRect(x,224,2,32)}g.fillStyle='#5c3a22';g.fillRect(104,132,48,92);g.fillStyle='#3c2414';g.fillRect(109,138,38,86);for(const wx of[32,184]){g.fillStyle='#5c3a22';g.fillRect(wx,110,44,52);g.fillStyle='#354958';g.fillRect(wx+5,115,34,42);g.fillStyle='#89b4cf';g.fillRect(wx+7,117,12,18);g.fillStyle='#d8cbb5';g.fillRect(wx-3,158,50,6)}});
const cGent=kanvas(256,256,g=>{g.fillStyle='#a84426';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=16)for(let x=0;x<256;x+=16){const v=R_()*24-12|0;g.fillStyle=`rgb(${172+v},${70+v},${38+v})`;g.fillRect(x,y,15,14);g.fillStyle='rgba(40,12,5,0.35)';g.fillRect(x,y+13,16,3);g.fillStyle='rgba(255,190,150,0.22)';g.fillRect(x+3,y+2,5,10)}});
const cTanah=kanvas(128,128,g=>{g.fillStyle='#6e5534';g.fillRect(0,0,128,128);for(let i=0;i<1400;i++){g.fillStyle=['#564026','#856942','#4a5a2f','#634a2c'][i%4];g.fillRect(R_()*128,R_()*128,2+R_()*5,2+R_()*4)}});
const cAirS=kanvas(256,256,g=>{g.fillStyle='#4e7c6d';g.fillRect(0,0,256,256);for(let i=0;i<420;i++){g.fillStyle=i%2?'rgba(115,168,145,0.22)':'rgba(48,80,72,0.26)';g.beginPath();g.ellipse(R_()*256,R_()*256,14+R_()*36,3+R_()*7,0,0,6.283);g.fill()}for(let y=10;y<256;y+=24){g.fillStyle='rgba(105,86,56,0.45)';g.fillRect(0,y+11,256,3);for(let x=4;x<256;x+=12){g.fillStyle=R_()<.5?'#72b535':'#97c944';g.fillRect(x,y,5,9)}}});
const cPadi=kanvas(128,128,g=>{g.fillStyle='#89b53d';g.fillRect(0,0,128,128);for(let i=0;i<360;i++){g.fillStyle=['#6da32f','#b8c945','#599128','#9ac23c'][i%4];g.fillRect(R_()*128,R_()*128,2,12+R_()*24)}});
const cKayu=kanvas(128,128,g=>{g.fillStyle='#805630';g.fillRect(0,0,128,128);for(let i=0;i<450;i++){g.fillStyle=i%2?'#634022':'#9a6a3f';g.fillRect(R_()*128,0,2,128)}});
const cJer=kanvas(128,128,g=>{g.fillStyle='#b79852';g.fillRect(0,0,128,128);for(let i=0;i<800;i++){g.fillStyle=i%2?'#997c3c':'#cfb168';g.fillRect(R_()*128,R_()*128,1+R_()*2,8+R_()*16)}});
return matRS={dinding:pbr(cDind,218,3.0,{metalness:.02},'dinding-rumah.jpg'),genteng:pbr(cGent,178,3.8,{metalness:.04},'genteng.jpg'),tanah:pbr(cTanah,228,3.6,{metalness:0},'pematang.jpg'),airSawah:pbr(cAirS,52,2.8,{metalness:.16},'sawah-air.jpg'),padi:pbr(cPadi,185,2.4,{side:T.DoubleSide},'padi.jpg'),kayu:pbr(cKayu,210,3.0,{metalness:0},null),jerami:pbr(cJer,230,3.4,{metalness:0},null)}}
function rakitRumahJogja(g){const M_=bahanRumahSawah(),add=(geo,m,px,py,pz,ry=0)=>{const q=new T.Mesh(geo,m);q.position.set(px,py,pz);q.rotation.y=ry;q.castShadow=q.receiveShadow=true;g.add(q);return q};
// Pondasi batu & teras depan
add(new T.BoxGeometry(7.2,.45,6.6),M_.tanah,0,.225,0);
// Badan dinding berplester dengan jendela & pintu PBR
add(new T.BoxGeometry(6.4,3.8,5.2),M_.dinding,0,2.35,-.2);
// Tiang teras kayu
for(const tx of[-2.6,2.6])add(new T.CylinderGeometry(.14,.16,3.4,8),M_.kayu,tx,2.05,2.75);
// Atap genteng tanah liat limas bergelombang
const atap=add(new T.ConeGeometry(5.8,2.9,4),M_.genteng,0,5.55,0,.7854);atap.scale.set(1.06,1,.96);
// Lis bubungan atap
add(new T.BoxGeometry(3.2,.24,.24),M_.genteng,0,6.85,0)}
function rakitSawah(g){const M_=bahanRumahSawah(),add=(geo,m,px,py,pz,ry=0)=>{const q=new T.Mesh(geo,m);q.position.set(px,py,pz);q.rotation.y=ry;q.receiveShadow=true;g.add(q);return q};
// Pematang tanah lembab di sekeliling petak
add(new T.BoxGeometry(14,.28,10.8),M_.tanah,0,.04,0);
// Genangan air sawah PBR reflektif
add(new T.BoxGeometry(12.8,.16,9.6),M_.airSawah,0,.14,0);
// Rumpun padi berlapis silang (prosedural geometri)
const gp=new T.BufferGeometry(),v=[],uv=[],nm=[];for(let k=0;k<3;k++){const a=k*2.094,dx=Math.cos(a)*.45,dz=Math.sin(a)*.45;v.push(-dx,0,-dz,dx,0,dz,-dx*.25,.95,-dz*.25,dx,0,dz,dx*.25,.95,-dz*.25,-dx*.25,.95,-dz*.25);uv.push(0,0,1,0,.2,1,1,0,.8,1,.2,1);for(let i=0;i<6;i++)nm.push(0,1,0)}gp.setAttribute('position',new T.Float32BufferAttribute(v,3));gp.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gp.setAttribute('normal',new T.Float32BufferAttribute(nm,3));
for(let x=-5;x<=5;x+=2)for(let z=-3.6;z<=3.6;z+=1.8){const m=add(gp,M_.padi,x+(Math.random()-.5)*.2,.22,z+(Math.random()-.5)*.2,Math.random()*6.28);m.scale.y=.8+Math.random()*.45}
// Gubuk kecil sawah di pojok petak
for(const[tx,tz]of[[-1,1],[1,1],[-1,-1],[1,-1]])add(new T.CylinderGeometry(.08,.1,2.2,6),M_.kayu,4.4+tx,1.25,-2.8+tz);
add(new T.BoxGeometry(2.6,.22,2.2),M_.kayu,4.4,1.1,-2.8);
add(new T.ConeGeometry(2.3,1.25,4),M_.jerami,4.4,2.85,-2.8,.7854)}

const BENDA={
'Kelapa':g=>pohonBaru(g,'Kelapa'),
'Pisang':g=>pohonBaru(g,'Pisang'),
'Mangga':g=>pohonBaru(g,'Mangga'),
'Beringin':g=>pohonBaru(g,'Beringin'),
'Cemara':g=>pohonBaru(g,'Cemara'),
'Bambu':g=>{for(let i=0;i<9;i++){const x=Math.cos(i*2.4)*(i%3*.5),z=Math.sin(i*2.4)*(i%3*.5),h=5+i%4;sl(g,.1,.12,h,0x9bb53a,x,h/2,z,6).rotation.z=x*.08;const s=new T.Group();s.position.set(x,0,z);daun(s,.5,1.6,0x6cab34,h,5);g.add(s)}},
'Semak':g=>{for(let i=0;i<5;i++)bola(g,.8,[0x3d8b34,0x55a03a][i%2],Math.cos(i*1.3),.5,Math.sin(i*1.3))},
'Bunga':g=>{for(let i=0;i<14;i++){const x=Math.cos(i*2.4)*(i%4*.4),z=Math.sin(i*2.4)*(i%4*.4);sl(g,.04,.04,.6,0x3d8b34,x,.3,z,4);bola(g,.18,[0xe0303a,0xffd23a,0xf26fb0][i%3],x,.65,z)}},
'Garis start':g=>{const q=new T.Mesh(new T.BoxGeometry(16,.08,2.8),bahanStart());q.position.set(0,.09,0);q.receiveShadow=true;g.add(q);for(const o of[-8.2,8.2])bx(g,.35,.14,3.1,0xd22222,o,.1,0)},
'Gapura start':g=>{for(const o of[-10,10])for(let l=0;l<5;l++)bx(g,3-l*.4,2.2,3-l*.4,0xa4492e,o,1.1+l*2.2,0);bx(g,19,2,.8,0xc0161c,0,9,0);for(let i=-8;i<8;i++)for(let j=0;j<2;j++)bx(g,1,.7,.9,(i+j)&1?0xffffff:0x111111,i+.5,9-.35+j*.7,0)},
'Gapura bambu':g=>{for(const o of[-9.5,9.5])for(const d of[0,.5])sl(g,.22,.25,9,0xc9b04a,o+d,4.5,0);for(const y of[8,8.8])sl(g,.2,.2,20,0xc9b04a,0,y,0).rotation.z=1.5708;for(let i=-8;i<9;i+=2)sl(g,.5,0,1.2,i%4?0xffffff:0xd8141c,i,7.3,0,3)},
'Bendera':g=>{sl(g,.08,.1,7,0xdddddd,0,3.5,0,6);bx(g,2,.7,.08,0xd8141c,1,6.6,0);bx(g,2,.7,.08,0xffffff,1,5.9,0)},
'Lampu jalan':g=>{sl(g,.12,.18,6,0x555a63,0,3,0);bx(g,1.6,.15,.15,0x555a63,.8,6,0);bola(g,.3,0xfff3b0,1.5,5.8,0)},
'Joglo':g=>{for(const x of[-4,4])for(const z of[-3,3])sl(g,.2,.2,3,0x6a3f22,x,1.5,z);bx(g,11,.4,9,0xc9bda4,0,.2,0);sl(g,3,8,2,0x9c3b22,0,4,0,4).rotation.y=.785;sl(g,.3,3,2.6,0xb0492c,0,6.3,0,4).rotation.y=.785},
'Warung':g=>{bx(g,5,2.4,3,0xe6c9a8,0,1.2,0);bx(g,5.6,.25,4.2,0x2a6fb0,0,2.9,.4).rotation.x=.18;bx(g,4.4,.25,.8,0x8a5a30,0,1.1,1.9)},
'Candi':g=>{for(let l=0;l<5;l++)bx(g,9-l*1.6,2,9-l*1.6,l%2?0x5d5952:0x6f6a61,0,1+l*2,0);sl(g,0,1.4,4,0x55514b,0,12,0)},
'Tugu':g=>{bx(g,3,3,3,0xf4f1e6,0,1.5,0);sl(g,.6,1.2,10,0xf4f1e6,0,8,0);sl(g,0,.9,2.4,0xe0b23a,0,14.2,0)},
'Tugu Jogja':g=>rakitTuguJogja(g),
'Rumah Jogja':g=>rakitRumahJogja(g),
'Sawah':g=>rakitSawah(g),
'Gunung Merapi':g=>rakitGunungMerapi(g),
'Tribun':g=>{for(let l=0;l<4;l++){bx(g,12,1,1.6,0xbfc3ca,0,.5+l,-l*1.5);for(let i=-5;i<=5;i+=2)bola(g,.45,[0xd8141c,0xffffff,0x1c6fb0,0xffd23a][(i+l*3+9)%4],i,1.5+l,-l*1.5)}bx(g,13,.3,7,0xc0261c,0,6,-2.2)},
'Tumpukan ban':g=>{for(let i=0;i<9;i++){const t=P3(g,new T.TorusGeometry(.6,.28,8,12),i%3==1?0xd22222:0x222222,(i/3|0)*1.6-1.6,.3+i%3*.5,0);t.rotation.x=1.5708}},
'Pagar':g=>{for(let i=-3;i<=3;i++)bx(g,.25,1.4,.25,0xf4f1e6,i*1.4,.7,0);for(const y of[.6,1.1])bx(g,8.6,.18,.12,0xf4f1e6,0,y,0)},
'Batu':g=>{bola(g,1.5,0x87847c,0,.7,0).scale.y=.7;bola(g,.8,0x9a968c,1.5,.4,.6)},
'Bukit':g=>{sl(g,4,18,10,0x5f8a3c,0,5,0,14)}};
const daftarModel=()=>[...Object.keys(BENDA).map(n=>[n,n]),['Rumah mewah','h1'],['Rumah teras','h2'],...((K.aset||{}).daftar||[]).map(a=>[a.n,a.url])];
async function buat(o){const g=new T.Group(),m={pohon:'Mangga',kelapa:'Kelapa',pisang:'Pisang',cemara:'Cemara',beringin:'Beringin',gapura:'Gapura start',Pinus:'Cemara'}[o.m]||o.m;
if(BENDA[m])BENDA[m](g);else{const src=m=='h1'||m=='h2'?G[m].scene:await model(m),c=src.clone(true),b=new T.Box3().setFromObject(c),s=b.getSize(V(0,0,0)),k=(m=='h1'||m=='h2'?12:8)/Math.max(s.x,s.y,s.z,.001);c.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);const w=new T.Group();w.add(c);w.scale.setScalar(k);g.add(w)}
g.position.set(o.x,o.y||0,o.z);g.rotation.y=o.r||0;g.scale.setScalar(o.s||1);scene.add(g);return g}

// ----- benda bawaan map: bisa dipindah, diputar, dibesarkan, dihapus -----
const bawaan=o=>{if(o.userData&&o.userData.landmark)return true;if(!o.isMesh||o.userData.air)return false;const q=o.geometry.parameters||{},nol=!o.position.x&&!o.position.z;return o.isInstancedMesh||!(q.width>300||q.radius>300||nol&&o.geometry.type=='BufferGeometry')};
function kumpul(x,z,a){const h=[],m=new T.Matrix4(),p=V(0,0,0);for(const o of scene.children){if(!bawaan(o))continue;if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);p.setFromMatrixPosition(m);if(Math.hypot(p.x-x,p.z-z)<=a)h.push({o,i,m:m.clone()})}else if(Math.hypot(o.position.x-x,o.position.z-z)<=a){o.updateMatrix();h.push({o,m:o.matrix.clone()})}}return h}
function terap(h,e){const k=e.h?0:e.s||1,M=new T.Matrix4().makeTranslation(e.x+(e.dx||0),e.dy||0,e.z+(e.dz||0)).multiply(new T.Matrix4().makeRotationY(e.r||0)).multiply(new T.Matrix4().makeScale(k,k,k)).multiply(new T.Matrix4().makeTranslation(-e.x,0,-e.z));
for(const q of h){const n=M.clone().multiply(q.m);if(q.i!=null){q.o.setMatrixAt(q.i,n);q.o.instanceMatrix.needsUpdate=true}else{n.decompose(q.o.position,q.o.quaternion,q.o.scale);q.o.visible=!e.h}}}

// ----- Sungai & Jalan PBR -----
const normalSungai=s=>Array.isArray(s)?{p:s,w:7}:{p:s.p||[],w:+s.w||7};
function sungaiGambar(data,wOverride){
const item=normalSungai(data),pts=item.p,w=wOverride||item.w||7;if(pts.length<2)return;
const M=bahanJalur(),cu=new T.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1])),false,'centripetal');
// Tepian sungai / tanggul tanah & batu kali
pitaProsedural(cu,false,[[-w-3.6,.02,0],[-w,-.11,.35],[w,-.11,.65],[w+3.6,.02,1]],12,M.tepi,true);
// Permukaan air PBR dengan normal map + roughness map
pitaProsedural(cu,false,[[-w,-.055,0],[w,-.055,1]],16,M.air,true)}
const normalJalan=q=>Array.isArray(q)?{p:q.map(a=>Array.isArray(a)?a:[a.x,a.z]),w:6}:{p:(q.p||[]).map(a=>Array.isArray(a)?a:[a.x,a.z]),w:+q.w||6};
function garisData(q,w,tipe){if(tipe=='jalan'){const it=normalJalan(q);if(it.p.length<2)return;jalanRealistis(it.p,false,w||it.w||6,true)}else{const p=(Array.isArray(q)?q:q.p||[]).map(a=>Array.isArray(a)?a:[a.x,a.z]);if(p.length<2)return;sungaiGambar({p,w:w||(+q.w||7)})}}

const acak=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const asliP={},duniaAsli=world;
function dasar(i){asliP[i]=asliP[i]||MAPS[i].p;MAPS[i].p=K['jalan'+i]?K['jalan'+i].p:asliP[i];const d=K.maps&&K.maps.daftar.find(q=>q.i==i),r=Math.random;Math.random=acak(77+i);try{if(d)bangun({p:MAPS[i].p});else duniaAsli()}finally{Math.random=r}hiaskan();const jl=K['jalur'+i]||{};for(const q of jl.sungai||[])garisData(q,null,'sungai');for(const q of jl.jalan||[])garisData(q,null,'jalan')
const o=K['obj'+i]||{};for(const e of o.ubah||[])terap(kumpul(e.x,e.z,e.a),e);for(const s of((K['sungai'+i]||{}).daftar||[]))sungaiGambar(s)}
world=function(){const i=sel.m;dasar(i);for(const o of((K['obj'+i]||{}).daftar||[]))buat(o).catch(()=>{})};

// ----- musik per map: latencyHint playback & sinkronisasi dengan lagu bawaan agar tidak tumpang tindih/patah-patah -----
const AC2=window.AudioContext||window.webkitAudioContext;
let ax=null,gn=null,lastVol=-1;
try{if(AC2){ax=new AC2({latencyHint:'playback'});gn=ax.createGain();gn.connect(ax.destination)}}catch(e){if(AC2){ax=new AC2();gn=ax.createGain();gn.connect(ax.destination)}}
const buf={};let sumber=null,diputar=null;
addEventListener('pointerdown',()=>{if(ax&&ax.state=='suspended')ax.resume().catch(()=>{})},true);
function henti(){if(sumber){try{sumber.stop();sumber.disconnect()}catch(e){}sumber=null}diputar=null}
setInterval(()=>{const url=K.musik&&K.musik[sel.m],balap=state=='race'||state=='end';window.laguDev=!!url;if(!ax)return;
if(!(url&&P.music&&balap&&!document.hidden&&!window.introAktif))return henti();
// hentikan musik bawaan seketika agar tidak bertumpuk
if(window.hentiLaguBawaan)window.hentiLaguBawaan();
const vol=Math.max(0,Math.min(1,+$('mv').value));
if(Math.abs(vol-lastVol)>0.01){gn.gain.setValueAtTime(vol,ax.currentTime);lastVol=vol}
if(buf[url]===undefined){buf[url]=null;fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ax.decodeAudioData(b)).then(a=>buf[url]=a).catch(()=>setTimeout(()=>delete buf[url],5000))}
if(!buf[url]||diputar==url)return;
if(ax.state=='suspended')ax.resume().catch(()=>{});
henti();sumber=ax.createBufferSource();sumber.buffer=buf[url];sumber.loop=true;sumber.connect(gn);sumber.start(0);diputar=url},250);

// ----- editor -----
let map=null,objek=[],ubah=[],terpilih=null,merek='Mangga',mode='pilih',titik=[],bantu=null,lihat={x:0,z:0,h:220},ptr=null,baru=false;
let lebarSungai=7,sungaiAktif=-1,lebarJalan=6,jalanAktif=-1,stepGeser=2;
let kuasRadius=14,kuasCustom=true,kuasBawaan=true,kuasPos=null,kuasHitung=0,kuasLast=null;
let hapusJalan=false,jalanDiubah=false,previewGaris=null;
const eb=el('div',document.body);eb.id='eb';const info2=el('span',eb),alat=el('div',eb),op=el('div',document.body);op.id='op';
const objP=el('div',document.body);objP.id='objP';
const brP=el('div',document.body);brP.id='brP';
const namaMap=document.createElement('input');namaMap.placeholder='Nama map';namaMap.maxLength=16;namaMap.onkeydown=e=>e.stopPropagation();
const tutupOp=()=>op.style.display='none';
function panelOp(judul,isiPanel){op.textContent='';op.style.display='block';el('b',op,judul);tb(op,'✕',tutupOp).className='x';isiPanel(el('div',op))}

// ----- panel khusus pilih & edit objek -----
function renderObjPanel(){
if(state!='edit'||!terpilih){objP.style.display='none';return}
objP.style.display='flex';objP.textContent='';
const isCustom=!!terpilih.g,o=terpilih.o,e=terpilih.e;
const hd=el('div',objP);hd.className='hd';
el('span',hd,isCustom?('Edit: '+(o.m.startsWith('http')?'Aset .glb':o.m)):'Edit: Benda Map');
tb(hd,'✕',()=>{terpilih=null;tanda();renderObjPanel()});

// Langkah geser
const sStep=el('div',objP);sStep.className='sec';
el('label',sStep,'Langkah Geser');
const rStep=el('div',sStep);rStep.className='row';
for(const st of[.5,2,5,10])tb(rStep,st+'m',()=>{stepGeser=st;renderObjPanel()}).className=stepGeser==st?'on':'';

// D-pad Maju / Mundur / Kiri / Kanan
const sPos=el('div',objP);sPos.className='sec';
const px=(isCustom?o.x:(e.x+(e.dx||0))).toFixed(1),pz=(isCustom?o.z:(e.z+(e.dz||0))).toFixed(1);
el('label',sPos,`Posisi (X:${px} Z:${pz})`);
const pad=el('div',sPos);pad.className='pad';
const geser=(dx,dz)=>ubahPilih(t=>{if(isCustom){t.x=+(t.x+dx).toFixed(1);t.z=+(t.z+dz).toFixed(1)}else{t.dx=+((t.dx||0)+dx).toFixed(1);t.dz=+((t.dz||0)+dz).toFixed(1)}});
el('span',pad,'');tb(pad,'▲ Maju',()=>geser(0,stepGeser));el('span',pad,'');
tb(pad,'◀ Kiri',()=>geser(stepGeser,0));tb(pad,'▼ Mundur',()=>geser(0,-stepGeser));tb(pad,'▶ Kanan',()=>geser(-stepGeser,0));

// Tinggi Y (naik / turun)
const sY=el('div',objP);sY.className='sec';
const py=(isCustom?(o.y||0):(e.dy||0)).toFixed(1);
el('label',sY,`Tinggi Y: ${py}m`);
const rY=el('div',sY);rY.className='row';
tb(rY,'▼ Turun',()=>ubahPilih(t=>{if(isCustom)t.y=+((t.y||0)-stepGeser/2).toFixed(1);else t.dy=+((t.dy||0)-stepGeser/2).toFixed(1)}));
tb(rY,'0',()=>ubahPilih(t=>{if(isCustom)t.y=0;else t.dy=0}));
tb(rY,'▲ Naik',()=>ubahPilih(t=>{if(isCustom)t.y=+((t.y||0)+stepGeser/2).toFixed(1);else t.dy=+((t.dy||0)+stepGeser/2).toFixed(1)}));

// Skala (perbesar / perkecil)
const sSc=el('div',objP);sSc.className='sec';
const scVal=+(isCustom?(o.s||1):(e.s||1)).toFixed(2);
const scLbl=el('label',sSc,`Skala: ${scVal}x`);
const scRng=document.createElement('input');scRng.type='range';scRng.min='0.2';scRng.max='6';scRng.step='0.05';scRng.value=scVal;
scRng.oninput=()=>{const v=+scRng.value;scLbl.textContent=`Skala: ${v.toFixed(2)}x`;ubahPilih(t=>t.s=v,true)};
scRng.onchange=()=>renderObjPanel();
sSc.append(scRng);
const rSc=el('div',sSc);rSc.className='row';
tb(rSc,'－',()=>ubahPilih(t=>t.s=Math.max(.2,+((t.s||1)/1.2).toFixed(2))));
tb(rSc,'1x',()=>ubahPilih(t=>t.s=1));
tb(rSc,'＋',()=>ubahPilih(t=>t.s=Math.min(6,+((t.s||1)*1.2).toFixed(2))));

// Rotasi Y (putar)
const sRot=el('div',objP);sRot.className='sec';
const curR=isCustom?(o.r||0):(e.r||0);
let deg=Math.round(curR*180/Math.PI)%360;if(deg<0)deg+=360;
const rtLbl=el('label',sRot,`Putar: ${deg}°`);
const rtRng=document.createElement('input');rtRng.type='range';rtRng.min='0';rtRng.max='360';rtRng.step='1';rtRng.value=deg;
rtRng.oninput=()=>{const d=+rtRng.value;rtLbl.textContent=`Putar: ${d}°`;ubahPilih(t=>t.r=d*Math.PI/180,true)};
rtRng.onchange=()=>renderObjPanel();
sRot.append(rtRng);
const rRt=el('div',sRot);rRt.className='row';
tb(rRt,'-15°',()=>ubahPilih(t=>t.r=(t.r||0)-Math.PI/12));
tb(rRt,'+15°',()=>ubahPilih(t=>t.r=(t.r||0)+Math.PI/12));
tb(rRt,'+90°',()=>ubahPilih(t=>t.r=(t.r||0)+Math.PI/2));

// Radius untuk benda bawaan map
if(!isCustom){
const sRad=el('div',objP);sRad.className='sec';
el('label',sRad,`Area Pilih: ${(e.a||3).toFixed(1)}m`);
const rRad=el('div',sRad);rRad.className='row';
tb(rRad,'◎－ Perkecil',()=>lebar(1/1.5));
tb(rRad,'◎＋ Perbesar',()=>lebar(1.5));
}

// Aksi lainnya
const sAk=el('div',objP);sAk.className='sec';
const rAk=el('div',sAk);rAk.className='row';
if(isCustom)tb(rAk,'📋 Duplikat',async()=>{const c={...o,x:+(o.x+4).toFixed(1),z:+(o.z+4).toFixed(1)},g=await buat(c).catch(()=>null);if(g){terpilih={o:c,g};objek.push(terpilih);tanda();renderObjPanel();alert_('Objek diduplikat')}});
tb(rAk,'⟲ Reset',()=>ubahPilih(t=>{t.s=1;t.r=0;if(isCustom)t.y=0;else t.dy=0}));
tb(rAk,'🗑 Hapus',hapusPilih).className='dgr';
}

let kategori='Pohon';const KAT={Pohon:['Kelapa','Pisang','Mangga','Beringin','Cemara','Bambu','Semak','Bunga'],Bangunan:['h1','h2','Rumah Jogja','Joglo','Warung','Sawah','Candi','Tugu Jogja','Tugu','Gunung Merapi','Tribun','Bukit'],Balapan:['Garis start','Gapura start','Gapura bambu','Bendera','Lampu jalan','Tumpukan ban','Pagar','Batu']};
const panelObjek=()=>panelOp('📦 Taruh Objek Baru',d=>{
const tabs=el('div',d),grid=el('div',d);
for(const k of[...Object.keys(KAT),'Aset'])tb(tabs,k,()=>{kategori=k;panelObjek()}).className=k==kategori?'on':'';
for(const[n,m]of daftarModel()){if(kategori=='Aset'?!/^https?:/.test(m):!KAT[kategori].includes(m))continue;tb(grid,n,()=>{merek=m;pakai('taruh');tutupOp();alert_('Mode Taruh: '+n+' (ketuk tanah untuk menaruh)')}).className=merek==m&&mode=='taruh'?'on':''}
if(!grid.firstChild)el('p',grid,'Unggah .glb lewat panel developer.')});

function renderBrushPanel(){
if(state!='edit'||mode!='hapusArea'){brP.style.display='none';return}
brP.style.display='flex';brP.textContent='';
const hd=el('div',brP);hd.className='hd';
el('span',hd,'🧹 Kuas Hapus Area');
tb(hd,'✕',()=>pakai('pilih'));
const lbl=el('span',brP,`Ukuran area: ${kuasRadius.toFixed(0)}m · Terhapus: ${kuasHitung}`);
const rng=document.createElement('input');rng.type='range';rng.min='3';rng.max='50';rng.step='1';rng.value=kuasRadius;
rng.oninput=()=>{kuasRadius=+rng.value;lbl.textContent=`Ukuran area: ${kuasRadius.toFixed(0)}m · Terhapus: ${kuasHitung}`;tanda()};
brP.append(rng);
const rPre=el('div',brP);rPre.className='row';
for(const v of[5,12,25,40])tb(rPre,v+'m',()=>{kuasRadius=v;tanda();renderBrushPanel()}).className=kuasRadius==v?'on':'';
const rT=el('div',brP);rT.className='row';
tb(rT,kuasCustom?'✓ Objek Buatan':'✕ Objek Buatan',()=>{kuasCustom=!kuasCustom;renderBrushPanel()}).className=kuasCustom?'on':'';
tb(rT,kuasBawaan?'✓ Benda Map':'✕ Benda Map',()=>{kuasBawaan=!kuasBawaan;renderBrushPanel()}).className=kuasBawaan?'on':'';
}

function hapusAreaDi(p){
let n=0;
if(kuasCustom){const sisa=[];for(const q of objek){if(Math.hypot(q.o.x-p.x,q.o.z-p.z)<=kuasRadius){scene.remove(q.g);n++}else sisa.push(q)}objek=sisa}
if(kuasBawaan){const h=kumpul(p.x,p.z,kuasRadius);if(h.length){const e={x:+p.x.toFixed(1),z:+p.z.toFixed(1),a:kuasRadius,h:1};terap(h,e);const dekatU=ubah.find(u=>u.h&&Math.hypot(u.x-e.x,u.z-e.z)<Math.max(1.5,kuasRadius*.25)&&Math.abs(u.a-e.a)<2);if(!dekatU)ubah.push(e);n+=h.length}}
if(n>0){kuasHitung+=n;info2.textContent=`${baru?'Map baru':MAPS[map].n}: Kuas Hapus (${kuasRadius}m) · Terhapus ${kuasHitung} objek`;renderBrushPanel()}
}

const MODE={
pilih:'Mode Pilih: ketuk objek untuk edit · seret untuk pindah · 2 jari = zoom',
taruh:'Mode Taruh: ketuk tanah untuk menaruh objek · 2 jari = zoom',
hapusArea:'Mode Hapus Area: seret kuas lingkaran untuk menghapus objek massal',
geser:'Seret titik kuning untuk membelokkan jalan utama (lepas untuk update)',
tambah:'Ketuk dekat garis jalan utama untuk menyisipkan titik baru',
buang:'Ketuk titik kuning untuk menghapus titik jalan utama',
gambar:'Seret jari untuk menambah jalan baru (tidak menghapus jalan bawaan)',
jalanEdit:'Seret titik hijau untuk membelokkan/memperpanjang jalan tambahan',
sungai:'Seret jari untuk menarik sungai baru dengan tampilan air PBR',
sungaiEdit:'Seret titik biru untuk menggeser bentuk sungai'
};

const panelJalan=()=>panelOp('🛣 Jalan & Sungai (PBR)',d=>{
el('small',d,'Tambah jalan baru tanpa menghapus jalan bawaan (gaya TheoTown / CoC).');
const gr=el('div',d);
for(const[n,m]of[
['➕ Tarik Jalan Baru','gambar'],
['🖐 Edit Jalan Baru','jalanEdit'],
['✋ Belokkan Jalan Utama','geser'],
['➕ Sisip Titik Utama','tambah'],
['➖ Hapus Titik Utama','buang'],
['🌊 Tarik Sungai','sungai'],
['🖐 Edit Titik Sungai','sungaiEdit']
])tb(gr,n,()=>{pakai(m);tutupOp()}).className=mode==m?'on':'';
const jwr=el('div',d);jwr.className='rngRow';
const jwl=el('span',jwr,`Lebar jalan baru: ${lebarJalan}m`);
const jws=document.createElement('input');jws.type='range';jws.min='3';jws.max='12';jws.step='0.5';jws.value=lebarJalan;
jws.oninput=()=>{lebarJalan=+jws.value;jwl.textContent=`Lebar jalan baru: ${lebarJalan}m`};
jwr.append(jws);
const wr=el('div',d);wr.className='rngRow';
const wl=el('span',wr,`Lebar sungai: ${lebarSungai}m`);
const ws=document.createElement('input');ws.type='range';ws.min='3';ws.max='22';ws.step='0.5';ws.value=lebarSungai;
ws.oninput=()=>{lebarSungai=+ws.value;wl.textContent=`Lebar sungai: ${lebarSungai}m`};
wr.append(ws);
const dr=el('div',d);
tb(dr,'↶ Hapus Jalan Baru Terakhir',()=>{const jl=K['jalur'+map];if(jl&&jl.jalan&&jl.jalan.length){jl.jalan.pop();jalanAktif=jl.jalan.length-1;ulang()}});
tb(dr,'↶ Hapus Sungai Terakhir',()=>{const s=K['sungai'+map];if(s&&s.daftar.length){s.daftar.pop();sungaiAktif=s.daftar.length-1;ulang()}});
tb(dr,'🗑 Hapus Semua Sungai',()=>{K['sungai'+map]={daftar:[]};sungaiAktif=-1;ulang()});
tb(dr,'⟲ Reset Jalan Utama Asli',()=>{delete K['jalan'+map];hapusJalan=true;jalanDiubah=false;MAPS[map].p=asliP[map];titik=simpul(asliP[map]);ulang()})});

function simpul(p){const h=[p[0]];for(const q of p){const a=h[h.length-1];if(Math.hypot(q[0]-a[0],q[1]-a[1])>=30)h.push(q)}return h}
function tanda(){if(bantu)scene.remove(bantu);bantu=new T.Group();bantu.userData.air=1;
const editJalan=mode=='geser'||mode=='tambah'||mode=='buang';
if(editJalan&&titik.length){const geo=new T.SphereGeometry(Math.max(2.2,lihat.h/62),8,6),mm=new T.MeshBasicMaterial({color:0xffd23a,depthTest:false});titik.forEach(p=>{const s=new T.Mesh(geo,mm);s.position.set(p[0],3.2,p[1]);s.renderOrder=9;bantu.add(s)});bantu.add(new T.Line(new T.BufferGeometry().setFromPoints([...titik,titik[0]].map(p=>V(p[0],3.2,p[1]))),new T.LineBasicMaterial({color:0xffffff,depthTest:false})))}
if(mode=='jalanEdit'||(mode=='gambar'&&!baru)){const daftar=(K['jalur'+map]||{}).jalan||[];daftar.forEach((raw,ji)=>{const pts=normalJalan(raw).p;if(!pts.length)return;const rH=Math.max(2.4,lihat.h/58),geo=new T.SphereGeometry(rH,8,6),mm=new T.MeshBasicMaterial({color:ji==jalanAktif?0x35ff8a:0x8be26a,depthTest:false}),mmEnd=new T.MeshBasicMaterial({color:0xffe23a,depthTest:false});pts.forEach((p,pi)=>{const end=pi==0||pi==pts.length-1;const s=new T.Mesh(geo,end?mmEnd:mm);s.position.set(p[0],3.4,p[1]);s.renderOrder=10;bantu.add(s)});bantu.add(new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p=>V(p[0],3.4,p[1]))),new T.LineBasicMaterial({color:0x35ff8a,depthTest:false})))})}
if(mode=='sungaiEdit'){const daftar=(K['sungai'+map]||{}).daftar||[];daftar.forEach((raw,si)=>{const pts=normalSungai(raw).p;if(!pts.length)return;const geo=new T.SphereGeometry(Math.max(2.2,lihat.h/62),8,6),mm=new T.MeshBasicMaterial({color:si==sungaiAktif?0x35e5ff:0x4aa8ff,depthTest:false});pts.forEach(p=>{const s=new T.Mesh(geo,mm);s.position.set(p[0],3.2,p[1]);s.renderOrder=9;bantu.add(s)});bantu.add(new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p=>V(p[0],3.2,p[1]))),new T.LineBasicMaterial({color:0x6fe3ff,depthTest:false})))})}
if(previewGaris&&previewGaris.length>1){const wr=mode=='sungai'?lebarSungai:lebarJalan,col=mode=='sungai'?0x35e5ff:0x35ff8a;bantu.add(new T.Line(new T.BufferGeometry().setFromPoints(previewGaris.map(p=>V(p[0],3.6,p[1]))),new T.LineBasicMaterial({color:col,depthTest:false})));const pv=[],pi=[];for(let i=0;i<previewGaris.length;i++){const a=previewGaris[i],b=previewGaris[Math.min(previewGaris.length-1,i+1)],c=previewGaris[Math.max(0,i-1)],dx=b[0]-c[0],dz=b[1]-c[1],l=Math.hypot(dx,dz)||1,nx=dz/l,nz=-dx/l;pv.push(a[0]-nx*wr,1.2,a[1]-nz*wr,a[0]+nx*wr,1.2,a[1]+nz*wr);if(i<previewGaris.length-1){const k=i*2;pi.push(k,k+2,k+1,k+1,k+2,k+3)}}const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(pv,3));pg.setIndex(pi);bantu.add(new T.Mesh(pg,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.32,depthTest:false,side:T.DoubleSide})))}
if(mode=='hapusArea'&&kuasPos){const rg=new T.Mesh(new T.RingGeometry(Math.max(.5,kuasRadius-.7),kuasRadius,48),new T.MeshBasicMaterial({color:0xff4433,depthTest:false,side:T.DoubleSide}));rg.rotation.x=-1.5708;rg.position.set(kuasPos.x,1.4,kuasPos.z);rg.renderOrder=11;bantu.add(rg);const cg=new T.Mesh(new T.CircleGeometry(kuasRadius,48),new T.MeshBasicMaterial({color:0xff4433,transparent:true,opacity:.18,depthTest:false,side:T.DoubleSide}));cg.rotation.x=-1.5708;cg.position.set(kuasPos.x,1.3,kuasPos.z);cg.renderOrder=10;bantu.add(cg)}
if(terpilih){const r=terpilih.g?5*(terpilih.o.s||1):terpilih.e.a+1,e=terpilih.e,o=terpilih.o,c=new T.Mesh(new T.RingGeometry(r,r+1,32),new T.MeshBasicMaterial({color:0x35ff8a,depthTest:false,side:T.DoubleSide}));c.rotation.x=-1.5708;c.position.set(o?o.x:e.x+(e.dx||0),1,o?o.z:e.z+(e.dz||0));bantu.add(c)}
scene.add(bantu)}

function pakai(m){mode=m;previewGaris=null;kuasLast=null;if(m!='pilih')terpilih=null;if(m=='hapusArea')kuasHitung=0;bar();tanda();renderObjPanel();renderBrushPanel()}
async function ulang(){terpilih=null;if(baru){scene=new T.Scene();scene.background=C(0x9fd2f2);lights();const g=mesh(new T.PlaneGeometry(2000,2000),0x6a9c45,0,-.15,0,0,0);g.rotation.x=-1.5708}else{const o=K['obj'+map];K['obj'+map]={daftar:[],ubah};dasar(map);K['obj'+map]=o}
scene.fog=new T.Fog(C(0xbfe0f2),2000,4000);cam.far=4200;cam.updateProjectionMatrix();for(const q of objek)scene.add(q.g);bantu=null;bar();tanda();renderObjPanel()}
async function muatMap(i){map=sel.m=i;baru=false;mode='pilih';jalanDiubah=hapusJalan=false;const o=K['obj'+i]||{};ubah=(o.ubah||[]).map(e=>({...e}));objek=[];await ulang();titik=simpul(MAPS[i].p);for(const d of o.daftar||[]){const c={...d},g=await buat(c).catch(()=>null);if(g)objek.push({o:c,g})}bar()}
async function mulai(){if(!G.h1)return;panel.style.display='none';state='edit';document.body.classList.add('ed');$('menu').style.display='none';eb.style.display='block';lihat={x:0,z:0,h:220};await muatMap(MAPS[sel.m]?sel.m:0)}
function selesai(){map=null;tutupOp();objP.style.display='none';brP.style.display='none';eb.style.display='none';document.body.classList.remove('ed');state='menu';N=600;$('menu').style.display='flex';size();lobby()}
function ubahPilih(f,skipPanel){if(!terpilih)return alert_('Pilih objek dulu lewat tombol 👆 Pilih');if(terpilih.g){const o=terpilih.o,g=terpilih.g;f(o);g.position.set(o.x,o.y||0,o.z);g.rotation.y=o.r||0;g.scale.setScalar(o.s||1)}else{f(terpilih.e);terap(terpilih.h,terpilih.e)}tanda();if(!skipPanel)renderObjPanel()}
function hapusPilih(){if(!terpilih)return alert_('Pilih objek dulu');if(terpilih.g){scene.remove(terpilih.g);objek=objek.filter(q=>q!=terpilih)}else{terpilih.e.h=1;terap(terpilih.h,terpilih.e)}terpilih=null;tanda();renderObjPanel()}
function lebar(f){if(!terpilih||terpilih.g)return;const t=terpilih,e=t.e;terap(t.h,{x:e.x,z:e.z});e.a=Math.max(2,Math.min(60,e.a*f));t.h=kumpul(e.x,e.z,e.a);terap(t.h,e);tanda();renderObjPanel()}
async function simpanSemua(){if(baru){const n=namaMap.value.trim();if(!n||titik.length<4)return alert_('Isi nama dan tarik jalan dulu');const a=K.maps||{daftar:[]},i=10+a.daftar.length;a.daftar.push({i,n,p:titik});if(await simpan('maps',a)){tombolMap();await muatMap(i);alert_('Map baru tersimpan')}return}
let ok=await simpan('obj'+map,{daftar:objek.map(q=>q.o),ubah});if(jalanDiubah)ok=await simpan('jalan'+map,{p:MAPS[map].p})&&ok;else if(hapusJalan){await SB.from('konten').delete().eq('id','jalan'+map)}ok=await simpan('sungai'+map,K['sungai'+map]||{daftar:[]})&&ok;ok=await simpan('jalur'+map,K['jalur'+map]||{jalan:[],sungai:[]})&&ok;if(ok)alert_('Tersimpan untuk semua pemain')}

function bar(){alat.textContent='';info2.textContent=`${baru?'Map baru':MAPS[map].n}: ${MODE[mode]}`;const b=(t,f,on)=>{const x=tb(alat,t,f);if(on)x.className='on';return x};
b('👆 Pilih',()=>pakai('pilih'),mode=='pilih');
b('📦 Objek',panelObjek,mode=='taruh');
b('🧹 Hapus',()=>pakai('hapusArea'),mode=='hapusArea');
b('🛣 Jalan/Sungai',panelJalan,mode!='pilih'&&mode!='taruh'&&mode!='hapusArea');
b('🔍＋',()=>{lihat.h=Math.max(30,lihat.h*.72);tanda()});
b('🔍－',()=>{lihat.h=Math.min(1200,lihat.h/.72);tanda()});
b('💾 Simpan',simpanSemua);
b('🗺 Ganti',()=>{const ids=Object.keys(MAPS).map(Number);muatMap(ids[(ids.indexOf(map)+1)%ids.length])});
b('➕ Map',()=>{baru=true;titik=[];objek=[];ubah=[];mode='gambar';namaMap.value='';ulang()});
if(baru)alat.append(namaMap);else b('🎵 Musik',()=>pilih('audio/*',async(f,url)=>{const m=K.musik||{};m[map]=url;if(await simpan('musik',m))alert_('Musik map diganti')}));
b('✕',selesai)}

const ray=new T.Raycaster(),arah=e=>ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam),tanah=e=>{arah(e);return ray.ray.at(-ray.ray.origin.y/ray.ray.direction.y,V(0,0,0))};
function kena(e){arah(e);for(const h of ray.intersectObjects(scene.children,true)){let o=h.object;const q=objek.find(k=>{let a=o;while(a&&a!=k.g)a=a.parent;return !!a});if(q)return q;let lm=o;while(lm&&lm.parent!=scene)lm=lm.parent;if(lm&&lm.userData&&lm.userData.landmark)o=lm;if(o.parent!=scene||!bawaan(o))continue;const p=V(0,0,0);if(o.isInstancedMesh){const m=new T.Matrix4();o.getMatrixAt(h.instanceId,m);p.setFromMatrixPosition(m)}else p.copy(o.position);
let r=ubah.find(u=>!u.h&&Math.hypot(u.x+(u.dx||0)-p.x,u.z+(u.dz||0)-p.z)<=u.a);if(r){const s={...r};terap(kumpul(r.x+(r.dx||0),r.z+(r.dz||0),r.a*(r.s||1)),{x:r.x+(r.dx||0),z:r.z+(r.dz||0),dx:-(r.dx||0),dz:-(r.dz||0),s:1/(r.s||1),r:-(r.r||0)});const h2=kumpul(r.x,r.z,r.a);terap(h2,s);return{e:r,h:h2}}
r={x:+p.x.toFixed(2),z:+p.z.toFixed(2),a:3};const hh=kumpul(r.x,r.z,r.a);ubah.push(r);return{e:r,h:hh}}return null}
const cv=R.domElement,dekatArr=(arr,p)=>{let k=-1,m=Math.max(11,lihat.h/16);arr.forEach((t,i)=>{const d=Math.hypot(t[0]-p.x,t[1]-p.z);if(d<m){m=d;k=i}});return k};
const dekatSegmen=(arr,p)=>{let k=0,m=1e9;arr.forEach((a,i)=>{const c=arr[(i+1)%arr.length],dx=c[0]-a[0],dz=c[1]-a[1],l2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.z-a[1])*dz)/l2)),d=Math.hypot(p.x-a[0]-dx*t,p.z-a[1]-dz*t);if(d<m){m=d;k=i}});return k};
const pakaiJalan=()=>{if(baru){tanda();return}if(titik.length<4)return;MAPS[map].p=titik.map(p=>[...p]);K['jalan'+map]={p:MAPS[map].p};jalanDiubah=true;ulang()};

// ----- Multi-touch pinch-to-zoom (2 jari) + mouse wheel zoom -----
const jari=new Map();let pinchDist=0,pinchH=220,sedangPinch=false;
const jarakJari=()=>{const a=[...jari.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
cv.addEventListener('wheel',e=>{if(state!='edit')return;e.preventDefault();lihat.h=Math.max(30,Math.min(1200,lihat.h*(e.deltaY>0?1.15:0.87)));tanda()},{passive:false});

cv.addEventListener('pointerdown',e=>{if(state!='edit')return;tutupOp();
jari.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(jari.size>=2){sedangPinch=true;ptr=null;pinchDist=Math.max(10,jarakJari());pinchH=lihat.h;return}
const p=tanah(e);ptr={x:e.clientX,y:e.clientY,gerak:0,q:[[+p.x.toFixed(1),+p.z.toFixed(1)]],k:-1,si:-1,b:null};
if(mode=='geser')ptr.k=dekatArr(titik,p);
if(mode=='tambah'&&titik.length>2){const k=dekatSegmen(titik,p);titik.splice(k+1,0,ptr.q[0]);ptr.k=k+1;tanda()}
if(mode=='jalanEdit'){const daftar=(K['jalur'+map]||{}).jalan||[];for(let i=daftar.length-1;i>=0;i--){const pts=normalJalan(daftar[i]).p,k=dekatArr(pts,p);if(k>=0){ptr.ji=i;ptr.k=k;jalanAktif=i;tanda();break}}}
if(mode=='sungaiEdit'){const daftar=(K['sungai'+map]||{}).daftar||[];for(let i=daftar.length-1;i>=0;i--){const pts=normalSungai(daftar[i]).p,k=dekatArr(pts,p);if(k>=0){ptr.si=i;ptr.k=k;sungaiAktif=i;tanda();break}}}
if(mode=='hapusArea'){kuasPos=p;kuasLast=[p.x,p.z];hapusAreaDi(p);tanda()}
if(mode=='pilih'){const h=kena(e);if(h){terpilih=h;ptr.b=h;tanda();renderObjPanel()}}
try{cv.setPointerCapture(e.pointerId)}catch(err){}});

cv.addEventListener('pointermove',e=>{if(state!='edit')return;
if(jari.has(e.pointerId))jari.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(jari.size>=2){const d=Math.max(10,jarakJari());lihat.h=Math.max(30,Math.min(1200,pinchH*(pinchDist/d)));tanda();return}
if(sedangPinch)return;
if(!ptr){if(mode=='hapusArea'){kuasPos=tanah(e);tanda()}return}
if(mode=='hapusArea'){const p=tanah(e);kuasPos=p;ptr.gerak=1;if(!kuasLast||Math.hypot(p.x-kuasLast[0],p.z-kuasLast[1])>=Math.max(2,kuasRadius*.25)){kuasLast=[p.x,p.z];hapusAreaDi(p)}tanda();return}
const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;if(!ptr.gerak&&Math.hypot(dx,dy)<6)return;ptr.gerak=1;const p=tanah(e),xy=[+p.x.toFixed(1),+p.z.toFixed(1)];
if(mode=='gambar'||mode=='sungai'){const a=ptr.q[ptr.q.length-1];if(Math.hypot(xy[0]-a[0],xy[1]-a[1])>=12){ptr.q.push(xy);previewGaris=ptr.q;if(mode=='gambar'&&baru)titik=ptr.q;let tot=0;for(let i=1;i<ptr.q.length;i++)tot+=Math.hypot(ptr.q[i][0]-ptr.q[i-1][0],ptr.q[i][1]-ptr.q[i-1][1]);info2.textContent=`${baru?'Map baru':MAPS[map].n}: ${mode=='sungai'?'Sungai':'Jalan baru'} (${Math.round(tot)}m · ${ptr.q.length} titik)`;tanda()}return}
if(mode=='jalanEdit'&&ptr.ji>=0&&ptr.k>=0){const daftar=K['jalur'+map].jalan,item=normalJalan(daftar[ptr.ji]);item.p[ptr.k]=xy;daftar[ptr.ji]=item;tanda()}
else if(mode=='sungaiEdit'&&ptr.si>=0&&ptr.k>=0){const daftar=K['sungai'+map].daftar,item=normalSungai(daftar[ptr.si]);item.p[ptr.k]=xy;daftar[ptr.si]=item;tanda()}
else if(ptr.k>=0){titik[ptr.k]=xy;tanda()}
else if(ptr.b){const a=ptr.q[0],d=[xy[0]-a[0],xy[1]-a[1]];ptr.q[0]=xy;ubahPilih(o=>{if(ptr.b.g){o.x=+(o.x+d[0]).toFixed(1);o.z=+(o.z+d[1]).toFixed(1)}else{o.dx=+((o.dx||0)+d[0]).toFixed(1);o.dz=+((o.dz||0)+d[1]).toFixed(1)}})}
else{const f=lihat.h/innerHeight*1.3;lihat.x+=dx*f;lihat.z+=dy*f}
ptr.x=e.clientX;ptr.y=e.clientY});

function lepasPointer(e){if(state!='edit')return;
jari.delete(e.pointerId);
if(sedangPinch){if(jari.size==0)sedangPinch=false;ptr=null;return}
if(!ptr)return;const q=ptr;ptr=null;previewGaris=null;
if(mode=='hapusArea'){kuasLast=null;tanda();return}
if(mode=='gambar'){if(baru){if(q.q.length>3){titik=q.q;pakaiJalan()}else tanda()}else if(q.q.length>1){const jl=K['jalur'+map]||(K['jalur'+map]={jalan:[],sungai:[]});jl.jalan=jl.jalan||[];const item={p:q.q,w:lebarJalan};jl.jalan.push(item);jalanAktif=jl.jalan.length-1;jalanRealistis(item.p,false,item.w,true);bar();tanda();alert_('Jalan tambahan ditambahkan (jalan bawaan tetap aman)')}else tanda();return}
if(mode=='jalanEdit'){if(q.ji>=0&&q.k>=0&&q.gerak)ulang();return}
if(mode=='sungai'){if(q.q.length>1){const s=K['sungai'+map]||(K['sungai'+map]={daftar:[]}),item={p:q.q,w:lebarSungai};s.daftar.push(item);sungaiAktif=s.daftar.length-1;sungaiGambar(item);bar();tanda()}return}
if(mode=='sungaiEdit'){if(q.si>=0&&q.k>=0&&q.gerak)ulang();return}
if(mode=='buang'){const k=dekatArr(titik,tanah(e));if(k>=0&&titik.length>4){titik.splice(k,1);pakaiJalan()}return}
if(mode=='geser'||mode=='tambah'){if(q.k>=0&&(q.gerak||mode=='tambah'))pakaiJalan();return}
if(mode=='pilih'){if(q.gerak||q.b)return;terpilih=null;tanda();renderObjPanel();return}
// mode == 'taruh': ketuk tanah hanya menaruh objek baru
if(q.gerak)return;
if(objek.length>=300)return alert_('Maksimal 300 benda per map');
const p=tanah(e),o={m:merek,x:+p.x.toFixed(1),y:0,z:+p.z.toFixed(1),r:0,s:1},g=buat(o).then(gr=>{if(gr){terpilih={o,g:gr};objek.push(terpilih);tanda();renderObjPanel()}}).catch(()=>alert_('Model gagal dimuat'));
return g}
cv.addEventListener('pointerup',lepasPointer);
cv.addEventListener('pointercancel',lepasPointer);

let lastEd=0;const putar=loop;loop=function(t){const dt=Math.min(.1,(t-lastEd)/1000)||0;lastEd=t;
if(JL&&JL.air&&JL.air.map){JL.air.map.offset.y-=dt*.28;if(JL.air.normalMap)JL.air.normalMap.offset.y-=dt*.36}
if(state!='edit')return putar(t);requestAnimationFrame(loop);cam.position.set(lihat.x,lihat.h,lihat.z-lihat.h*.75);cam.lookAt(lihat.x,0,lihat.z);if(sun){sun.position.set(lihat.x+30,80,lihat.z+20);sun.target.position.set(lihat.x,0,lihat.z)}R.render(scene,cam)};
SB.from('konten').select('id,data').then(({data})=>{for(const r of data||[])K[r.id]=r.data;tombolMap()});
let n=0;setInterval(()=>{if(user&&state=='menu'&&n++%8==0)status()},2000);
})();
