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

// ===== PILIHAN BAHASA (20 BAHASA) — TERMASUK TOMBOL GAMBAR LOBBY (JUDUL TETAP) =====
const cssI18n=document.createElement('style');cssI18n.textContent=`
body.i18n-on #cats button:nth-child(-n+6){
  position:relative!important;overflow:hidden!important;font-size:0!important;
}
body.i18n-on #cats button:nth-child(-n+6)::after{
  content:attr(data-lbl);
  position:absolute;left:26.5%;right:5.5%;top:18%;bottom:19%;
  display:flex;align-items:center;justify-content:flex-start;padding-left:3px;
  background:linear-gradient(180deg,#f2ad33 0%,#e69324 52%,#dc7c19 100%);
  border-radius:3px;
  font-size:clamp(8px,calc(var(--w)*.046),13px);
  font-weight:800;color:#fff;line-height:1;
  text-shadow:0 1px 2px #4a1c00,0 1px 3px #000a;
  text-transform:uppercase;letter-spacing:.2px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  pointer-events:none;box-sizing:border-box;
}
body.i18n-on #menu #go:not(:disabled){
  position:sticky!important;overflow:hidden!important;font-size:0!important;
}
body.i18n-on #menu #go:not(:disabled)::after{
  content:attr(data-lbl);
  position:absolute;left:21%;right:21%;top:16%;bottom:17%;
  display:flex;align-items:center;justify-content:center;
  background:linear-gradient(180deg,#6ec448 0%,#3a9e33 52%,#207825 100%);
  border-radius:5px;
  font-size:clamp(12px,calc(var(--w)*.074),20px);
  font-weight:900;color:#fff;line-height:1;
  text-shadow:0 2px 3px #0c3d15;
  letter-spacing:.5px;white-space:nowrap;
  pointer-events:none;box-sizing:border-box;
}
body.i18n-on #info{position:relative!important}
body.i18n-on #info::before{
  content:attr(data-hdr);
  position:absolute;left:27%;right:27%;top:3%;height:19%;
  display:flex;align-items:center;justify-content:center;
  background:#713c21;border-radius:3px;
  color:#ffd76a;font-weight:800;font-size:calc(var(--w)*.036);
  letter-spacing:.4px;white-space:nowrap;overflow:hidden;
  pointer-events:none;box-sizing:border-box;
}
`;document.head.append(cssI18n);

