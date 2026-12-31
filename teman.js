// Balap Nusantara: teman, status online, undangan, dan tim di lobby
(function(){
if(!SB)return;
const css=document.createElement('style');css.textContent=`body.teman #coin,body.teman #zm{display:none!important}
#tm{position:fixed;z-index:7;top:0;right:0;bottom:0;width:min(36vw,340px);display:none;flex-direction:column;background:#17121fee;border-left:2px solid #ffd76a;color:#fff;box-sizing:border-box;font-size:13px}#tm *{box-sizing:border-box;touch-action:pan-y}
#tm button,#pop button{margin:0;padding:6px 10px;border-radius:6px}#tm .tab{display:flex;flex:none}#tm .tab button{flex:1;background:#2a2436!important;border-radius:0;font-size:17px}#tm .tab button.on{background:#ece8f4!important;text-shadow:none}
#tm .ls{flex:1;overflow-y:auto;padding:4px 6px}#tm .br{display:flex;gap:6px;align-items:center;padding:4px;margin-bottom:4px;background:linear-gradient(90deg,#31294a,#1d2438);border-radius:6px}#tm .br img,#pop img{width:38px;height:38px;border-radius:5px;object-fit:cover;background:#456;flex:none}
#tm .nm{flex:1;min-width:0;text-align:left;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#tm .nm small{display:block;color:#98a}#tm .on1 small{color:#35e08a}#tm .off{opacity:.65}#tm .br button{background:#188a3c!important}#tm .br button.r{background:#8a1c1c!important}
#tm input{width:100%;font-size:14px;text-align:left;margin-bottom:6px}#tm .bw{flex:none;padding:6px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;background:#0006}#tm .bw span{width:100%;text-align:center;color:#ffd76a}
#pop{position:fixed;z-index:15;top:12px;left:50%;transform:translateX(-50%);display:none;gap:10px;align-items:center;padding:8px 12px;background:#2a140ef7;border:2px solid #ffd76a;border-radius:12px;color:#fff;font-size:14px;white-space:nowrap}`;document.head.append(css);
const blank='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><rect width="9" height="9" fill="#456"/><circle cx="4.5" cy="3.4" r="1.7" fill="#cde"/><path d="M1.3 9c0-4.6 6.4-4.6 6.4 0" fill="#cde"/></svg>');
const panel=el('div',document.body);panel.id='tm';const tb=el('div',panel);tb.className='tab';const ls=el('div',panel);ls.className='ls';const bw=el('div',panel);bw.className='bw';
const pop=el('div',document.body);pop.id='pop';
let tab=0,buka=false,ships=[],orang={},pesan='',cari='',hasil=[];
const uid=()=>user&&user.id,kolom='id,name,avatar,last_seen,code';
const online=p=>Date.now()-Date.parse(p.last_seen)<60000;
const lalu=p=>{const m=Math.max(1,Math.round((Date.now()-Date.parse(p.last_seen))/60000));return online(p)?'Online':m<60?m+' menit lalu':m<1440?Math.floor(m/60)+' jam lalu':Math.floor(m/1440)+' hari lalu'};
const lain=s=>s.requester==uid()?s.addressee:s.requester;
async function muat(){if(!uid())return;const{data,error}=await SB.from('friendships').select('id,requester,addressee,status');if(error){pesan=error.message;return gambar()}ships=data||[];const ids=ships.map(lain);if(ids.length){const r=await SB.from('profiles').select(kolom).in('id',ids);(r.data||[]).forEach(p=>orang[p.id]=p)}gambar()}
function baris(p,ket){const d=el('div',ls);d.className='br';const i=el('img',d);i.src=p.avatar||blank;i.alt='';const n=el('div',d,p.name);n.className='nm';el('small',n,ket||'ID '+p.code);return d}
const tombol=(parent,t,f,k)=>{const b=el('button',parent,t);b.className=k||'';b.onclick=f;return b};
async function tambah(p){const{error}=await SB.from('friendships').insert({addressee:p.id});pesan=error?(error.code=='23505'?'Sudah berteman atau menunggu konfirmasi':error.message):'Permintaan terkirim ke '+p.name;muat()}
async function cariPemain(){const q=cari.trim().replace(/[%_,()]/g,'');if(q.length<2){pesan='Ketik minimal 2 huruf';return gambar()}
const r=/^[0-9a-f]{8}$/i.test(q)?await SB.from('profiles').select(kolom).eq('code',q.toUpperCase()).neq('id',uid()).limit(10):{data:[]};
const n=await SB.from('profiles').select(kolom).ilike('name','%'+q+'%').neq('id',uid()).limit(20);hasil=[...(r.data||[]),...(n.data||[])].filter((p,i,a)=>a.findIndex(x=>x.id==p.id)==i);pesan=n.error?n.error.message:hasil.length?'':'Pemain tidak ditemukan';gambar()}
// ----- tim -----
let tim=null,anggota=[];const data=()=>({uid:uid(),name:pname,c:sel.c,v:sel.v,at:tim.at});
function keluarTim(){if(tim)SB.removeChannel(tim.ch);tim=null;anggota=[];pasang();gambar()}
function masukTim(code){return new Promise(ok=>{keluarTim();const ch=SB.channel('party-'+code,{config:{presence:{key:uid()},broadcast:{self:false}}});tim={code,ch,at:Date.now(),kirim:''};
ch.on('presence',{event:'sync'},()=>{anggota=Object.values(ch.presenceState()).map(a=>a[a.length-1]).sort((a,b)=>a.at-b.at).slice(0,4);pasang();gambar()}).on('broadcast',{event:'mulai'},()=>setTimeout(()=>MP.tx({t:'join',code,c:sel.c,v:sel.v}),1200))
.subscribe(s=>{if(s=='SUBSCRIBED'){tim.kirim=sel.c+'/'+sel.v;ch.track(data());ok()}})})}
const ketua=()=>tim&&anggota[0]&&anggota[0].uid==uid();
async function undang(p){if(!tim)await masukTim(String(100000+Math.random()*900000|0));if(anggota.length>=4){pesan='Tim penuh';return gambar()}const{error}=await SB.from('invites').insert({to_id:p.id,room:tim.code});pesan=error?error.message:'Undangan dikirim ke '+p.name;gambar()}
let menunggu=0;
function mulaiMabar(){menunggu=anggota.length;MP.tx({t:'join',code:tim.code,c:sel.c,v:sel.v});tim.ch.send({type:'broadcast',event:'mulai',payload:{}})}
const pesanAsli=MP.ws.onmessage;MP.ws.onmessage=e=>{pesanAsli(e);const m=JSON.parse(e.data);if(menunggu&&m.t=='room'&&m.players.length>=menunggu){menunggu=0;setTimeout(()=>MP.tx({t:'start',m:sel.m,l:sel.l}),600)}};
// ----- mobil & karakter teman di lobby -----
let grup=null,cap='',mixer=[],versi=0;
async function pasang(){if(!show)return;const lain_=anggota.filter(a=>a.uid!=uid()),k=JSON.stringify(lain_.map(a=>[a.uid,a.c,a.v]));if(k==cap&&grup&&grup.parent==show)return;cap=k;const v_=++versi,g=new T.Group(),mx=[];
for(let i=0;i<lain_.length;i++){const a=lain_[i],[x,z]=[[-4.3,-.8],[4.4,-1],[0,-4.6]][i];const m=G[a.v?'s':'b'].scene.clone(true);m.position.set(0,-new T.Box3().setFromObject(m).min.y,0);const w=new T.Group();w.add(m);w.position.set(x,0,z);g.add(w);
const d=await load(CH[a.c?1:0][1]);d.scene.position.set(x+(i==1?-1.7:1.7),0,z+1.2);d.scene.traverse(o=>o.frustumCulled=false);g.add(d.scene);const am=new T.AnimationMixer(d.scene),an=d.animations.find(q=>q.name=='Idle');if(an)am.clipAction(an).play();mx.push(am)}
if(v_!=versi)return;if(grup&&grup.parent)grup.parent.remove(grup);grup=g;mixer=mx;show.add(g);if(lain_.length)zoom=Math.max(zoom,8.6)}
const putar=loop;let t0=0;loop=function(t){const dt=Math.min(.1,(t-t0)/1000)||0;t0=t;if(state=='menu')for(const m of mixer)m.update(dt);putar(t)};
// ----- panel -----
function tutup(){buka=false;panel.style.display='none';document.body.classList.remove('teman');size()}
function gambar(){if(!buka)return;tb.textContent='';const masuk=ships.filter(s=>s.status=='pending'&&s.addressee==uid());
['👥','🔍','🔔'+(masuk.length?masuk.length:''),'✕'].forEach((t,i)=>tombol(tb,t,()=>{if(i==3)return tutup();tab=i;pesan='';gambar()},i==tab?'on':''));
if(tab!=1||!ls.querySelector('input'))ls.textContent='';else while(ls.lastChild.tagName!='INPUT'&&ls.lastChild.dataset.tetap!='1')ls.lastChild.remove();
if(tab==0){const t=ships.filter(s=>s.status=='accepted').map(s=>({s,p:orang[lain(s)]})).filter(x=>x.p).sort((a,b)=>Date.parse(b.p.last_seen)-Date.parse(a.p.last_seen));
if(!t.length)el('p',ls,'Belum ada teman. Cari lewat 🔍.');for(const{p}of t){const d=baris(p,lalu(p));d.classList.add(online(p)?'on1':'off');if(anggota.some(a=>a.uid==p.id))el('span',d,'Di tim');else if(online(p))tombol(d,'+',()=>undang(p)).setAttribute('aria-label','Undang '+p.name)}}
if(tab==1){if(!ls.querySelector('input')){const i=el('input',ls);i.placeholder='Nama akun atau ID Pemain';i.value=cari;i.oninput=()=>cari=i.value;i.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')cariPemain()};tombol(ls,'Cari',cariPemain).dataset.tetap='1'}
for(const p of hasil){const d=baris(p);if(!ships.some(s=>lain(s)==p.id))tombol(d,'Tambah',()=>tambah(p))}}
if(tab==2){if(!masuk.length)el('p',ls,'Tidak ada permintaan pertemanan.');for(const s of masuk){const p=orang[s.requester];if(!p)continue;const d=baris(p,'ingin berteman');tombol(d,'✓',async()=>{await SB.from('friendships').update({status:'accepted'}).eq('id',s.id);muat()});tombol(d,'✕',async()=>{await SB.from('friendships').delete().eq('id',s.id);muat()},'r')}}
bw.textContent='';if(pesan)el('span',bw,pesan);
if(tim){el('span',bw,'Tim: '+anggota.map(a=>a.name).join(', '));if(ketua()&&anggota.length>1)tombol(bw,'▶ Mulai Mabar',mulaiMabar);else if(anggota.length>1)el('span',bw,'Menunggu ketua memulai…');tombol(bw,'Keluar tim',keluarTim)}
tombol(bw,'Pakai kode room',()=>{tutup();$('mp').style.display='flex'})}
const mabar=[...cats.querySelectorAll('button')].find(b=>b.dataset.mabar=='1'||/mabar|online|jaringan|联机|온라인|オンライン|أونلاين|en línea|en ligne|çevrimiçi/i.test(b.textContent))||cats.querySelectorAll('button')[6];
if(mabar){mabar.dataset.mabar='1';mabar.onclick=()=>{if(!uid())return $('auth').style.display='flex';buka=true;tab=0;pesan='';panel.style.display='flex';document.body.classList.add('teman');cam.clearViewOffset();cam.updateProjectionMatrix();gambar();muat()}}
// ----- undangan masuk -----
let terakhir=0,kanal=null;
async function cekUndangan(){const{data:r}=await SB.from('invites').select('id,from_id,room,created_at').eq('to_id',uid()).order('id',{ascending:false}).limit(1);const u=r&&r[0];if(!u||u.id<=terakhir||Date.now()-Date.parse(u.created_at)>60000||state!='menu')return;terakhir=u.id;
const{data:p}=await SB.from('profiles').select(kolom).eq('id',u.from_id).maybeSingle();pop.textContent='';const i=el('img',pop);i.src=p&&p.avatar||blank;i.alt='';el('span',pop,(p?p.name:'Teman')+' mengundangmu mabar');
tombol(pop,'Terima',async()=>{pop.style.display='none';await masukTim(u.room);mabar.onclick()});tombol(pop,'Tolak',()=>pop.style.display='none');pop.style.display='flex';beep(880,.4);setTimeout(()=>pop.style.display='none',30000)}
let n=0;setInterval(()=>{if(!uid())return;if(!kanal){kanal=SB.channel('undangan-'+uid()).on('postgres_changes',{event:'INSERT',schema:'public',table:'invites',filter:'to_id=eq.'+uid()},cekUndangan).subscribe();SB.rpc('hadir').then(()=>{})}
n++;if(n%20==0&&!document.hidden)SB.rpc('hadir').then(()=>{});if(n%6==0)cekUndangan();if(buka&&n%10==0)muat();
if(tim){const k=sel.c+'/'+sel.v;if(k!=tim.kirim){tim.kirim=k;tim.ch.track(data())}if(state=='menu')pasang()}
if(buka&&state!='menu')tutup()},1000);
})();
