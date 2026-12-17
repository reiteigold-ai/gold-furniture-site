/* מוסיף להודעת הוואטסאפ לחנות: שם מוצר, קוד מוצר וקישור לתמונה (בלי יצרן ומחיר) */
(function(){
function code(img){
  var m=img.match(/^(ap|chairs|img|cut|photo)\/([^.]+)\./);if(!m)return'';
  var p={ap:'AP',chairs:'CH',img:'IM',cut:'CT',photo:'PH'}[m[1]];
  var s=m[2];if(m[1]==='ap')s=s.slice(0,6);
  return p+'-'+s.toUpperCase();
}
function rel(src){
  try{var u=new URL(src,location.href);return u.pathname.replace(/^.*\/((ap|chairs|img|cut|photo)\/[^\/]+)$/,'$1');}catch(e){return''}
}
function findImg(a){
  var n=a,i,imgs;
  for(i=0;i<6&&n;i++,n=n.parentElement){
    imgs=n.querySelectorAll&&n.querySelectorAll('img');
    if(imgs){for(var j=0;j<imgs.length;j++){var r=rel(imgs[j].currentSrc||imgs[j].src);if(/^(ap|chairs|img|cut|photo)\//.test(r))return imgs[j]}}
  }
  var lb=a.closest&&a.closest('dialog');var li=lb&&lb.querySelector('img');
  return li&&/^(ap|chairs|img|cut|photo)\//.test(rel(li.src))?li:null;
}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');
  if(!a||a.id==='wlSend'||a.hasAttribute('data-handoff'))return;
  var im=findImg(a);if(!im)return;
  var r=rel(im.currentSrc||im.src),url;
  try{url=new URL(a.href)}catch(x){return}
  var t=url.searchParams.get('text')||'';
  if(t.indexOf('קוד:')>-1)return;
  var it=(window.CATALOG||[]).filter(function(x){return x.img===r})[0];
  var add='';
  if(it&&t.indexOf(it.n)<0)add+='\nמוצר: '+it.n+(it.m?' (דגם '+it.m+')':'');
  add+='\nקוד: '+code(r)+'\nתמונה: '+new URL(r,im.src).href;
  url.searchParams.set('text',t+add);
  a.href=url.toString();
},true);
})();
