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

// ===== PILIHAN BAHASA (20 BAHASA) =====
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
// Kamus terjemahan berdasarkan kunci teks asli Bahasa Indonesia
const DICT={
en:{'MULAI':'START','Karakter':'Character','Kendaraan':'Vehicle','Peta':'Map','Balapan':'Race','Pengaturan':'Settings','Lagu: ON':'Music: ON','Lagu: OFF':'Music: OFF','Mode':'Mode','Jumlah lap':'Laps','Kamera':'Camera','Ukuran tombol':'Button Size','Kualitas grafis':'Graphics Quality','Sensitivitas kemudi':'Steering Sensitivity','Transparansi tombol':'Button Opacity','Tutup':'Close','✕ Tutup':'✕ Close','Batal':'Cancel','Kembali':'Back','Masuk':'Login','Daftar':'Register','Akun / Keluar':'Account / Logout','Main sebagai tamu':'Play as guest','Toko':'Shop','Buka crate':'Open crate','Crate · 1 kunci':'Crate · 1 key','Beli kunci · 150 koin':'Buy key · 150 coins','PUTAR':'SPIN','Berputar…':'Spinning…','Warna efek drift':'Drift effect color','Kemampuan (pakai satu)':'Ability (equip one)','Koin belum cukup':'Not enough coins','Kunci habis':'Out of keys','Credits':'Credits','Buat room':'Create room','Gabung':'Join','Mulai balapan':'Start race','Menyiapkan arena…':'Preparing arena…','Menghubungkan…':'Connecting…','Memproses…':'Processing…','Finis! Menunggu hasil…':'Finished! Waiting…','Lewati ▶▶':'Skip ▶▶','Mode Developer':'Developer Mode','Bahasa':'Language'},
jv:{'MULAI':'MIWITI','Karakter':'Tokoh','Kendaraan':'Tumpakan','Peta':'Peta','Balapan':'Balapan','Pengaturan':'Pangaturan','Lagu: ON':'Tembang: ON','Lagu: OFF':'Tembang: OFF','Jumlah lap':'Cacah puteran','Kamera':'Kamera','Ukuran tombol':'Ukuran tombol','Kualitas grafis':'Kualitas gambar','Sensitivitas kemudi':'Sensitivitas setir','Tutup':'Tutup','✕ Tutup':'✕ Tutup','Batal':'Wurung','Kembali':'Bali','Masuk':'Mlebu','Daftar':'Ndhaftar','Akun / Keluar':'Akun / Metu','Main sebagai tamu':'Dolanan tamu','PUTAR':'PUTER','Koin belum cukup':'Koin durung cukup','Lewati ▶▶':'Liwati ▶▶','Bahasa':'Basa'},
su:{'MULAI':'MIMITEAN','Karakter':'Karakter','Kendaraan':'Kandaraan','Peta':'Peta','Balapan':'Balapan','Pengaturan':'Setelan','Lagu: ON':'Lagu: ON','Lagu: OFF':'Lagu: OFF','Jumlah lap':'Jumlah puteran','Tutup':'Tutup','✕ Tutup':'✕ Tutup','Batal':'Batal','Kembali':'Balik','Masuk':'Asup','Daftar':'Daftar','Akun / Keluar':'Akun / Kaluar','Main sebagai tamu':'Maén tamu','PUTAR':'PUTER','Koin belum cukup':'Koin teu cukup','Lewati ▶▶':'Liwat ▶▶','Bahasa':'Basa'},
ms:{'MULAI':'MULA','Karakter':'Watak','Kendaraan':'Kenderaan','Peta':'Peta','Balapan':'Perlumbaan','Pengaturan':'Tetapan','Lagu: ON':'Lagu: ON','Lagu: OFF':'Lagu: OFF','Jumlah lap':'Bilangan pusingan','Kamera':'Kamera','Ukuran tombol':'Saiz butang','Kualitas grafis':'Kualiti grafik','Sensitivitas kemudi':'Sensitiviti stereng','Tutup':'Tutup','✕ Tutup':'✕ Tutup','Batal':'Batal','Kembali':'Kembali','Masuk':'Log masuk','Daftar':'Daftar','Akun / Keluar':'Akaun / Log keluar','Main sebagai tamu':'Main sebagai tetamu','Toko':'Kedai','PUTAR':'PUSING','Koin belum cukup':'Syiling tidak cukup','Buat room':'Cipta bilik','Gabung':'Sertai','Mulai balapan':'Mula perlumbaan','Lewati ▶▶':'Langkau ▶▶','Bahasa':'Bahasa'},
ja:{'MULAI':'スタート','Karakter':'キャラ','Kendaraan':'マシン','Peta':'マップ','Balapan':'レース','Pengaturan':'設定','Lagu: ON':'音楽: ON','Lagu: OFF':'音楽: OFF','Mode':'モード','Jumlah lap':'周回数','Kamera':'カメラ','Ukuran tombol':'ボタンサイズ','Kualitas grafis':'画質','Sensitivitas kemudi':'ハンドル感度','Transparansi tombol':'ボタン透明度','Tutup':'閉じる','✕ Tutup':'✕ 閉じる','Batal':'キャンセル','Kembali':'戻る','Masuk':'ログイン','Daftar':'登録','Akun / Keluar':'アカウント / ログアウト','Main sebagai tamu':'ゲストでプレイ','Toko':'ショップ','PUTAR':'回す','Koin belum cukup':'コイン不足','Buat room':'ルーム作成','Gabung':'参加','Mulai balapan':'レース開始','Lewati ▶▶':'スキップ ▶▶','Credits':'クレジット','Bahasa':'言語'},
ko:{'MULAI':'시작','Karakter':'캐릭터','Kendaraan':'차량','Peta':'맵','Balapan':'레이스','Pengaturan':'설정','Lagu: ON':'음악: ON','Lagu: OFF':'음악: OFF','Mode':'모드','Jumlah lap':'랩 수','Kamera':'카메라','Ukuran tombol':'버튼 크기','Kualitas grafis':'그래픽 품질','Sensitivitas kemudi':'조향 감도','Tutup':'닫기','✕ Tutup':'✕ 닫기','Batal':'취소','Kembali':'뒤로','Masuk':'로그인','Daftar':'가입','Akun / Keluar':'계정 / 로그아웃','Main sebagai tamu':'게스트 플레이','Toko':'상점','PUTAR':'돌리기','Koin belum cukup':'코인 부족','Buat room':'방 만들기','Gabung':'참가','Mulai balapan':'레이스 시작','Lewati ▶▶':'건너뛰기 ▶▶','Credits':'크레딧','Bahasa':'언어'},
zh:{'MULAI':'开始','Karakter':'角色','Kendaraan':'车辆','Peta':'地图','Balapan':'比赛','Pengaturan':'设置','Lagu: ON':'音乐: 开','Lagu: OFF':'音乐: 关','Mode':'模式','Jumlah lap':'圈数','Kamera':'视角','Ukuran tombol':'按钮大小','Kualitas grafis':'画质','Sensitivitas kemudi':'转向灵敏度','Tutup':'关闭','✕ Tutup':'✕ 关闭','Batal':'取消','Kembali':'返回','Masuk':'登录','Daftar':'注册','Akun / Keluar':'账号 / 退出','Main sebagai tamu':'游客登录','Toko':'商店','PUTAR':'旋转','Koin belum cukup':'金币不足','Buat room':'创建房间','Gabung':'加入','Mulai balapan':'开始比赛','Lewati ▶▶':'跳过 ▶▶','Credits':'制作人员','Bahasa':'语言'},
ar:{'MULAI':'ابدأ','Karakter':'الشخصية','Kendaraan':'المركبة','Peta':'الخريطة','Balapan':'السباق','Pengaturan':'الإعدادات','Lagu: ON':'الموسيقى: تشغيل','Lagu: OFF':'الموسيقى: إيقاف','Mode':'الوضع','Jumlah lap':'عدد اللفات','Kamera':'الكاميرا','Ukuran tombol':'حجم الأزرار','Kualitas grafis':'جودة الرسومات','Tutup':'إغلاق','✕ Tutup':'✕ إغلاق','Batal':'إلغاء','Kembali':'رجوع','Masuk':'دخول','Daftar':'تسجيل','Akun / Keluar':'الحساب / خروج','Main sebagai tamu':'اللعب كضيف','Toko':'المتجر','PUTAR':'إدارة','Koin belum cukup':'عملات غير كافية','Buat room':'إنشاء غرفة','Gabung':'انضمام','Mulai balapan':'بدء السباق','Lewati ▶▶':'تخطي ▶▶','Bahasa':'اللغة'},
es:{'MULAI':'INICIAR','Karakter':'Personaje','Kendaraan':'Vehículo','Peta':'Mapa','Balapan':'Carrera','Pengaturan':'Ajustes','Lagu: ON':'Música: ON','Lagu: OFF':'Música: OFF','Mode':'Modo','Jumlah lap':'Vueltas','Kamera':'Cámara','Ukuran tombol':'Tamaño botón','Kualitas grafis':'Calidad gráfica','Sensitivitas kemudi':'Sensibilidad','Tutup':'Cerrar','✕ Tutup':'✕ Cerrar','Batal':'Cancelar','Kembali':'Volver','Masuk':'Entrar','Daftar':'Registrarse','Akun / Keluar':'Cuenta / Salir','Main sebagai tamu':'Jugar invitado','Toko':'Tienda','PUTAR':'GIRAR','Koin belum cukup':'Monedas insuficientes','Buat room':'Crear sala','Gabung':'Unirse','Mulai balapan':'Iniciar carrera','Lewati ▶▶':'Saltar ▶▶','Credits':'Créditos','Bahasa':'Idioma'},
fr:{'MULAI':'JOUER','Karakter':'Personnage','Kendaraan':'Véhicule','Peta':'Carte','Balapan':'Course','Pengaturan':'Paramètres','Lagu: ON':'Musique : ON','Lagu: OFF':'Musique : OFF','Mode':'Mode','Jumlah lap':'Tours','Kamera':'Caméra','Ukuran tombol':'Taille boutons','Kualitas grafis':'Qualité graphique','Sensitivitas kemudi':'Sensibilité','Tutup':'Fermer','✕ Tutup':'✕ Fermer','Batal':'Annuler','Kembali':'Retour','Masuk':'Connexion','Daftar':'Inscription','Akun / Keluar':'Compte / Quitter','Main sebagai tamu':'Mode invité','Toko':'Boutique','PUTAR':'TOURNER','Koin belum cukup':'Pièces insuffisantes','Buat room':'Créer salon','Gabung':'Rejoindre','Mulai balapan':'Démarrer','Lewati ▶▶':'Passer ▶▶','Credits':'Crédits','Bahasa':'Langue'},
de:{'MULAI':'START','Karakter':'Charakter','Kendaraan':'Fahrzeug','Peta':'Karte','Balapan':'Rennen','Pengaturan':'Einstellungen','Lagu: ON':'Musik: AN','Lagu: OFF':'Musik: AUS','Mode':'Modus','Jumlah lap':'Runden','Kamera':'Kamera','Ukuran tombol':'Tastengröße','Kualitas grafis':'Grafikqualität','Sensitivitas kemudi':'Lenkempfindlichkeit','Tutup':'Schließen','✕ Tutup':'✕ Schließen','Batal':'Abbrechen','Kembali':'Zurück','Masuk':'Anmelden','Daftar':'Registrieren','Akun / Keluar':'Konto / Abmelden','Main sebagai tamu':'Als Gast spielen','Toko':'Shop','PUTAR':'DREHEN','Koin belum cukup':'Nicht genug Münzen','Buat room':'Raum erstellen','Gabung':'Beitreten','Mulai balapan':'Rennen starten','Lewati ▶▶':'Überspringen ▶▶','Credits':'Credits','Bahasa':'Sprache'},
pt:{'MULAI':'INICIAR','Karakter':'Personagem','Kendaraan':'Veículo','Peta':'Mapa','Balapan':'Corrida','Pengaturan':'Configurações','Lagu: ON':'Música: ON','Lagu: OFF':'Música: OFF','Mode':'Modo','Jumlah lap':'Voltas','Kamera':'Câmera','Ukuran tombol':'Tamanho botão','Kualitas grafis':'Qualidade gráfica','Tutup':'Fechar','✕ Tutup':'✕ Fechar','Batal':'Cancelar','Kembali':'Voltar','Masuk':'Entrar','Daftar':'Cadastrar','Akun / Keluar':'Conta / Sair','Main sebagai tamu':'Convidado','Toko':'Loja','PUTAR':'GIRAR','Koin belum cukup':'Moedas insuficientes','Buat room':'Criar sala','Gabung':'Entrar na sala','Mulai balapan':'Começar corrida','Lewati ▶▶':'Pular ▶▶','Credits':'Créditos','Bahasa':'Idioma'},
hi:{'MULAI':'शुरू करें','Karakter':'किरदार','Kendaraan':'वाहन','Peta':'मैप','Balapan':'रेस','Pengaturan':'सेटिंग्स','Lagu: ON':'संगीत: चालू','Lagu: OFF':'संगीत: बंद','Jumlah lap':'लैप्स','Kamera':'कैमरा','Tutup':'बंद करें','✕ Tutup':'✕ बंद करें','Batal':'रद्द करें','Kembali':'वापस','Masuk':'लॉगिन','Daftar':'रजिस्टर','Main sebagai tamu':'अतिथि के रूप में','Toko':'दुकान','PUTAR':'घुमाएं','Lewati ▶▶':'छोड़ें ▶▶','Bahasa':'भाषा'},
th:{'MULAI':'เริ่ม','Karakter':'ตัวละคร','Kendaraan':'ยานพาหนะ','Peta':'แผนที่','Balapan':'แข่งขัน','Pengaturan':'ตั้งค่า','Lagu: ON':'เพลง: เปิด','Lagu: OFF':'เพลง: ปิด','Jumlah lap':'จำนวนรอบ','Tutup':'ปิด','✕ Tutup':'✕ ปิด','Batal':'ยกเลิก','Kembali':'กลับ','Masuk':'เข้าสู่ระบบ','Daftar':'สมัคร','Main sebagai tamu':'เล่นแบบผู้เยี่ยมชม','Toko':'ร้านค้า','PUTAR':'หมุน','Lewati ▶▶':'ข้าม ▶▶','Bahasa':'ภาษา'},
vi:{'MULAI':'BẮT ĐẦU','Karakter':'Nhân vật','Kendaraan':'Phương tiện','Peta':'Bản đồ','Balapan':'Đua xe','Pengaturan':'Cài đặt','Lagu: ON':'Nhạc: BẬT','Lagu: OFF':'Nhạc: TẮT','Jumlah lap':'Số vòng','Tutup':'Đóng','✕ Tutup':'✕ Đóng','Batal':'Hủy','Kembali':'Quay lại','Masuk':'Đăng nhập','Daftar':'Đăng ký','Main sebagai tamu':'Chơi khách','Toko':'Cửa hàng','PUTAR':'QUAY','Lewati ▶▶':'Bỏ qua ▶▶','Bahasa':'Ngôn ngữ'},
ru:{'MULAI':'СТАРТ','Karakter':'Персонаж','Kendaraan':'Транспорт','Peta':'Карта','Balapan':'Гонка','Pengaturan':'Настройки','Lagu: ON':'Музыка: ВКЛ','Lagu: OFF':'Музыка: ВЫКЛ','Jumlah lap':'Круги','Kamera':'Камера','Tutup':'Закрыть','✕ Tutup':'✕ Закрыть','Batal':'Отмена','Kembali':'Назад','Masuk':'Войти','Daftar':'Регистрация','Main sebagai tamu':'Как гость','Toko':'Магазин','PUTAR':'КРУТИТЬ','Lewati ▶▶':'Пропустить ▶▶','Bahasa':'Язык'},
it:{'MULAI':'AVVIA','Karakter':'Personaggio','Kendaraan':'Veicolo','Peta':'Mappa','Balapan':'Gara','Pengaturan':'Impostazioni','Lagu: ON':'Musica: ON','Lagu: OFF':'Musica: OFF','Jumlah lap':'Giri','Kamera':'Telecamera','Tutup':'Chiudi','✕ Tutup':'✕ Chiudi','Batal':'Annulla','Kembali':'Indietro','Masuk':'Accedi','Daftar':'Registrati','Main sebagai tamu':'Ospite','Toko':'Negozio','PUTAR':'GIRA','Lewati ▶▶':'Salta ▶▶','Bahasa':'Lingua'},
nl:{'MULAI':'START','Karakter':'Personage','Kendaraan':'Voertuig','Peta':'Kaart','Balapan':'Race','Pengaturan':'Instellingen','Lagu: ON':'Muziek: AAN','Lagu: OFF':'Muziek: UIT','Jumlah lap':'Ronden','Kamera':'Camera','Tutup':'Sluiten','✕ Tutup':'✕ Sluiten','Batal':'Annuleren','Kembali':'Terug','Masuk':'Inloggen','Daftar':'Registreren','Main sebagai tamu':'Gast','Toko':'Winkel','PUTAR':'DRAAIEN','Lewati ▶▶':'Overslaan ▶▶','Bahasa':'Taal'},
tr:{'MULAI':'BAŞLA','Karakter':'Karakter','Kendaraan':'Araç','Peta':'Harita','Balapan':'Yarış','Pengaturan':'Ayarlar','Lagu: ON':'Müzik: AÇIK','Lagu: OFF':'Müzik: KAPALI','Jumlah lap':'Tur sayısı','Kamera':'Kamera','Tutup':'Kapat','✕ Tutup':'✕ Kapat','Batal':'İptal','Kembali':'Geri','Masuk':'Giriş','Daftar':'Kayıt Ol','Main sebagai tamu':'Misafir','Toko':'Mağaza','PUTAR':'ÇEVİR','Lewati ▶▶':'Atla ▶▶','Bahasa':'Dil'}
};
function terjemahTeks(raw,d){
const t=raw.trim();if(!t)return raw;
if(d[t])return raw.replace(t,d[t]);
// Cek tanpa emoji di awal/akhir sederhana
const m=t.match(/^([^\w\s\u00C0-\u024F]+\s*)(.+)$/);
if(m&&d[m[2]])return raw.replace(t,m[1]+d[m[2]]);
return raw}
function terapBahasa(kode){
const d=(kode&&kode!='id'&&DICT[kode])?DICT[kode]:null;
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let n;while(n=w.nextNode()){
const p=n.parentElement;if(!p||p.tagName=='SCRIPT'||p.tagName=='STYLE'||p.tagName=='OPTION')continue;
if(n.__orig===undefined)n.__orig=n.nodeValue;
const hasil=d?terjemahTeks(n.__orig,d):n.__orig;
if(n.nodeValue!==hasil)n.nodeValue=hasil}
for(const opt of document.querySelectorAll('option')){
const selEl=opt.parentElement;
if(!selEl||selEl===slLang||selEl===document.activeElement)continue;
if(opt.__orig===undefined)opt.__orig=opt.textContent;
const hasil=d?terjemahTeks(opt.__orig,d):opt.__orig;
if(opt.textContent!==hasil)opt.textContent=hasil}}
if(!P.lang)P.lang='id';
const slLang=el('select',pages[4][1]);
slLang.setAttribute('aria-label','Bahasa');
for(const[k,n]of LANGS)slLang.add(new Option(n,k));
slLang.value=P.lang;
slLang.onchange=()=>{P.lang=slLang.value;save();slLang.blur();requestAnimationFrame(()=>terapBahasa(P.lang))};
setTimeout(()=>{if(P.lang&&P.lang!='id')terapBahasa(P.lang)},450);
})();