const LANGS=[
['id','🇮🇩 Bahasa Indonesia'],
['en','🇬🇧 English'],
['jv','🇮🇩 Basa Jawa'],
['su','🇮🇩 Basa Sunda'],
['ms','🇲🇾 Bahasa Melayu'],
['ja','🇯🇵 日本語 (Japanese)'],
['ko','🇰🇷 한국어 (Korean)'],
['zh','🇨🇳 中文 (Chinese)'],
['ar','🇸🇦 العربية (Arabic)'],
['es','🇪🇸 Español (Spanish)'],
['fr','🇫🇷 Français (French)'],
['de','🇩🇪 Deutsch (German)'],
['pt','🇧🇷 Português (Portuguese)'],
['hi','🇮🇳 हिन्दी (Hindi)'],
['th','🇹🇭 ไทย (Thai)'],
['vi','🇻🇳 Tiếng Việt (Vietnamese)'],
['ru','🇷🇺 Русский (Russian)'],
['it','🇮🇹 Italiano (Italian)'],
['nl','🇳🇱 Nederlands (Dutch)'],
['tr','🇹🇷 Türkçe (Turkish)']
];
const ICON_CAT=['⛑','🚗','🗺','🏁','⚙','🛒'];
const DICT={
en:{"Kemampuan":"Abilities","Efek Drift":"Drift Effects","Peti & Kunci":"Crate & Keys","Spin Wheel · 100 koin":"Spin Wheel · 100 coins","Turbo Start":"Turbo Start","dorongan 2 detik saat start":"2s boost at race start","Perisai":"Shield","menahan 1 jebakan per balapan":"blocks 1 trap per race","Skill Cepat":"Quick Skill","cooldown skill 15% lebih singkat":"15% shorter skill cooldown","Debu biasa":"Classic Dust","Debu emas":"Golden Dust","Biru Garuda":"Garuda Blue","Merah membara":"Blazing Red","Sudah dimiliki":"Owned","Peti Nusantara":"Archipelago Crate","100 koin 40% · 250 koin 30% · warna efek 20% · kemampuan 10%":"100 coins 40% · 250 coins 30% · drift color 20% · ability 10%","Peluang: 100 koin 40% · 250 koin 30% · warna efek 20% · kemampuan 10%":"Odds: 100 coins 40% · 250 coins 30% · drift color 20% · ability 10%","Buka · 1":"Open · 1","Kunci":"Key","Untuk membuka peti":"Used to open crates","Klik peti untuk buka":"Tap the crate to open","Membuka…":"Opening…","Ambil":"Claim","koleksi sudah lengkap":"collection complete","1 koin":"1 coin","1 kunci":"1 key","30 koin":"30 coins","50 koin":"50 coins","80 koin":"80 coins","100 koin":"100 coins","150 koin":"150 coins","200 koin":"200 coins","250 koin":"250 coins","300 koin":"300 coins","400 koin":"400 coins","Kustom Tombol":"Custom Buttons","Geser tombol untuk memindahkan":"Drag a button to move it","Ukuran":"Size","Kejelasan":"Opacity","Keluar":"Exit","Reset":"Reset","Simpan":"Save","Kiri":"Left","Kanan":"Right","Mundur":"Reverse","Rem":"Brake","Gas":"Gas","Beli kunci":"Buy key","Warna asap drift":"Drift smoke color","Dipakai":"Equipped","✔ Dipakai":"✔ Equipped","Pakai":"Equip","Tutup toko":"Close shop","Dimiliki":"Owned","Gratis":"Free","Cari":"Search","Tambah":"Add","ingin berteman":"wants to be friends","Di tim":"In party","Mulai Mabar":"Start Party","▶ Mulai Mabar":"▶ Start Party","Menunggu ketua memulai…":"Waiting for host to start…","Keluar tim":"Leave party","Pakai kode room":"Use room code","Terima":"Accept","Tolak":"Decline","Tim penuh":"Party is full","Pemain tidak ditemukan":"Player not found","Ketik minimal 2 huruf":"Type at least 2 characters","Sudah berteman atau menunggu konfirmasi":"Already friends or pending","Belum ada teman. Cari lewat 🔍.":"No friends yet. Search via 🔍.","Tidak ada permintaan pertemanan.":"No friend requests.","Nama akun atau ID Pemain":"Account name or Player ID","Buat room atau masukkan kode.":"Create a room or enter code.","Kode room":"Room code","Kamera TPP":"TPP Camera","Kamera FPP":"FPP Camera","Tombol kecil":"Small Buttons","Tombol sedang":"Medium Buttons","Tombol besar":"Large Buttons","Grafis normal":"Normal Graphics","Grafis hemat":"Low Graphics","Kemudi halus":"Smooth Steering","Kemudi normal":"Normal Steering","Kemudi tajam":"Sharp Steering","Tombol samar":"Faint Buttons","Tombol normal":"Normal Opacity","Tombol jelas":"Clear Buttons",'MULAI':'START ▶','Karakter':'Character','Kendaraan':'Vehicle','Peta':'Map','Balapan':'Race','Pengaturan':'Settings','Toko':'Shop','Mabar Online':'Online Play','Chat Global':'Global Chat','Jaringan Lokal':'Local Net','INFO & SKILL':'INFO & SKILLS','Lagu: ON':'Music: ON','Lagu: OFF':'Music: OFF','Mode':'Mode','Jumlah lap':'Laps','Kamera':'Camera','Ukuran tombol':'Button Size','Kualitas grafis':'Graphics','Sensitivitas kemudi':'Steering','Transparansi tombol':'Opacity','Tutup':'Close','✕ Tutup':'✕ Close','Batal':'Cancel','Kembali':'Back','Masuk':'Login','Daftar':'Register','Akun / Keluar':'Account / Logout','Main sebagai tamu':'Play as guest','Buka crate':'Open crate','Crate · 1 kunci':'Crate · 1 key','Beli kunci · 150 koin':'Buy key · 150 coins','PUTAR':'SPIN','Berputar…':'Spinning…','Warna efek drift':'Drift effect color','Kemampuan (pakai satu)':'Ability (equip one)','Koin belum cukup':'Not enough coins','Kunci habis':'Out of keys','Credits':'Credits','Buat room':'Create room','Gabung':'Join','Mulai balapan':'Start race','Menyiapkan arena…':'Preparing arena…','Menghubungkan…':'Connecting…','Memproses…':'Processing…','Finis! Menunggu hasil…':'Finished! Waiting…','Lewati ▶▶':'Skip ▶▶','Mode Developer':'Developer Mode','Bahasa':'Language'},
jv:{"Kamera TPP":"Kamera TPP","Kamera FPP":"Kamera FPP","Tombol kecil":"Tombol cilik","Tombol sedang":"Tombol sedheng","Tombol besar":"Tombol gedhe","Grafis normal":"Grafis biasa","Grafis hemat":"Grafis irit","Kemudi halus":"Setir alus","Kemudi normal":"Setir biasa","Kemudi tajam":"Setir tajem","Tombol samar":"Tombol samar","Tombol normal":"Tombol biasa","Tombol jelas":"Tombol cetha",'MULAI':'MIWITI ▶','Karakter':'Tokoh','Kendaraan':'Tumpakan','Peta':'Peta','Balapan':'Balapan','Pengaturan':'Pangaturan','Toko':'Toko','Mabar Online':'Mabar Online','Chat Global':'Obrolan Global','INFO & SKILL':'INFO & SKILL','Lagu: ON':'Tembang: ON','Lagu: OFF':'Tembang: OFF','Jumlah lap':'Puteran','Tutup':'Tutup','✕ Tutup':'✕ Tutup','Batal':'Wurung','Kembali':'Bali','Masuk':'Mlebu','Daftar':'Ndhaftar','Akun / Keluar':'Akun / Metu','Main sebagai tamu':'Dolanan tamu','PUTAR':'PUTER','Koin belum cukup':'Koin durung cukup','Lewati ▶▶':'Liwati ▶▶','Bahasa':'Basa'},
su:{"Kamera TPP":"Kamera TPP","Kamera FPP":"Kamera FPP","Tombol kecil":"Tombol leutik","Tombol sedang":"Tombol sedeng","Tombol besar":"Tombol badag","Grafis normal":"Grafis normal","Grafis hemat":"Grafis hémat","Kemudi halus":"Setir lemes","Kemudi normal":"Setir normal","Kemudi tajam":"Setir seukeut","Tombol samar":"Tombol samar","Tombol normal":"Tombol normal","Tombol jelas":"Tombol jelas",'MULAI':'MIMITEAN ▶','Karakter':'Karakter','Kendaraan':'Kandaraan','Peta':'Peta','Balapan':'Balapan','Pengaturan':'Setelan','Toko':'Toko','Mabar Online':'Mabar Online','Chat Global':'Obrolan Global','INFO & SKILL':'INFO & SKILL','Lagu: ON':'Lagu: ON','Lagu: OFF':'Lagu: OFF','Jumlah lap':'Puteran','Tutup':'Tutup','✕ Tutup':'✕ Tutup','Batal':'Batal','Kembali':'Balik','Masuk':'Asup','Daftar':'Daftar','Akun / Keluar':'Akun / Kaluar','Main sebagai tamu':'Maén tamu','PUTAR':'PUTER','Koin belum cukup':'Koin teu cukup','Lewati ▶▶':'Liwat ▶▶','Bahasa':'Basa'},
ms:{"Kemampuan":"Kebolehan","Efek Drift":"Kesan Drift","Peti & Kunci":"Peti & Kunci","Spin Wheel · 100 koin":"Roda Putar · 100 syiling","dorongan 2 detik saat start":"pecutan 2 saat ketika mula","Perisai":"Perisai","menahan 1 jebakan per balapan":"tahan 1 perangkap setiap perlumbaan","Skill Cepat":"Kemahiran Pantas","cooldown skill 15% lebih singkat":"masa rehat kemahiran 15% lebih singkat","Debu biasa":"Debu biasa","Debu emas":"Debu emas","Biru Garuda":"Biru Garuda","Merah membara":"Merah menyala","Sudah dimiliki":"Sudah dimiliki","Peti Nusantara":"Peti Nusantara","100 koin 40% · 250 koin 30% · warna efek 20% · kemampuan 10%":"100 syiling 40% · 250 syiling 30% · warna kesan 20% · kebolehan 10%","Buka · 1":"Buka · 1","Kunci":"Kunci","Untuk membuka peti":"Untuk membuka peti","Klik peti untuk buka":"Tekan peti untuk buka","Membuka…":"Membuka…","Ambil":"Ambil","Kustom Tombol":"Ubah Butang","Geser tombol untuk memindahkan":"Seret butang untuk alih","Ukuran":"Saiz","Kejelasan":"Kejelasan","Keluar":"Keluar","Reset":"Set semula","Simpan":"Simpan","Beli kunci":"Beli kunci","Warna asap drift":"Warna asap drift","Dipakai":"Dipakai","✔ Dipakai":"✔ Dipakai","Pakai":"Guna","Cari":"Cari","Tambah":"Tambah","ingin berteman":"ingin berkawan","Di tim":"Dalam pasukan","▶ Mulai Mabar":"▶ Mula Main","Menunggu ketua memulai…":"Menunggu ketua mula…","Keluar tim":"Keluar pasukan","Pakai kode room":"Guna kod bilik","Terima":"Terima","Tolak":"Tolak","Tim penuh":"Pasukan penuh","Pemain tidak ditemukan":"Pemain tidak ditemui","Belum ada teman. Cari lewat 🔍.":"Belum ada rakan. Cari guna 🔍.","Tidak ada permintaan pertemanan.":"Tiada permintaan rakan.","Nama akun atau ID Pemain":"Nama akaun atau ID Pemain","Kamera TPP":"Kamera TPP","Kamera FPP":"Kamera FPP","Tombol kecil":"Butang kecil","Tombol sedang":"Butang sederhana","Tombol besar":"Butang besar","Grafis normal":"Grafik biasa","Grafis hemat":"Grafik jimat","Kemudi halus":"Stereng lembut","Kemudi normal":"Stereng biasa","Kemudi tajam":"Stereng tajam","Tombol samar":"Butang pudar","Tombol normal":"Butang biasa","Tombol jelas":"Butang jelas",'MULAI':'MULA ▶','Karakter':'Watak','Kendaraan':'Kenderaan','Peta':'Peta','Balapan':'Lumba','Pengaturan':'Tetapan','Toko':'Kedai','Mabar Online':'Main Online','Chat Global':'Sembang Global','INFO & SKILL':'INFO & SKILL','Lagu: ON':'Lagu: ON','Lagu: OFF':'Lagu: OFF','Jumlah lap':'Pusingan','Tutup':'Tutup','✕ Tutup':'✕ Tutup','Batal':'Batal','Kembali':'Kembali','Masuk':'Log masuk','Daftar':'Daftar','Akun / Keluar':'Akaun / Keluar','Main sebagai tamu':'Main tetamu','PUTAR':'PUSING','Koin belum cukup':'Syiling tidak cukup','Buat room':'Cipta bilik','Gabung':'Sertai','Mulai balapan':'Mula perlumbaan','Lewati ▶▶':'Langkau ▶▶','Bahasa':'Bahasa'},
ja:{"Kemampuan":"アビリティ","Efek Drift":"ドリフト効果","Peti & Kunci":"宝箱と鍵","Spin Wheel · 100 koin":"ルーレット · 100コイン","dorongan 2 detik saat start":"スタート時に2秒間ブースト","Perisai":"シールド","menahan 1 jebakan per balapan":"レースごとにトラップを1回防御","Skill Cepat":"クイックスキル","cooldown skill 15% lebih singkat":"スキルのクールダウン15%短縮","Debu biasa":"通常ダスト","Debu emas":"ゴールドダスト","Biru Garuda":"ガルーダブルー","Merah membara":"ブレイズレッド","Sudah dimiliki":"所持済み","Peti Nusantara":"ヌサンタラ宝箱","Buka · 1":"開ける · 1","Kunci":"鍵","Untuk membuka peti":"宝箱を開けるのに使用","Klik peti untuk buka":"宝箱をタップして開ける","Membuka…":"開封中…","Ambil":"受け取る","Kustom Tombol":"ボタン配置","Geser tombol untuk memindahkan":"ボタンをドラッグして移動","Ukuran":"サイズ","Kejelasan":"透明度","Keluar":"終了","Reset":"リセット","Simpan":"保存","Beli kunci":"鍵を購入","Warna asap drift":"ドリフト煙の色","✔ Dipakai":"✔ 装備中","Pakai":"装備","Cari":"検索","Tambah":"追加","ingin berteman":"フレンド申請","Di tim":"パーティ中","▶ Mulai Mabar":"▶ 開始","Menunggu ketua memulai…":"ホスト待ち…","Keluar tim":"離脱","Pakai kode room":"ルームコード","Terima":"承認","Tolak":"拒否","Belum ada teman. Cari lewat 🔍.":"フレンドがいません。🔍で検索。","Tidak ada permintaan pertemanan.":"申請はありません。","Nama akun atau ID Pemain":"アカウント名またはID","Kamera TPP":"TPPカメラ","Kamera FPP":"FPPカメラ","Tombol kecil":"ボタン小","Tombol sedang":"ボタン中","Tombol besar":"ボタン大","Grafis normal":"標準画質","Grafis hemat":"軽量画質","Kemudi halus":"滑らか","Kemudi normal":"標準ステア","Kemudi tajam":"シャープ","Tombol samar":"薄め","Tombol normal":"標準透明度","Tombol jelas":"くっきり",'MULAI':'スタート ▶','Karakter':'キャラ','Kendaraan':'マシン','Peta':'マップ','Balapan':'レース','Pengaturan':'設定','Toko':'ショップ','Mabar Online':'オンライン','Chat Global':'チャット','INFO & SKILL':'情報・スキル','Lagu: ON':'音楽: ON','Lagu: OFF':'音楽: OFF','Mode':'モード','Jumlah lap':'周回数','Kamera':'カメラ','Ukuran tombol':'ボタンサイズ','Kualitas grafis':'画質','Sensitivitas kemudi':'ハンドル感度','Transparansi tombol':'ボタン透明度','Tutup':'閉じる','✕ Tutup':'✕ 閉じる','Batal':'キャンセル','Kembali':'戻る','Masuk':'ログイン','Daftar':'登録','Akun / Keluar':'アカウント / ログアウト','Main sebagai tamu':'ゲスト','PUTAR':'回す','Koin belum cukup':'コイン不足','Buat room':'ルーム作成','Gabung':'参加','Mulai balapan':'レース開始','Lewati ▶▶':'スキップ ▶▶','Credits':'クレジット','Bahasa':'言語'},
ko:{"Kemampuan":"능력","Efek Drift":"드리프트 효과","Peti & Kunci":"상자와 열쇠","Spin Wheel · 100 koin":"스핀 휠 · 100코인","dorongan 2 detik saat start":"출발 시 2초간 부스트","Perisai":"방패","menahan 1 jebakan per balapan":"레이스당 함정 1회 방어","Skill Cepat":"빠른 스킬","cooldown skill 15% lebih singkat":"스킬 쿨다운 15% 단축","Debu biasa":"기본 먼지","Debu emas":"황금 먼지","Biru Garuda":"가루다 블루","Merah membara":"불꽃 레드","Sudah dimiliki":"보유 중","Peti Nusantara":"누산타라 상자","Buka · 1":"열기 · 1","Kunci":"열쇠","Untuk membuka peti":"상자를 여는 데 사용","Klik peti untuk buka":"상자를 눌러 여세요","Membuka…":"여는 중…","Ambil":"받기","Kustom Tombol":"버튼 설정","Geser tombol untuk memindahkan":"버튼을 드래그하여 이동","Ukuran":"크기","Kejelasan":"투명도","Keluar":"나가기","Reset":"초기화","Simpan":"저장","Beli kunci":"열쇠 구매","Warna asap drift":"드리프트 연기 색","✔ Dipakai":"✔ 장착됨","Pakai":"장착","Cari":"검색","Tambah":"추가","ingin berteman":"친구 요청","Di tim":"파티 중","▶ Mulai Mabar":"▶ 시작","Menunggu ketua memulai…":"방장 대기 중…","Keluar tim":"파티 나가기","Pakai kode room":"방 코드 사용","Terima":"수락","Tolak":"거절","Belum ada teman. Cari lewat 🔍.":"친구가 없습니다. 🔍로 검색.","Tidak ada permintaan pertemanan.":"친구 요청이 없습니다.","Nama akun atau ID Pemain":"계정 이름 또는 ID","Kamera TPP":"TPP 카메라","Kamera FPP":"FPP 카메라","Tombol kecil":"버튼 작게","Tombol sedang":"버튼 보통","Tombol besar":"버튼 크게","Grafis normal":"일반 그래픽","Grafis hemat":"저사양 그래픽","Kemudi halus":"부드러운 조향","Kemudi normal":"일반 조향","Kemudi tajam":"민감한 조향","Tombol samar":"흐리게","Tombol normal":"보통 투명도","Tombol jelas":"선명하게",'MULAI':'시작 ▶','Karakter':'캐릭터','Kendaraan':'차량','Peta':'맵','Balapan':'레이스','Pengaturan':'설정','Toko':'상점','Mabar Online':'온라인','Chat Global':'채팅','INFO & SKILL':'정보 & 스킬','Lagu: ON':'음악: ON','Lagu: OFF':'음악: OFF','Mode':'모드','Jumlah lap':'랩 수','Kamera':'카메라','Ukuran tombol':'버튼 크기','Kualitas grafis':'그래픽','Sensitivitas kemudi':'조향 감도','Tutup':'닫기','✕ Tutup':'✕ 닫기','Batal':'취소','Kembali':'뒤로','Masuk':'로그인','Daftar':'가입','Akun / Keluar':'계정 / 로그아웃','Main sebagai tamu':'게스트','PUTAR':'돌리기','Koin belum cukup':'코인 부족','Buat room':'방 만들기','Gabung':'참가','Mulai balapan':'레이스 시작','Lewati ▶▶':'건너뛰기 ▶▶','Credits':'크레딧','Bahasa':'언어'},
zh:{"Kemampuan":"能力","Efek Drift":"漂移特效","Peti & Kunci":"宝箱与钥匙","Spin Wheel · 100 koin":"幸运转盘 · 100金币","dorongan 2 detik saat start":"起步时加速2秒","Perisai":"护盾","menahan 1 jebakan per balapan":"每场比赛抵挡1次陷阱","Skill Cepat":"快速技能","cooldown skill 15% lebih singkat":"技能冷却缩短15%","Debu biasa":"普通尘土","Debu emas":"金色尘土","Biru Garuda":"神鹰蓝","Merah membara":"炽热红","Sudah dimiliki":"已拥有","Peti Nusantara":"群岛宝箱","Buka · 1":"开启 · 1","Kunci":"钥匙","Untuk membuka peti":"用于开启宝箱","Klik peti untuk buka":"点击宝箱开启","Membuka…":"开启中…","Ambil":"领取","Kustom Tombol":"自定义按键","Geser tombol untuk memindahkan":"拖动按钮以移动","Ukuran":"大小","Kejelasan":"透明度","Keluar":"退出","Reset":"重置","Simpan":"保存","Beli kunci":"购买钥匙","Warna asap drift":"漂移烟雾颜色","✔ Dipakai":"✔ 已装备","Pakai":"使用","Cari":"搜索","Tambah":"添加","ingin berteman":"请求加为好友","Di tim":"队伍中","▶ Mulai Mabar":"▶ 开始","Menunggu ketua memulai…":"等待队长开始…","Keluar tim":"离开队伍","Pakai kode room":"使用房间号","Terima":"接受","Tolak":"拒绝","Belum ada teman. Cari lewat 🔍.":"暂无好友，点击 🔍 搜索。","Tidak ada permintaan pertemanan.":"没有好友请求。","Nama akun atau ID Pemain":"账号名或玩家ID","Kamera TPP":"第三人称视角","Kamera FPP":"第一人称视角","Tombol kecil":"小按钮","Tombol sedang":"中按钮","Tombol besar":"大按钮","Grafis normal":"标准画质","Grafis hemat":"流畅画质","Kemudi halus":"柔和转向","Kemudi normal":"标准转向","Kemudi tajam":"灵敏转向","Tombol samar":"较透明","Tombol normal":"标准透明度","Tombol jelas":"清晰按钮",'MULAI':'开始 ▶','Karakter':'角色','Kendaraan':'车辆','Peta':'地图','Balapan':'比赛','Pengaturan':'设置','Toko':'商店','Mabar Online':'联机','Chat Global':'聊天','INFO & SKILL':'信息与技能','Lagu: ON':'音乐: 开','Lagu: OFF':'音乐: 关','Mode':'模式','Jumlah lap':'圈数','Kamera':'视角','Ukuran tombol':'按钮大小','Kualitas grafis':'画质','Sensitivitas kemudi':'灵敏度','Tutup':'关闭','✕ Tutup':'✕ 关闭','Batal':'取消','Kembali':'返回','Masuk':'登录','Daftar':'注册','Akun / Keluar':'账号 / 退出','Main sebagai tamu':'游客','PUTAR':'旋转','Koin belum cukup':'金币不足','Buat room':'创建房间','Gabung':'加入','Mulai balapan':'开始比赛','Lewati ▶▶':'跳过 ▶▶','Credits':'制作人员','Bahasa':'语言'},
ar:{"Kemampuan":"القدرات","Efek Drift":"تأثيرات الانجراف","Peti & Kunci":"الصندوق والمفاتيح","Buka · 1":"فتح · 1","Kunci":"مفتاح","Untuk membuka peti":"يُستخدم لفتح الصندوق","Klik peti untuk buka":"اضغط لفتح الصندوق","Membuka…":"جارٍ الفتح…","Ambil":"استلام","Sudah dimiliki":"مملوك","Kustom Tombol":"تخصيص الأزرار","Geser tombol untuk memindahkan":"اسحب الزر لنقله","Ukuran":"الحجم","Kejelasan":"الشفافية","Keluar":"خروج","Reset":"إعادة","Simpan":"حفظ","Beli kunci":"شراء مفتاح","Warna asap drift":"لون دخان الانجراف","✔ Dipakai":"✔ مُستخدم","Pakai":"استخدام","Cari":"بحث","Tambah":"إضافة","ingin berteman":"يريد الصداقة","Di tim":"في الفريق","▶ Mulai Mabar":"▶ بدء","Menunggu ketua memulai…":"بانتظار القائد…","Keluar tim":"مغادرة الفريق","Pakai kode room":"استخدام رمز الغرفة","Terima":"قبول","Tolak":"رفض","Belum ada teman. Cari lewat 🔍.":"لا يوجد أصدقاء بعد. ابحث عبر 🔍.","Tidak ada permintaan pertemanan.":"لا توجد طلبات صداقة.","Nama akun atau ID Pemain":"اسم الحساب أو المعرّف","Kamera TPP":"كاميرا خلفية","Kamera FPP":"كاميرا داخلية","Tombol kecil":"أزرار صغيرة","Tombol sedang":"أزرار متوسطة","Tombol besar":"أزرار كبيرة","Grafis normal":"رسومات عادية","Grafis hemat":"رسومات خفيفة","Kemudi halus":"توجيه ناعم","Kemudi normal":"توجيه عادي","Kemudi tajam":"توجيه حاد","Tombol samar":"أزرار شفافة","Tombol normal":"شفافية عادية","Tombol jelas":"أزرار واضحة",'MULAI':'ابدأ ▶','Karakter':'الشخصية','Kendaraan':'المركبة','Peta':'الخريطة','Balapan':'السباق','Pengaturan':'الإعدادات','Toko':'المتجر','Mabar Online':'لعب أونلاين','Chat Global':'دردشة عامة','INFO & SKILL':'معلومات ومهارات','Lagu: ON':'الموسيقى: تشغيل','Lagu: OFF':'الموسيقى: إيقاف','Mode':'الوضع','Jumlah lap':'اللفات','Kamera':'الكاميرا','Tutup':'إغلاق','✕ Tutup':'✕ إغلاق','Batal':'إلغاء','Kembali':'رجوع','Masuk':'دخول','Daftar':'تسجيل','Akun / Keluar':'الحساب / خروج','Main sebagai tamu':'ضيف','PUTAR':'إدارة','Koin belum cukup':'عملات غير كافية','Buat room':'إنشاء غرفة','Gabung':'انضمام','Mulai balapan':'بدء السباق','Lewati ▶▶':'تخطي ▶▶','Bahasa':'اللغة'},
es:{"Kemampuan":"Habilidades","Efek Drift":"Efectos Drift","Peti & Kunci":"Cofre y Llaves","Spin Wheel · 100 koin":"Ruleta · 100 monedas","dorongan 2 detik saat start":"impulso de 2s al iniciar","Perisai":"Escudo","menahan 1 jebakan per balapan":"bloquea 1 trampa por carrera","Skill Cepat":"Habilidad Rápida","cooldown skill 15% lebih singkat":"enfriamiento 15% más corto","Debu biasa":"Polvo clásico","Debu emas":"Polvo dorado","Biru Garuda":"Azul Garuda","Merah membara":"Rojo ardiente","Sudah dimiliki":"Obtenido","Peti Nusantara":"Cofre Nusantara","Buka · 1":"Abrir · 1","Kunci":"Llave","Untuk membuka peti":"Para abrir cofres","Klik peti untuk buka":"Toca el cofre para abrir","Membuka…":"Abriendo…","Ambil":"Reclamar","Kustom Tombol":"Botones","Geser tombol untuk memindahkan":"Arrastra un botón para moverlo","Ukuran":"Tamaño","Kejelasan":"Opacidad","Keluar":"Salir","Reset":"Restablecer","Simpan":"Guardar","Beli kunci":"Comprar llave","Warna asap drift":"Color humo drift","✔ Dipakai":"✔ Equipado","Pakai":"Usar","Cari":"Buscar","Tambah":"Añadir","ingin berteman":"quiere ser amigo","Di tim":"En grupo","▶ Mulai Mabar":"▶ Iniciar","Menunggu ketua memulai…":"Esperando al líder…","Keluar tim":"Salir del grupo","Pakai kode room":"Usar código de sala","Terima":"Aceptar","Tolak":"Rechazar","Belum ada teman. Cari lewat 🔍.":"Sin amigos aún. Busca en 🔍.","Tidak ada permintaan pertemanan.":"Sin solicitudes.","Nama akun atau ID Pemain":"Nombre o ID de jugador","Kamera TPP":"Cámara TPP","Kamera FPP":"Cámara FPP","Tombol kecil":"Botones pequeños","Tombol sedang":"Botones medios","Tombol besar":"Botones grandes","Grafis normal":"Gráficos normales","Grafis hemat":"Gráficos bajos","Kemudi halus":"Dirección suave","Kemudi normal":"Dirección normal","Kemudi tajam":"Dirección rápida","Tombol samar":"Botones tenues","Tombol normal":"Opacidad normal","Tombol jelas":"Botones claros",'MULAI':'INICIAR ▶','Karakter':'Personaje','Kendaraan':'Vehículo','Peta':'Mapa','Balapan':'Carrera','Pengaturan':'Ajustes','Toko':'Tienda','Mabar Online':'En línea','Chat Global':'Chat global','INFO & SKILL':'INFO Y HABILIDAD','Lagu: ON':'Música: ON','Lagu: OFF':'Música: OFF','Mode':'Modo','Jumlah lap':'Vueltas','Kamera':'Cámara','Ukuran tombol':'Tamaño','Kualitas grafis':'Gráficos','Sensitivitas kemudi':'Sensibilidad','Tutup':'Cerrar','✕ Tutup':'✕ Cerrar','Batal':'Cancelar','Kembali':'Volver','Masuk':'Entrar','Daftar':'Registro','Akun / Keluar':'Cuenta / Salir','Main sebagai tamu':'Invitado','PUTAR':'GIRAR','Koin belum cukup':'Monedas insuficientes','Buat room':'Crear sala','Gabung':'Unirse','Mulai balapan':'Iniciar carrera','Lewati ▶▶':'Saltar ▶▶','Credits':'Créditos','Bahasa':'Idioma'},
fr:{"Kemampuan":"Capacités","Efek Drift":"Effets Drift","Peti & Kunci":"Coffre et Clés","Spin Wheel · 100 koin":"Roue · 100 pièces","dorongan 2 detik saat start":"boost de 2s au départ","Perisai":"Bouclier","menahan 1 jebakan per balapan":"bloque 1 piège par course","Skill Cepat":"Talent Rapide","cooldown skill 15% lebih singkat":"recharge 15% plus courte","Debu biasa":"Poussière classique","Debu emas":"Poussière d'or","Biru Garuda":"Bleu Garuda","Merah membara":"Rouge ardent","Sudah dimiliki":"Possédé","Peti Nusantara":"Coffre Nusantara","Buka · 1":"Ouvrir · 1","Kunci":"Clé","Untuk membuka peti":"Sert à ouvrir un coffre","Klik peti untuk buka":"Touchez le coffre pour ouvrir","Membuka…":"Ouverture…","Ambil":"Récupérer","Kustom Tombol":"Boutons","Geser tombol untuk memindahkan":"Glissez un bouton pour le déplacer","Ukuran":"Taille","Kejelasan":"Opacité","Keluar":"Quitter","Reset":"Réinit.","Simpan":"Sauver","Beli kunci":"Acheter clé","Warna asap drift":"Couleur fumée","✔ Dipakai":"✔ Équipé","Pakai":"Équiper","Cari":"Chercher","Tambah":"Ajouter","ingin berteman":"veut être ami","Di tim":"En équipe","▶ Mulai Mabar":"▶ Lancer","Menunggu ketua memulai…":"En attente du chef…","Keluar tim":"Quitter équipe","Pakai kode room":"Code du salon","Terima":"Accepter","Tolak":"Refuser","Belum ada teman. Cari lewat 🔍.":"Aucun ami. Cherchez via 🔍.","Tidak ada permintaan pertemanan.":"Aucune demande.","Nama akun atau ID Pemain":"Nom ou ID joueur","Kamera TPP":"Caméra TPP","Kamera FPP":"Caméra FPP","Tombol kecil":"Petits boutons","Tombol sedang":"Boutons moyens","Tombol besar":"Grands boutons","Grafis normal":"Graphismes normaux","Grafis hemat":"Graphismes bas","Kemudi halus":"Direction douce","Kemudi normal":"Direction normale","Kemudi tajam":"Direction vive","Tombol samar":"Boutons discrets","Tombol normal":"Opacité normale","Tombol jelas":"Boutons nets",'MULAI':'JOUER ▶','Karakter':'Perso','Kendaraan':'Véhicule','Peta':'Carte','Balapan':'Course','Pengaturan':'Options','Toko':'Boutique','Mabar Online':'En ligne','Chat Global':'Chat global','INFO & SKILL':'INFO & TALENT','Lagu: ON':'Musique : ON','Lagu: OFF':'Musique : OFF','Mode':'Mode','Jumlah lap':'Tours','Kamera':'Caméra','Tutup':'Fermer','✕ Tutup':'✕ Fermer','Batal':'Annuler','Kembali':'Retour','Masuk':'Connexion','Daftar':'Inscription','Akun / Keluar':'Compte / Quitter','Main sebagai tamu':'Invité','PUTAR':'TOURNER','Koin belum cukup':'Pièces insuffisantes','Buat room':'Créer salon','Gabung':'Rejoindre','Mulai balapan':'Démarrer','Lewati ▶▶':'Passer ▶▶','Credits':'Crédits','Bahasa':'Langue'},
de:{"Kemampuan":"Fähigkeiten","Efek Drift":"Drift-Effekte","Peti & Kunci":"Truhe & Schlüssel","Spin Wheel · 100 koin":"Glücksrad · 100 Münzen","dorongan 2 detik saat start":"2s Boost beim Start","Perisai":"Schild","menahan 1 jebakan per balapan":"blockt 1 Falle pro Rennen","Skill Cepat":"Schneller Skill","cooldown skill 15% lebih singkat":"15% kürzere Abklingzeit","Debu biasa":"Normaler Staub","Debu emas":"Goldstaub","Biru Garuda":"Garuda-Blau","Merah membara":"Glutrot","Sudah dimiliki":"Im Besitz","Peti Nusantara":"Nusantara-Truhe","Buka · 1":"Öffnen · 1","Kunci":"Schlüssel","Untuk membuka peti":"Zum Öffnen von Truhen","Klik peti untuk buka":"Truhe tippen zum Öffnen","Membuka…":"Wird geöffnet…","Ambil":"Abholen","Kustom Tombol":"Tasten anpassen","Geser tombol untuk memindahkan":"Taste ziehen zum Verschieben","Ukuran":"Größe","Kejelasan":"Deckkraft","Keluar":"Beenden","Reset":"Reset","Simpan":"Speichern","Beli kunci":"Schlüssel kaufen","Warna asap drift":"Drift-Rauchfarbe","✔ Dipakai":"✔ Aktiv","Pakai":"Nutzen","Cari":"Suchen","Tambah":"Hinzufügen","ingin berteman":"möchte Freund sein","Di tim":"Im Team","▶ Mulai Mabar":"▶ Starten","Menunggu ketua memulai…":"Warte auf Host…","Keluar tim":"Team verlassen","Pakai kode room":"Raumcode nutzen","Terima":"Annehmen","Tolak":"Ablehnen","Belum ada teman. Cari lewat 🔍.":"Noch keine Freunde. Suche mit 🔍.","Tidak ada permintaan pertemanan.":"Keine Anfragen.","Nama akun atau ID Pemain":"Kontoname oder Spieler-ID","Kamera TPP":"TPP-Kamera","Kamera FPP":"FPP-Kamera","Tombol kecil":"Kleine Tasten","Tombol sedang":"Mittlere Tasten","Tombol besar":"Große Tasten","Grafis normal":"Normale Grafik","Grafis hemat":"Niedrige Grafik","Kemudi halus":"Weiche Lenkung","Kemudi normal":"Normale Lenkung","Kemudi tajam":"Scharfe Lenkung","Tombol samar":"Blasse Tasten","Tombol normal":"Normale Tasten","Tombol jelas":"Klare Tasten",'MULAI':'START ▶','Karakter':'Charakter','Kendaraan':'Fahrzeug','Peta':'Karte','Balapan':'Rennen','Pengaturan':'Optionen','Toko':'Shop','Mabar Online':'Online','Chat Global':'Chat','INFO & SKILL':'INFO & SKILLS','Lagu: ON':'Musik: AN','Lagu: OFF':'Musik: AUS','Mode':'Modus','Jumlah lap':'Runden','Kamera':'Kamera','Tutup':'Schließen','✕ Tutup':'✕ Schließen','Batal':'Abbrechen','Kembali':'Zurück','Masuk':'Login','Daftar':'Registrieren','Akun / Keluar':'Konto / Abmelden','Main sebagai tamu':'Gast','PUTAR':'DREHEN','Koin belum cukup':'Zu wenig Münzen','Buat room':'Raum erstellen','Gabung':'Beitreten','Mulai balapan':'Starten','Lewati ▶▶':'Überspringen ▶▶','Credits':'Credits','Bahasa':'Sprache'},
pt:{"Kamera TPP":"Câmera TPP","Kamera FPP":"Câmera FPP","Tombol kecil":"Botões pequenos","Tombol sedang":"Botões médios","Tombol besar":"Botões grandes","Grafis normal":"Gráficos normais","Grafis hemat":"Gráficos leves","Kemudi halus":"Direção suave","Kemudi normal":"Direção normal","Kemudi tajam":"Direção rápida","Tombol samar":"Botões fracos","Tombol normal":"Opacidade normal","Tombol jelas":"Botões claros",'MULAI':'INICIAR ▶','Karakter':'Personagem','Kendaraan':'Veículo','Peta':'Mapa','Balapan':'Corrida','Pengaturan':'Opções','Toko':'Loja','Mabar Online':'Online','Chat Global':'Chat global','INFO & SKILL':'INFO E SKILL','Lagu: ON':'Música: ON','Lagu: OFF':'Música: OFF','Mode':'Modo','Jumlah lap':'Voltas','Kamera':'Câmera','Tutup':'Fechar','✕ Tutup':'✕ Fechar','Batal':'Cancelar','Kembali':'Voltar','Masuk':'Entrar','Daftar':'Cadastrar','Akun / Keluar':'Conta / Sair','Main sebagai tamu':'Convidado','PUTAR':'GIRAR','Koin belum cukup':'Moedas insuficientes','Buat room':'Criar sala','Gabung':'Entrar','Mulai balapan':'Começar','Lewati ▶▶':'Pular ▶▶','Credits':'Créditos','Bahasa':'Idioma'},
hi:{"Kamera TPP":"TPP कैमरा","Kamera FPP":"FPP कैमरा","Tombol kecil":"छोटे बटन","Tombol sedang":"मध्यम बटन","Tombol besar":"बड़े बटन","Grafis normal":"सामान्य ग्राफ़िक्स","Grafis hemat":"हल्के ग्राफ़िक्स","Kemudi halus":"स्मूद स्टीयरिंग","Kemudi normal":"सामान्य स्टीयरिंग","Kemudi tajam":"तेज़ स्टीयरिंग","Tombol samar":"हल्के बटन","Tombol normal":"सामान्य बटन","Tombol jelas":"स्पष्ट बटन",'MULAI':'शुरू ▶','Karakter':'किरदार','Kendaraan':'वाहन','Peta':'मैप','Balapan':'रेस','Pengaturan':'सेटिंग्स','Toko':'दुकान','Mabar Online':'ऑनलाइन','Chat Global':'चैट','INFO & SKILL':'जानकारी','Lagu: ON':'संगीत: चालू','Lagu: OFF':'संगीत: बंद','Jumlah lap':'लैप्स','Kamera':'कैमरा','Tutup':'बंद करें','✕ Tutup':'✕ बंद करें','Batal':'रद्द करें','Kembali':'वापस','Masuk':'लॉगिन','Daftar':'रजिस्टर','Main sebagai tamu':'अतिथि','PUTAR':'घुमाएं','Lewati ▶▶':'छोड़ें ▶▶','Bahasa':'भाषा'},
th:{"Kamera TPP":"กล้อง TPP","Kamera FPP":"กล้อง FPP","Tombol kecil":"ปุ่มเล็ก","Tombol sedang":"ปุ่มกลาง","Tombol besar":"ปุ่มใหญ่","Grafis normal":"กราฟิกปกติ","Grafis hemat":"กราฟิกประหยัด","Kemudi halus":"พวงมาลัยนุ่ม","Kemudi normal":"พวงมาลัยปกติ","Kemudi tajam":"พวงมาลัยคม","Tombol samar":"ปุ่มจาง","Tombol normal":"ความโปร่งปกติ","Tombol jelas":"ปุ่มชัด",'MULAI':'เริ่ม ▶','Karakter':'ตัวละคร','Kendaraan':'รถ','Peta':'แผนที่','Balapan':'แข่งขัน','Pengaturan':'ตั้งค่า','Toko':'ร้านค้า','Mabar Online':'ออนไลน์','Chat Global':'แชท','INFO & SKILL':'ข้อมูล','Lagu: ON':'เพลง: เปิด','Lagu: OFF':'เพลง: ปิด','Jumlah lap':'รอบ','Tutup':'ปิด','✕ Tutup':'✕ ปิด','Batal':'ยกเลิก','Kembali':'กลับ','Masuk':'เข้าสู่ระบบ','Daftar':'สมัคร','Main sebagai tamu':'ผู้เยี่ยมชม','PUTAR':'หมุน','Lewati ▶▶':'ข้าม ▶▶','Bahasa':'ภาษา'},
vi:{"Kamera TPP":"Camera TPP","Kamera FPP":"Camera FPP","Tombol kecil":"Nút nhỏ","Tombol sedang":"Nút vừa","Tombol besar":"Nút lớn","Grafis normal":"Đồ họa thường","Grafis hemat":"Đồ họa nhẹ","Kemudi halus":"Lái mượt","Kemudi normal":"Lái thường","Kemudi tajam":"Lái nhạy","Tombol samar":"Nút mờ","Tombol normal":"Độ mờ thường","Tombol jelas":"Nút rõ",'MULAI':'BẮT ĐẦU ▶','Karakter':'Nhân vật','Kendaraan':'Xe','Peta':'Bản đồ','Balapan':'Đua','Pengaturan':'Cài đặt','Toko':'Cửa hàng','Mabar Online':'Online','Chat Global':'Chat','INFO & SKILL':'THÔNG TIN','Lagu: ON':'Nhạc: BẬT','Lagu: OFF':'Nhạc: TẮT','Jumlah lap':'Số vòng','Tutup':'Đóng','✕ Tutup':'✕ Đóng','Batal':'Hủy','Kembali':'Quay lại','Masuk':'Đăng nhập','Daftar':'Đăng ký','Main sebagai tamu':'Khách','PUTAR':'QUAY','Lewati ▶▶':'Bỏ qua ▶▶','Bahasa':'Ngôn ngữ'},
ru:{"Kamera TPP":"Камера TPP","Kamera FPP":"Камера FPP","Tombol kecil":"Мелкие кнопки","Tombol sedang":"Средние кнопки","Tombol besar":"Крупные кнопки","Grafis normal":"Обычная графика","Grafis hemat":"Низкая графика","Kemudi halus":"Плавный руль","Kemudi normal":"Обычный руль","Kemudi tajam":"Резкий руль","Tombol samar":"Тусклые кнопки","Tombol normal":"Обычная яркость","Tombol jelas":"Яркие кнопки",'MULAI':'СТАРТ ▶','Karakter':'Персонаж','Kendaraan':'Авто','Peta':'Карта','Balapan':'Гонка','Pengaturan':'Опции','Toko':'Магазин','Mabar Online':'Онлайн','Chat Global':'Чат','INFO & SKILL':'ИНФО','Lagu: ON':'Музыка: ВКЛ','Lagu: OFF':'Музыка: ВЫКЛ','Jumlah lap':'Круги','Kamera':'Камера','Tutup':'Закрыть','✕ Tutup':'✕ Закрыть','Batal':'Отмена','Kembali':'Назад','Masuk':'Войти','Daftar':'Регистрация','Main sebagai tamu':'Гость','PUTAR':'КРУТИТЬ','Lewati ▶▶':'Пропустить ▶▶','Bahasa':'Язык'},
it:{"Kamera TPP":"Camera TPP","Kamera FPP":"Camera FPP","Tombol kecil":"Tasti piccoli","Tombol sedang":"Tasti medi","Tombol besar":"Tasti grandi","Grafis normal":"Grafica normale","Grafis hemat":"Grafica leggera","Kemudi halus":"Sterzo dolce","Kemudi normal":"Sterzo normale","Kemudi tajam":"Sterzo rapido","Tombol samar":"Tasti tenui","Tombol normal":"Opacità normale","Tombol jelas":"Tasti chiari",'MULAI':'AVVIA ▶','Karakter':'Personaggio','Kendaraan':'Veicolo','Peta':'Mappa','Balapan':'Gara','Pengaturan':'Opzioni','Toko':'Negozio','Mabar Online':'Online','Chat Global':'Chat','INFO & SKILL':'INFO & SKILL','Lagu: ON':'Musica: ON','Lagu: OFF':'Musica: OFF','Jumlah lap':'Giri','Kamera':'Camera','Tutup':'Chiudi','✕ Tutup':'✕ Chiudi','Batal':'Annulla','Kembali':'Indietro','Masuk':'Accedi','Daftar':'Registrati','Main sebagai tamu':'Ospite','PUTAR':'GIRA','Lewati ▶▶':'Salta ▶▶','Bahasa':'Lingua'},
nl:{"Kamera TPP":"TPP-camera","Kamera FPP":"FPP-camera","Tombol kecil":"Kleine knoppen","Tombol sedang":"Middelgrote knoppen","Tombol besar":"Grote knoppen","Grafis normal":"Normale graphics","Grafis hemat":"Lichte graphics","Kemudi halus":"Soepele besturing","Kemudi normal":"Normale besturing","Kemudi tajam":"Scherpe besturing","Tombol samar":"Vage knoppen","Tombol normal":"Normale dekking","Tombol jelas":"Duidelijke knoppen",'MULAI':'START ▶','Karakter':'Personage','Kendaraan':'Voertuig','Peta':'Kaart','Balapan':'Race','Pengaturan':'Opties','Toko':'Winkel','Mabar Online':'Online','Chat Global':'Chat','INFO & SKILL':'INFO & SKILL','Lagu: ON':'Muziek: AAN','Lagu: OFF':'Muziek: UIT','Jumlah lap':'Ronden','Kamera':'Camera','Tutup':'Sluiten','✕ Tutup':'✕ Sluiten','Batal':'Annuleren','Kembali':'Terug','Masuk':'Inloggen','Daftar':'Registreren','Main sebagai tamu':'Gast','PUTAR':'DRAAIEN','Lewati ▶▶':'Overslaan ▶▶','Bahasa':'Taal'},
tr:{"Kamera TPP":"TPP Kamera","Kamera FPP":"FPP Kamera","Tombol kecil":"Küçük Tuşlar","Tombol sedang":"Orta Tuşlar","Tombol besar":"Büyük Tuşlar","Grafis normal":"Normal Grafik","Grafis hemat":"Düşük Grafik","Kemudi halus":"Yumuşak Direksiyon","Kemudi normal":"Normal Direksiyon","Kemudi tajam":"Keskin Direksiyon","Tombol samar":"Soluk Tuşlar","Tombol normal":"Normal Saydamlık","Tombol jelas":"Net Tuşlar",'MULAI':'BAŞLA ▶','Karakter':'Karakter','Kendaraan':'Araç','Peta':'Harita','Balapan':'Yarış','Pengaturan':'Ayarlar','Toko':'Mağaza','Mabar Online':'Çevrimiçi','Chat Global':'Sohbet','INFO & SKILL':'BİLGİ','Lagu: ON':'Müzik: AÇIK','Lagu: OFF':'Müzik: KAPALI','Jumlah lap':'Tur','Kamera':'Kamera','Tutup':'Kapat','✕ Tutup':'✕ Kapat','Batal':'İptal','Kembali':'Geri','Masuk':'Giriş','Daftar':'Kayıt','Main sebagai tamu':'Misafir','PUTAR':'ÇEVİR','Lewati ▶▶':'Atla ▶▶','Bahasa':'Dil'}
};
function terjemahTeks(raw,d){
const t=raw.trim();if(!t)return raw;
if(d[t])return raw.replace(t,d[t]);
// Dinamis: "Rekor <map>: <angka> dtk"
const rk=t.match(/^Rekor\s+(.+?):\s*([\d.,]+)\s*dtk$/i);
if(rk){const lbl=(P.lang=='en'?'Best ':P.lang=='ja'?'ベスト ':P.lang=='ko'?'최고 ':P.lang=='zh'?'最佳 ':'Best ');const unit=(P.lang=='en'?'s':'s');return raw.replace(t,`${lbl}${rk[1]}: ${rk[2]} ${unit}`)}
// Cek tanpa emoji di awal
if(P.lang=='en'){
const tm1=t.match(/^(\d+)\s+menit\s+lalu$/i);if(tm1)return raw.replace(t,tm1[1]+'m ago');
const tm2=t.match(/^(\d+)\s+jam\s+lalu$/i);if(tm2)return raw.replace(t,tm2[1]+'h ago');
const tm3=t.match(/^(\d+)\s+hari\s+lalu$/i);if(tm3)return raw.replace(t,tm3[1]+'d ago');
const tp=t.match(/^Tim:\s*(.+)$/);if(tp)return raw.replace(t,'Party: '+tp[1]);
const pr=t.match(/^Permintaan terkirim ke\s+(.+)$/);if(pr)return raw.replace(t,'Request sent to '+pr[1]);
const un=t.match(/^Undangan dikirim ke\s+(.+)$/);if(un)return raw.replace(t,'Invite sent to '+un[1]);
const um=t.match(/^(.+)\s+mengundangmu mabar$/);if(um)return raw.replace(t,um[1]+' invited you to play');
const dp=t.match(/^Dapat\s+(.+?)!$/);if(dp)return raw.replace(t,'You got '+terjemahTeks(dp[1],d)+'!');
const kd=t.match(/^(?:🎉\s*)?Kamu dapat\s+(.+?)!$/);if(kd)return raw.replace(t,(t.startsWith('🎉')?'🎉 ':'')+'You got '+terjemahTeks(kd[1],d)+'!');
const cb=t.match(/^Crate berisi:\s*(.+)$/);if(cb)return raw.replace(t,'Crate contains: '+terjemahTeks(cb[1],d));
const kl=t.match(/^(\d+)\s+koin\s*\(koleksi sudah lengkap\)$/i);if(kl)return raw.replace(t,kl[1]+' coins (collection complete)');
const kn=t.match(/^(\d+)\s+koin$/i);if(kn)return raw.replace(t,kn[1]+' coins');
const ku=t.match(/^(\d+)\s+kunci$/i);if(ku)return raw.replace(t,ku[1]+(ku[1]=='1'?' key':' keys'));
const bk=t.match(/^Buka\s*·\s*(\d+)$/);if(bk)return raw.replace(t,'Open · '+bk[1]);
const sw=t.match(/^Spin Wheel\s*·\s*(\d+)\s+koin$/i);if(sw)return raw.replace(t,'Spin Wheel · '+sw[1]+' coins');
}
const m=t.match(/^([^\w\s\u00C0-\u024F]+\s*)(.+)$/);
if(m&&d[m[2]])return raw.replace(t,m[1]+d[m[2]]);
return raw}
const CAT_KEYS=['Karakter','Kendaraan','Peta','Balapan','Pengaturan','Toko'];
function terjemahLobbyGambar(kode,d){
const aktif=!!d;
document.body.classList.toggle('i18n-on',aktif);
// Timpa hanya area teks pada 6 tombol PNG kategori (ikon, bevel, border asli tetap utuh)
const cBtns=document.querySelectorAll('#cats button');
cBtns.forEach((b,i)=>{if(i<6){const k=CAT_KEYS[i];b.setAttribute('data-lbl',aktif?(d[k]||k):k)}});
// Timpa hanya area teks header INFO & SKILL pada info.png
const inf=$('info');if(inf)inf.setAttribute('data-hdr',aktif?(d['INFO & SKILL']||'INFO & SKILLS'):'INFO & SKILL');
// Timpa hanya area teks MULAI pada go.png
const goB=$('go');if(goB)goB.setAttribute('data-lbl',aktif?(d['MULAI']||'START ▶'):'MULAI ▶')}
function terapBahasa(kode){
const d=(kode&&kode!='id'&&DICT[kode])?DICT[kode]:null;
terjemahLobbyGambar(kode,d);
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let n;while(n=w.nextNode()){
const p=n.parentElement;
if(!p||p.tagName=='SCRIPT'||p.tagName=='STYLE'||p.tagName=='OPTION'||p.closest('#head')||p.id=='go')continue;
if(n.__orig===undefined)n.__orig=n.nodeValue;
const hasil=d?terjemahTeks(n.__orig,d):n.__orig;
if(n.nodeValue!==hasil)n.nodeValue=hasil}
for(const opt of document.querySelectorAll('option')){
const selEl=opt.parentElement;
if(!selEl||selEl===slLang||selEl===document.activeElement)continue;
if(opt.__orig===undefined)opt.__orig=opt.textContent;
const hasil=d?terjemahTeks(opt.__orig,d):opt.__orig;
if(opt.textContent!==hasil)opt.textContent=hasil}
for(const inp of document.querySelectorAll('input[placeholder]')){
if(inp.__origPh===undefined)inp.__origPh=inp.getAttribute('placeholder');
const hp=d?terjemahTeks(inp.__origPh,d):inp.__origPh;
if(inp.getAttribute('placeholder')!==hp)inp.setAttribute('placeholder',hp)}}
// Observer ringan hanya untuk panel dinamis (#shop, #tm, #ed, #pop) agar bebas glitch
let i18nTimer=null;
const jadwalkanI18n=()=>{if(!P.lang||P.lang=='id'||i18nTimer)return;i18nTimer=setTimeout(()=>{i18nTimer=null;terapBahasa(P.lang)},60)};
const moI18n=new MutationObserver(muts=>{
for(const mu of muts){const tg=mu.target;if(tg&&tg.closest&&tg.closest('#shop,#tm,#ed,#pop,#box')){jadwalkanI18n();break}}});
setTimeout(()=>{for(const id of['shop','tm','ed','pop','box']){const el_=document.getElementById(id);if(el_)moI18n.observe(el_,{childList:true,subtree:true})}},1000);
if(!P.lang)P.lang='id';
const slLang=el('select',pages[4][1]);
slLang.setAttribute('aria-label','Bahasa');
for(const[k,n]of LANGS)slLang.add(new Option(n,k));
slLang.value=P.lang;
slLang.onchange=()=>{P.lang=slLang.value;save();slLang.blur();requestAnimationFrame(()=>terapBahasa(P.lang))};
setTimeout(()=>{const mb=document.querySelectorAll('#cats button')[6];if(mb)mb.dataset.mabar='1';if(P.lang&&P.lang!='id')terapBahasa(P.lang)},950);
setTimeout(()=>{if(P.lang&&P.lang!='id')terapBahasa(P.lang)},1800);
})();
