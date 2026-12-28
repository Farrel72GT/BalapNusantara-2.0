// Balap Nusantara: panel kategori di tengah lobby, dan teks Credits
(function(){
const CREDIT='Game dibuat oleh seorang mahasiswa S1 informatika Universitas Islam Negeri Raden Mas Said Surakarta yang bernama Farrel Ardika Nugraha.';
const css=document.createElement('style');css.textContent=`#kat{position:fixed;z-index:6;top:19%;bottom:7%;width:min(34vw,340px);display:none;flex-direction:column;background:#2a140ef2;border:2px solid #ffd76a;border-radius:14px;box-shadow:0 6px 24px #000a;color:#fff;box-sizing:border-box;overflow:hidden}
#kath{display:flex;justify-content:space-between;align-items:center;flex:none;padding:4px 6px 4px 14px;background:#7a1610;color:#ffd76a;font-size:15px}#kath button{margin:0;padding:4px 12px}
#kati{flex:1;overflow-y:auto;touch-action:pan-y;padding:10px;text-align:center}#kati button,#kati select{touch-action:pan-y}#kati button{margin:4px}#kati select{width:92%;margin:4px 0}#kati>div:not([hidden]){display:block}
#kati button.map{display:inline-block;background:center/cover;width:44%;min-width:100px;height:64px;border:3px solid #ffd76a;vertical-align:top}#kati button.map.on{border-color:#2fe06a;box-shadow:0 0 10px #2fe06a}
#kati p{font-size:15px;line-height:1.6;margin:6px 4px 12px}
#crt:not([hidden]){position:fixed;z-index:12;top:50%!important;left:50%;transform:translate(-50%,-50%);width:min(70vw,360px);padding:20px;box-sizing:border-box;background:#2a140ef7;border:2px solid #ffd76a;border-radius:14px;font-size:15px!important;line-height:1.6;text-align:center;color:#fff}
#crt::after{content:'(ketuk untuk menutup)';display:block;margin-top:10px;font-size:11px;color:#ffd76a}`;document.head.append(css);
const kat=el('div',document.body);kat.id='kat';const kepala=el('div',kat);kepala.id='kath';const judul=el('b',kepala),tutup=el('button',kepala,'✕');tutup.setAttribute('aria-label','Tutup panel');const isi=el('div',kat);isi.id='kati';
for(const[,pg]of pages)isi.append(pg);
const kredit=el('div',isi);kredit.hidden=true;el('p',kredit,CREDIT);const balik=el('button',kredit,'‹ Kembali');
const set=pages[4][1];
const atur=()=>{const i=pages.findIndex(([,pg])=>!pg.hidden),buka=state=='menu'&&$('menu').style.display!='none'&&(i>=0||!kredit.hidden);kat.style.display=buka?'flex':'none';
if(buka){judul.textContent=!kredit.hidden?'Credits':pages[i][0].textContent;kat.style.left=$('menu').offsetWidth+10+'px'}};
const tutupSemua=()=>{kredit.hidden=true;for(const[b,pg]of pages){pg.hidden=true;b.classList.remove('on')}atur()};
tutup.onclick=tutupSemua;
for(const[b]of pages){const lama=b.onclick;b.onclick=e=>{kredit.hidden=true;lama.call(b,e);isi.scrollTop=0;atur()}}
const tombol=[...set.querySelectorAll('button')].find(b=>b.textContent=='Credits');
if(tombol)tombol.onclick=()=>{set.hidden=true;kredit.hidden=false;isi.scrollTop=0;atur()};
balik.onclick=()=>{kredit.hidden=true;set.hidden=false;atur()};
// Credits di menu pause
const crt=$('crt');if(crt){crt.textContent=CREDIT;crt.onclick=()=>{crt.hidden=true}}
setInterval(()=>{atur();if(crt&&state!='pause')crt.hidden=true},250);
})();
