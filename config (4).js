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
addEventListener('load',function(){var s=document.createElement('script');s.src='sosial.js';document.body.appendChild(s);var f=document.createElement('script');f.src='fitur.js';document.body.appendChild(f)});
