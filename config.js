window.gantiSandi=/type=recovery/.test(location.hash);
window.CFG={url:'https://wudifftkpkfnmtojbkvx.supabase.co',key:'sb_publishable_RuegOiYoSBbpUl3HahyBgA_hF29b6HQ'};
// Cadangan untuk WebView yang memblokir penyimpanan
(function(){
  try{localStorage.setItem('_t','1');localStorage.removeItem('_t');return}catch(e){}
  var lama={};try{lama=JSON.parse(window.name)||{}}catch(e){}
  var data={L:lama.L||{},S:lama.S||{}};
  function simpan(){window.name=JSON.stringify(data)}
  function buat(isi){
    var alat={getItem:function(k){return k in isi?isi[k]:null},
      setItem:function(k,v){isi[k]=String(v);simpan()},
      removeItem:function(k){delete isi[k];simpan()}};
    return new Proxy(isi,{
      get:function(o,k){return Object.prototype.hasOwnProperty.call(alat,k)?alat[k]:o[k]},
      set:function(o,k,v){o[k]=String(v);simpan();return true},
      deleteProperty:function(o,k){delete o[k];simpan();return true}})}
  Object.defineProperty(window,'localStorage',{configurable:true,value:buat(data.L)});
  Object.defineProperty(window,'sessionStorage',{configurable:true,value:buat(data.S)});
})();

// Muat fitur chat global dan profil
addEventListener('load',function(){var s=document.createElement('script');s.src='sosial.js';document.body.appendChild(s);var f=document.createElement('script');f.src='fitur.js';document.body.appendChild(f);var l=document.createElement('script');l.src='login.js';document.body.appendChild(l);var h=document.createElement('script');h.src='hasil.js';document.body.appendChild(h);var k=document.createElement('script');k.src='panel.js';document.body.appendChild(k);var t=document.createElement('script');t.src='toko.js';document.body.appendChild(t);var m=document.createElement('script');m.src='teman.js';var j=document.createElement('script');j.src='jogja.js';document.body.appendChild(j);var u=document.createElement('script');u.src='kustom.js';document.body.appendChild(u);setTimeout(function(){var d=document.createElement('script');d.src='dev.js';document.body.appendChild(d)},900);setTimeout(function(){document.body.appendChild(m)},300)});

// Trailer pembuka: diputar otomatis sekali tiap game dibuka, sebelum layar login
(function(){
  try{if(sessionStorage.trailer)return;sessionStorage.trailer='1'}catch(e){}
  window.introAktif=1;
  var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:20;background:#000';
  var v=document.createElement('video');v.src='trailer.mp4';v.autoplay=true;v.playsInline=true;v.preload='auto';v.style.cssText='width:100%;height:100%;object-fit:contain';
  function tombol(teks,posisi){var b=document.createElement('button');b.textContent=teks;b.style.cssText='position:absolute;'+posisi+';padding:8px 14px;border-radius:20px;border:1px solid #fff8;background:#0009;color:#fff;font:700 14px sans-serif';d.appendChild(b);return b}
  d.appendChild(v);var lewati=tombol('Lewati ▶▶','right:14px;bottom:14px'),suara=tombol('🔇 Ketuk untuk suara','left:14px;bottom:14px');suara.hidden=true;document.body.appendChild(d);
  var mulai=false;
  function tutup(){if(!d.parentNode)return;v.pause();d.remove();window.introAktif=0}
  function putar(){v.play().catch(function(){v.muted=true;suara.hidden=false;v.play().catch(function(){suara.textContent='▶ Ketuk layar untuk memulai'})})}
  d.onclick=function(){if(v.muted||v.paused){v.muted=false;suara.hidden=true;v.play().catch(function(){})}};
  lewati.onclick=function(e){e.stopPropagation();tutup()};
  v.onplaying=function(){mulai=true};v.onended=tutup;v.onerror=tutup;
  setTimeout(function(){if(!mulai&&v.readyState<2)tutup()},12000);
  putar();
})();
