(function(){
 var mb=document.getElementById('menubtn'),mn=document.getElementById('mainnav');
 var sw=document.getElementById('sidewrap'),sc=document.getElementById('sideclose'),smenu=document.getElementById('sidemenu');
 function openSide(){
  if(!sw)return;
  sw.hidden=false;
  requestAnimationFrame(function(){sw.classList.add('open');});
  document.body.classList.add('sideopen');
  if(mb)mb.setAttribute('aria-expanded','true');
  if(sc)sc.focus();
 }
 function closeSide(){
  if(!sw||sw.hidden)return;
  sw.classList.remove('open');
  document.body.classList.remove('sideopen');
  if(mb){mb.setAttribute('aria-expanded','false');mb.focus();}
  setTimeout(function(){if(!sw.classList.contains('open'))sw.hidden=true;},360);
 }
 if(mb)mb.addEventListener('click',function(e){e.preventDefault();openSide();});
 if(sc)sc.addEventListener('click',function(e){e.preventDefault();closeSide();});
 if(sw)sw.addEventListener('click',function(e){
  if(smenu&&smenu.contains(e.target))return;
  closeSide();
 });
 document.querySelectorAll('.hasmenu > .navlink').forEach(function(b){
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
   var p=b.parentNode,on=p.classList.toggle('on');b.setAttribute('aria-expanded',on?'true':'false');});
 });
 document.addEventListener('click',function(e){
  document.querySelectorAll('.hasmenu.on').forEach(function(p){
   if(!p.contains(e.target)){p.classList.remove('on');var b=p.querySelector('.navlink');if(b)b.setAttribute('aria-expanded','false');}});
 });
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
   document.querySelectorAll('.hasmenu.on').forEach(function(p){p.classList.remove('on');});
   document.body.classList.remove('navopen');
   closeSide();
  }
 });
 var g=new URLSearchParams(location.search).get('g');
 if(g){var el=document.getElementById(g);if(el){setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'});},90);}}
})();
