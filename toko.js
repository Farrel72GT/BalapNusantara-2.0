// Balap Nusantara: tampilan Toko bertab dan berkartu
(function(){
const css=document.createElement('style');css.textContent=`body.toko #coin,body.toko #zm{display:none!important}
#shop{padding:0!important;background:#000!important;justify-content:flex-start!important;gap:0!important;overflow:hidden!important}#shop *{touch-action:pan-x pan-y;box-sizing:border-box}
#shop .tb{display:flex;justify-content:center;align-items:flex-end;gap:5px;width:100%;flex:none;height:48px;position:relative}
#shop .tab{width:64px;height:40px;margin:0;padding:0;font-size:22px;border-radius:10px 10px 0 0;background:#8d897c!important;border:2px solid #555}#shop .tab.on{height:47px;background:#eceae2!important;border-color:#eceae2}
#shop .x{position:absolute;right:12px;top:6px;width:40px;height:36px;margin:0;padding:0;background:linear-gradient(#ff6b6b,#c01818)!important;border:2px solid #fff;border-radius:8px;font-size:18px}
#shop .bd{flex:1;min-height:0;width:100%;background:#eceae2;display:flex;flex-direction:column;align-items:center;padding:0 10px}
#shop .jd{margin:3px 0;font-size:20px;font-weight:900;color:#fff;text-shadow:-1px -1px 0 #222,1px -1px 0 #222,-1px 2px 0 #222,1px 2px 0 #222;flex:none}
#shop .tr{flex:1;min-height:0;width:100%;background:#34312b;border-radius:8px 8px 0 0;display:flex;gap:14px;overflow:auto;padding:8px 14px;justify-content:safe center;align-items:stretch}
#shop .kt{flex:none;width:150px;margin:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;border-radius:10px;border:2px solid #14313a;background:radial-gradient(circle at 50% 45%,#a5eeff,#3fa9c9 75%)!important;color:#fff;overflow:hidden;font-size:14px}
#shop .kt.u{background:radial-gradient(circle at 50% 45%,#c79bff,#5b12b5 75%)!important}#shop .kt b{padding:5px 2px;width:100%;background:#0003}#shop .kt .ik{font-size:54px;line-height:1.1}#shop .kt img.ik{height:70px;max-width:90%;object-fit:contain}
#shop .kt small{padding:0 6px;font-size:11px;line-height:1.25}#shop .hg{width:90%;margin-bottom:6px;padding:6px 2px;border-radius:7px;background:#0006;font-size:17px;display:flex;justify-content:center;align-items:center;gap:5px}#shop .hg img{width:20px;height:20px;object-fit:contain}
#shop .rd{color:#ff8d85}#shop .hj{background:#2b9e3f}
#shop .bw{flex:none;width:100%;display:flex;justify-content:center;gap:28px;align-items:center;height:42px;background:linear-gradient(#a9d27c,#77a94f);border-top:3px solid #222}
#shop .bw span{display:flex;align-items:center;gap:6px;background:#2f5a27;border-radius:8px;padding:3px 14px;min-width:110px;justify-content:flex-end;font-size:16px}#shop .bw img{width:26px;height:26px;object-fit:contain}
#shop #note{position:absolute;bottom:46px;left:0;right:0;text-align:center;min-height:0;font-size:15px;text-shadow:0 1px 3px #000,0 0 6px #000;pointer-events:none;z-index:2}
#shop .sp{display:flex;align-items:center;gap:26px;margin:auto}#shop .rw{position:relative;zoom:.82}#shop .rw>i{position:absolute;left:93px;top:-6px;z-index:2;font-style:normal;color:#fff;text-shadow:0 1px 3px #000}#shop .sp>button{font-size:18px;padding:14px 26px}`;document.head.append(css);
const beliKunci=[...shop.querySelectorAll('button')].find(b=>b.textContent.startsWith('Beli kunci'));
const lama=[...shop.children],gudang=el('div',shop);gudang.hidden=true;gudang.append(...lama);
const tb=el('div',shop);tb.className='tb';const bd=el('div',shop);bd.className='bd';const jd=el('div',bd);jd.className='jd';const tr=el('div',bd);tr.className='tr';const bw=el('div',shop);bw.className='bw';shop.append(note);
const dompet=src=>{const s=el('span',bw),t=el('b',s),i=el('img',s);i.src=src;i.alt='';return t},dk=dompet(U.coin),dq=dompet(U.key);
const sp=document.createElement('div');sp.className='sp';const rw=el('div',sp);rw.className='rw';el('i',rw,'▼');rw.append(wh);sp.append(spin0);
const TAB=[['⚡','Kemampuan'],['🎨','Efek Drift'],['🎡','Spin Wheel · 100 koin'],['🎁','Peti & Kunci']];let aktif=0;
const tabs=TAB.map(([ik,nama],i)=>{const b=el('button',tb,ik);b.className='tab';b.setAttribute('aria-label',nama);b.onclick=()=>{aktif=i;note.textContent='';tr.scrollLeft=0;render()};return b});
const x=el('button',tb,'✕');x.className='x';x.setAttribute('aria-label','Tutup toko');x.onclick=()=>{shop.style.display='none';document.body.classList.remove('toko')};
function kartu(judul,ikon,ket,harga,ikonHarga,kelas,aksi){const k=el('button',tr);k.className='kt';el('b',k,judul);
if(ikon.startsWith('data:')){const i=el('img',k);i.className='ik';i.src=ikon;i.alt=''}else{const s=el('span',k,ikon);s.className='ik'}
el('small',k,ket);const h=el('span',k,harga);h.className='hg '+kelas;if(ikonHarga){const i=el('img',h);i.src=ikonHarga;i.alt=''}k.onclick=()=>{aksi();render()};return k}
function render(){tabs.forEach((b,i)=>b.classList.toggle('on',i==aktif));jd.textContent=TAB[aktif][1];dk.textContent=P.c.toLocaleString('id-ID');dq.textContent=P.k;
if(aktif==2){if(tr.firstChild!==sp){tr.textContent='';tr.append(sp)}return}tr.textContent='';
if(aktif==0)AB.forEach((a,i)=>{const punya=P.ab.includes(i);kartu(a[0],['⚡','🛡️','⏱️'][i],a[2],punya?(P.eq==i?'✔ Dipakai':'Pakai'):a[1],punya?null:U.coin,punya?(P.eq==i?'hj':''):P.c<a[1]?'rd':'',()=>abox.children[i].click())});
if(aktif==1)FX.forEach((f,i)=>{const punya=P.own.includes(i);const k=kartu(f[0],'💨',punya?'Sudah dimiliki':'Warna asap drift',punya?(P.fx==i?'✔ Dipakai':'Pakai'):f[1],punya?null:U.coin,punya?(P.fx==i?'hj':''):P.c<f[1]?'rd':'',()=>{fs.value=i;fs.onchange()});k.style.setProperty('background',`radial-gradient(circle at 50% 45%,#${f[2].toString(16).padStart(6,'0')},#232833 78%)`,'important')});
if(aktif==3){const a=kartu('Peti Nusantara',U.chest,'100 koin 40% · 250 koin 30% · warna efek 20% · kemampuan 10%','Buka · 1',U.key,P.k?'':'rd',()=>cb.click());a.classList.add('u');
kartu('Kunci',U.key,'Untuk membuka peti',150,U.coin,P.c<150?'rd':'',()=>beliKunci.click())}}
const asli=shopDraw;shopDraw=function(){asli();render()};
setInterval(()=>document.body.classList.toggle('toko',shop.style.display=='flex'),150);
})();
