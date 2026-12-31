// Balap Nusantara: musik dengan jeda, dan animasi pembuka balapan
(function(){
// ===== MUSIK =====
if(P.music==null)P.music=1;
const JEDA=90000,track=src=>{const a=new Audio(src);a.preload='auto';a.tunggu=0;a.onended=()=>{a.tunggu=Date.now()+JEDA};return a},lobi=track('lobby.mp3'),solo=track('surakarta.mp3'),colo=track('colomadu.mp3');
const semua=[lobi,solo,colo];
window.laguBawaan=[solo,colo];
window.semuaLagu=semua;
window.hentiLaguBawaan=()=>{for(const a of semua){if(!a.paused)a.pause()}};
let balapLama=null,mainPending=false;
setInterval(()=>{const balap=state=='race'||state=='end';
if(state=='race'&&me&&me!==balapLama){balapLama=me;for(const a of[solo,colo]){a.currentTime=0;a.tunggu=0}}
const pakaiDev=!!(window.laguDev&&balap);
const mau=!P.music||document.hidden||window.introAktif||pakaiDev?null:state=='menu'?lobi:balap?(sel.m?colo:solo):null;
for(const a of semua){if(a!==mau){if(!a.paused)a.pause();continue}const v=Math.max(0,Math.min(1,+$('mv').value));if(Math.abs(a.volume-v)>0.01)a.volume=v;if(a.paused&&!mainPending&&Date.now()>=a.tunggu){mainPending=true;a.play().then(()=>{mainPending=false}).catch(()=>{mainPending=false})}}
if(mg)mg.gain.value=0},300);
const sm=el('select',pages[4][1]);sm.setAttribute('aria-label','Lagu');sm.add(new Option('Lagu: ON',1));sm.add(new Option('Lagu: OFF',0));sm.value=P.music;sm.onchange=()=>{P.music=+sm.value;save()};

// ===== ANIMASI PEMBUKA =====
const layar=el('div',document.body);layar.style.cssText='position:fixed;inset:0;z-index:4;display:none;pointer-events:none;border-top:24px solid #000;border-bottom:24px solid #000';
const judul=el('h2',layar);judul.style.cssText='position:absolute;left:18px;bottom:6px;margin:0;color:#ffd76a;text-shadow:0 2px 6px #000';
const lewati=el('button',layar,'Lewati ▶▶');lewati.style.cssText='position:absolute;right:14px;bottom:10px;pointer-events:auto';
let intro=null,sudah=null,tunggu=null;
const tampil=v=>{for(const id of['ctl','hud','map'])$(id).style.visibility=v?'visible':'hidden'};
function selesai(){if(!intro)return;intro=null;layar.style.display='none';tampil(1);normal();camH=me.h;time=-3;if(state=='race')play(Rev);if(tunggu){tunggu();tunggu=null}}
lewati.onclick=()=>{if(!MP.on)selesai()};
const normal=()=>{if(sel.m==2&&scene){scene.fog.far=800;cam.far=900;cam.updateProjectionMatrix()}},halus=u=>u<0?0:u>1?1:u*u*(3-2*u),campur=(a,b,u)=>a.clone().lerp(b,u);
function jalan(u){const i=((me.i-190+Math.round(190*u))%N+N)%N,a=S[i],d=S[(i+28)%N];
return[V(a.p.x+a.n.x*5,15-8*u,a.p.z+a.n.z*5),V(d.p.x,3,d.p.z)]}
function ikon(u){const c=sel.m?V(30,6,-55):V(0,6,0),r=sel.m?75:105,s=(sel.m?.3:2.4)+u*1.5;return[V(c.x+Math.sin(s)*r,48-14*u,c.z+Math.cos(s)*r),c]}
function mobil(){const f=V(Math.sin(me.h),0,Math.cos(me.h)),p=me.p;return P.cam?[p.clone().addScaledVector(f,sel.v?-.1:-.35).add(V(0,sel.v?2.2:2.4,0)),p.clone().addScaledVector(f,14).add(V(0,1.3,0))]:[p.clone().addScaledVector(f,-8.5).add(V(0,4,0)),p.clone().addScaledVector(f,6).add(V(0,1.5,0))]}
// ===== ANIMASI RODA & BELOK SEMUA KENDARAAN =====
const NAMA_RODA=/^(wheel_(fl|fr|rl|rr)|frontwheel|rearwheel)$/i;
const NAMA_BELOK_BUGGY=/^wheel_(fl|fr)$/i;
const MAX_BELOK=.48; // ~27.5 derajat
function ambilRoda(c){
if(c.__roda)return c.__roda;
const daftar=[],depan=[];let pivot=null,setir=null;
if(c.o)c.o.traverse(n=>{
const nm=n.name||'';
if(NAMA_RODA.test(nm)){
if(n.userData.__baseRx===undefined){n.userData.__baseRx=n.rotation.x;n.userData.__baseRy=n.rotation.y;n.rotation.order='YXZ'}
daftar.push(n);
if(NAMA_BELOK_BUGGY.test(nm))depan.push(n);
}
if(/^steeringpivot$/i.test(nm)){if(n.userData.__baseRy===undefined)n.userData.__baseRy=n.rotation.y;pivot=n}
if(/^steeringwheel$/i.test(nm)){if(n.userData.__baseRz===undefined)n.userData.__baseRz=n.rotation.z;setir=n}
});
c.__roda=daftar;c.__rodaDepan=depan;c.__pivotBelok=pivot;c.__setir=setir;
c.__rodaSudut=0;c.__belok=0;c.__prevH=c.h||0;
c.__rodaJari=(c.vh&&c.vh.n==='Skuter')?.33:.52;
return daftar}
let tlRoda=0;
function putarRoda(t){
const dt=Math.min(.1,(t-tlRoda)/1000)||0;tlRoda=t;
if(state!='race'||!cars||!cars.length)return;
for(const c of cars){
const roda=ambilRoda(c);if(!roda.length)continue;
const sp=c.sp||0;
// Saat direm (tombol rem K.b pada kendaraan pemain) atau berhenti, roda ikut berhenti berputar
const rem=typeof K!='undefined'&&c===me&&K.b;
if(rem||Math.abs(sp)<0.08){
if(rem&&Math.abs(sp)>1)c.__rodaSudut+=(sp/c.__rodaJari)*dt*0.18;
}else{
c.__rodaSudut+=(sp/c.__rodaJari)*dt}
for(const w of roda)w.rotation.x=w.userData.__baseRx+c.__rodaSudut;
// Animasi belok roda depan: kiri = +Y, kanan = -Y (sesuai arah heading c.h)
let target=0;
if(typeof K!='undefined'&&c===me){
target=((K.l?1:0)-(K.r?1:0))*MAX_BELOK;
}else if(dt>0.001){
let dh=(c.h||0)-(c.__prevH||0);
while(dh>Math.PI)dh-=6.283185;while(dh<-Math.PI)dh+=6.283185;
target=Math.max(-MAX_BELOK,Math.min(MAX_BELOK,(dh/dt)*.28));
}
c.__prevH=c.h||0;
const halus=Math.min(1,dt*12);
c.__belok+=(target-c.__belok)*halus;
for(const w of c.__rodaDepan)w.rotation.y=w.userData.__baseRy+c.__belok;
if(c.__pivotBelok)c.__pivotBelok.rotation.y=c.__pivotBelok.userData.__baseRy+c.__belok;
if(c.__setir)c.__setir.rotation.z=c.__setir.userData.__baseRz+c.__belok*1.3}}

const asli=loop;
loop=function(t){
putarRoda(t);
if(state=='race'&&me&&me!==sudah){sudah=me;intro={mulai:t};layar.style.display='block';tampil(0);judul.textContent=MAPS[sel.m].n;lewati.hidden=!!MP.on}
if(intro&&state!='race'){layar.style.display='none';tampil(1);normal();$('ctl').style.display=state=='pause'?'none':$('ctl').style.display;intro=null;if(tunggu){tunggu();tunggu=null}}
if(!intro)return asli(t);
requestAnimationFrame(loop);const dt=Math.min(.1,(t-last)/1000)||0;last=t;const d=(t-intro.mulai)/1000;
for(const c of cars){c.o.position.copy(c.p);c.o.rotation.y=c.h;c.mx.update(dt)}
let pos,T_=8.8;if(sel.m==2){T_=24;scene.fog.far=2600;cam.far=2800;cam.updateProjectionMatrix();
const atas=u=>[V(Math.sin(u*1.6)*220,620-u*90,-520+u*60),V(0,0,30)],terbang=u=>{const i=((me.i+Math.round(N*u))%N+N)%N,a=S[i].p,k=S[(i+90)%N].p;return[V(a.x-(k.x-a.x)*.5,70,a.z-(k.z-a.z)*.5),V(k.x,0,k.z)]},mix=(a,b,u)=>[campur(a[0],b[0],u),campur(a[1],b[1],u)];
if(d<5)pos=atas(d/5);else if(d<6.5)pos=mix(atas(1),terbang(0),halus((d-5)/1.5));else if(d<21)pos=terbang((d-6.5)/14.5);else pos=mix(terbang(1),mobil(),halus((d-21)/3));
judul.textContent='Jogja · '+(d<6.5?'Peta lintasan':'Kenali medannya')}else if(d<3)pos=ikon(d/3);else if(d<7)pos=jalan(halus((d-3)/4));else{const a=jalan(1),b=mobil(),u=halus((d-7)/1.8);pos=[campur(a[0],b[0],u),campur(a[1],b[1],u)]}
if(cam.fov!=65){cam.fov=65;cam.updateProjectionMatrix()}me.d.visible=true;cam.position.copy(pos[0]);cam.lookAt(pos[1]);
sun.position.copy(pos[1]).add(V(30,55,20));sun.target.position.copy(pos[1]);R.render(scene,cam);
if(d>=T_)selesai()};
// Mabar: kirim "siap" setelah animasi selesai agar start tetap serentak
const mulaiAsli=start;
start=async function(){await mulaiAsli();if(state=='race')await new Promise(ok=>{tunggu=ok})};
})();
