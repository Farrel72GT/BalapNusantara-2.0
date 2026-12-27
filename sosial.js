// Balap Nusantara: profil akun + chat global. Dimuat setelah game.
(function(){
if(!SB)return;
const css=document.createElement('style');css.textContent=`#menu{--w:min(42vw,calc((100vh - 24px)/1.52))!important}
#cats button:nth-child(n+7){grid-column:auto!important;font-size:calc(var(--w)*.05)!important;padding:4px!important}
#chip{display:flex;align-items:center;gap:8px;padding:2px 8px;border:2px solid #ffd76a;border-radius:10px;background:#0006!important;text-align:left;margin:0;height:calc(var(--w)*.14);box-sizing:border-box;font-size:calc(var(--w)*.047)}
.av{width:36px;height:36px;border-radius:6px;object-fit:cover;background:#555;flex:none}#chip .av{height:100%;width:auto;aspect-ratio:1}
#chat,#prof_{position:fixed;inset:0;z-index:8;display:none;flex-direction:column;background:#1b222cfa;padding:8px 12px;box-sizing:border-box;touch-action:pan-y;font-weight:500}
.top{display:flex;gap:10px;align-items:center;flex:none;color:#fff;font-weight:700}.top button{background:#2c3848;border-radius:4px;padding:6px 12px}
#list{flex:1;overflow-y:auto;touch-action:pan-y;margin:6px 0}.msg{display:flex;gap:8px;padding:5px 0;font-size:14px;line-height:1.35;word-break:break-word;text-align:left}
.nm{color:#35e08a;font-weight:700}.me .nm{color:#4cc3ff}.tm{color:#8b96a5;font-size:11px;margin-left:6px}.hide{background:none!important;padding:0 6px;margin:0 0 0 6px;color:#8b96a5;font-size:11px}
#bar{display:flex;gap:6px;flex:none}#bar input{flex:1;width:auto;text-align:left;background:#0d1117;color:#fff;border:1px solid #556;font-size:15px}#bar button,#prof_ button.b{background:#0b5c8c;border-radius:4px}
#prof_{overflow-y:auto;align-items:center}#prof_>*{flex:none}#prof_ .big{width:96px;height:96px}#prof_ input[type=text]{width:200px}#prof_ table{border-spacing:14px 4px;font-size:14px;color:#fff;text-align:left}`;
document.head.append(css);
const blank='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><rect width="9" height="9" fill="#456"/><circle cx="4.5" cy="3.4" r="1.7" fill="#cde"/><path d="M1.3 9c0-4.6 6.4-4.6 6.4 0" fill="#cde"/></svg>');
const img=(parent,cls)=>{const i=el('img',parent);i.className='av '+(cls||'');i.alt='';i.src=blank;return i};
let mine=null,uid=null,ch=null;const people={},seen=new Set(),hidden=new Set();

// kartu profil di atas logo
const chip=el('button',$('menu'));chip.id='chip';$('menu').prepend(chip);const cav=img(chip),ctx=el('span',chip,'Masuk / Daftar');

// layar profil
const pr=el('div',document.body);pr.id='prof_';const pt=el('div',pr);pt.className='top';el('button',pt,'‹ Kembali').onclick=()=>pr.style.display='none';el('span',pt,'PROFIL PEMAIN');
const big=img(pr,'big'),file=el('input',pr);file.type='file';file.accept='image/*';file.hidden=true;
const pick=el('button',pr,'📷 Ganti foto');pick.className='b';pick.onclick=()=>file.click();
const av=el('div',pr);el('small',av,'atau pilih avatar: ');
['🏎️','🛵','🦅','🐯','🐉','🔥','😎','👑'].forEach(e=>{const b=el('button',av,e);b.style.cssText='background:#2c3848;padding:4px 7px;margin:2px;font-size:20px';b.onclick=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#7a1610';g.fillRect(0,0,128,128);g.font='80px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,64,70);push({avatar:c.toDataURL('image/jpeg',.85)})}});
if(/; wv\)/.test(navigator.userAgent))el('small',av,' (Jika galeri tidak terbuka, aplikasi ini memblokir unggah file.)');
const nm=el('input',pr);nm.type='text';nm.maxLength=16;nm.placeholder='Nama pemain';const sv=el('button',pr,'Simpan nama');sv.className='b';
const note=el('small',pr),stat=el('table',pr);
function paint(){if(!mine)return;cav.src=big.src=mine.avatar||blank;ctx.textContent=mine.name+' · '+rank();pname=mine.name}
async function push(change){note.textContent='Menyimpan…';const next={...mine,...change};const{error}=await SB.from('profiles').upsert(next);if(error){note.textContent='Gagal: '+error.message;return}mine=next;people[uid]=next;note.textContent='Tersimpan';paint()}
sv.onclick=()=>nm.value.trim()&&push({name:nm.value.trim()});
file.onchange=()=>{const f=file.files[0];if(!f)return;const url=URL.createObjectURL(f),im=new Image();
im.onload=()=>{const c=document.createElement('canvas'),m=Math.min(im.width,im.height);c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,128,128);g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,128,128);URL.revokeObjectURL(url);file.value='';push({avatar:c.toDataURL('image/jpeg',.8)})};
im.onerror=()=>note.textContent='File ini bukan gambar yang bisa dibaca';im.src=url};
chip.onclick=()=>{if(!user)return $('auth').style.display='flex';if(!mine)return;nm.value=mine.name;note.textContent='';stat.textContent='';
[['Rank',rank()],['Poin',P.rr+' RR'],['Koin',P.c],['Rekor Surakarta',(localStorage.best0||'-')+' dtk'],['Rekor Colomadu',(localStorage.best1||'-')+' dtk'],['ID Pemain',uid.slice(0,8).toUpperCase()]].forEach(([a,b])=>{const r=el('tr',stat);el('td',r,a);el('td',r,String(b))});pr.style.display='flex'};

