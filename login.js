// Balap Nusantara: tampilan login dari gambar desain
(function(){
if(!SB||!$('auth'))return;
const box=$('auth'),[nm,em,pw]=box.querySelectorAll('input'),[masuk,daftar,tamu]=box.querySelectorAll('button'),msg=box.querySelector('small');
const P_=(n,x0,y0,x1,y1)=>{n.style.cssText=`position:absolute;margin:0;box-sizing:border-box;left:${(x0-1453)/10.97}%;top:${(y0-54)/13.89}%;width:${(x1-x0)/10.97}%;height:${(y1-y0)/13.89}%`;panel.append(n);return n};
const css=document.createElement('style');css.textContent=`#auth{justify-content:flex-start!important;align-items:flex-end!important;background:#0009!important;overflow:auto;touch-action:pan-y;padding:4px 6% 4px 8px;box-sizing:border-box}
#panel{position:relative;flex:none;aspect-ratio:720/912;background:url(login.png) center/100% 100% no-repeat;margin:auto 0}
#panel button{background:transparent!important;padding:0;font-size:0;border-radius:8px}#panel button:active{box-shadow:0 0 14px #ffd76a}
#panel input{background:#3d3932!important;border:0;outline:0;color:#fff;text-align:left;padding:0 6px;border-radius:4px;font-size:calc(var(--h)*.031);user-select:text}
#panel input::placeholder{color:#cfc7b8}#panel small{color:#ffe08a;text-align:center;font-size:calc(var(--h)*.028);line-height:1.1;pointer-events:none;text-shadow:0 1px 3px #000}`;document.head.append(css);
const panel=el('div',box);panel.id='panel';box.querySelector('h3').remove();
const ukur=()=>{const h=Math.max(innerHeight-8,Math.min(screen.width,screen.height)-60,300);panel.style.height=h+'px';panel.style.setProperty('--h',h+'px')};ukur();addEventListener('orientationchange',()=>setTimeout(ukur,400));
P_(nm,1644,624,2440,706);P_(em,1644,757,2440,839);P_(pw,1644,890,2355,972);nm.placeholder='Nama pemain (saat daftar)';
masuk.textContent='Masuk';P_(masuk,1543,1023,2093,1133);P_(daftar,2117,1023,2462,1133);P_(tamu,1547,1213,2458,1320);P_(msg,1546,1142,2458,1208);
const mata=P_(el('button',box,'Lihat kata sandi'),2360,890,2450,972);mata.onclick=()=>{pw.type=pw.type=='password'?'text':'password'};
const lupa=P_(el('button',box,'Lupa kata sandi'),1760,1345,2240,1405);
lupa.onclick=async()=>{const e=em.value.trim();if(!e){msg.textContent='Isi email dulu, lalu tekan lagi';return}msg.textContent='Mengirim…';const{error}=await SB.auth.resetPasswordForEmail(e,{redirectTo:location.origin});msg.textContent=error?error.message:'Cek email Anda untuk tautan ganti sandi'};
// dibuka dari tautan email "ganti sandi"
if(window.gantiSandi){const g=el('div',document.body);g.className='p';g.style.cssText='display:flex;z-index:10';el('h3',g,'Buat kata sandi baru');const b=el('input',g);b.type='password';b.placeholder='Minimal 6 karakter';b.style.width='230px';const n=el('small',g);
el('button',g,'Simpan').onclick=async()=>{const{error}=await SB.auth.updateUser({password:b.value});if(error)n.textContent=error.message;else{g.remove();history.replaceState(null,'',location.pathname)}};el('button',g,'Batal').onclick=()=>g.remove()}
})();