// chat global
const chat=el('div',document.body);chat.id='chat';const ct=el('div',chat);ct.className='top';el('button',ct,'‹ Kembali').onclick=()=>chat.style.display='none';el('span',ct,'🌐 GLOBAL');const info=el('small',ct);
const list=el('div',chat);list.id='list';const bar=el('div',chat);bar.id='bar';const inp=el('input',bar);inp.maxLength=200;inp.placeholder='Masukkan teks…';const send=el('button',bar,'➤');
const when=t=>{const d=new Date(t),j=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});return d.toDateString()==new Date().toDateString()?j:d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})+' '+j};
async function who(ids){const need=[...new Set(ids)].filter(i=>!people[i]);if(!need.length)return;const{data}=await SB.from('profiles').select('id,name,avatar').in('id',need);(data||[]).forEach(p=>people[p.id]=p)}
function add(m){if(seen.has(m.id)||hidden.has(m.user_id))return;seen.add(m.id);const p=people[m.user_id]||{name:'Pemain'},low=list.scrollHeight-list.scrollTop-list.clientHeight<60;
const row=el('div',list);row.className='msg'+(m.user_id==uid?' me':'');row.dataset.u=m.user_id;img(row).src=p.avatar||blank;const box=el('div',row),head=el('div',box);
const n=el('span',head,p.name);n.className='nm';const t=el('span',head,when(m.created_at));t.className='tm';
if(m.user_id!=uid){const h=el('button',head,'sembunyikan');h.className='hide';h.onclick=()=>{hidden.add(m.user_id);list.querySelectorAll('[data-u="'+m.user_id+'"]').forEach(x=>x.remove())}}
el('div',box,m.body);if(low)list.scrollTop=list.scrollHeight}
async function load(){info.textContent='Memuat…';const{data,error}=await SB.from('messages').select('id,user_id,body,created_at').order('id',{ascending:false}).limit(50);
if(error){info.textContent='Gagal memuat: '+error.message;return}await who(data.map(m=>m.user_id));data.reverse().forEach(add);info.textContent='';list.scrollTop=list.scrollHeight}
async function post(){const body=inp.value.trim();if(!body)return;send.disabled=true;const{error}=await SB.from('messages').insert({body});send.disabled=false;if(error)info.textContent=error.message;else{inp.value='';info.textContent='';load()}}
send.onclick=post;inp.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')post()};
el('button',cats,'💬 Chat Global').onclick=()=>{if(!user)return $('auth').style.display='flex';chat.style.display='flex';load();
if(!ch)ch=SB.channel('chat-global').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},async e=>{await who([e.new.user_id]);add(e.new)}).subscribe()};

// tunggu login
let busy=false;setInterval(async()=>{if(!user||busy)return;if(mine&&uid==user.id){paint();return}busy=true;uid=user.id;
let{data,error}=await SB.from('profiles').select('id,name,avatar').eq('id',uid).maybeSingle();
if(!error&&!data){data={id:uid,name:(pname||'Pemain').trim().slice(0,16)||'Pemain',avatar:''};error=(await SB.from('profiles').insert(data)).error}
if(!error){mine=people[uid]=data;paint()}busy=false},1500);
})();
