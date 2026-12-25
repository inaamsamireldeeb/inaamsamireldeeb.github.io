(function(){
 var mb=document.getElementById('menubtn'),mn=document.getElementById('mainnav');
 if(mb&&mn){mb.addEventListener('click',function(){var o=document.body.classList.toggle('navopen');mb.setAttribute('aria-expanded',o?'true':'false');});}
 document.querySelectorAll('.hasmenu > .navlink').forEach(function(b){
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
   var p=b.parentNode,on=p.classList.toggle('on');b.setAttribute('aria-expanded',on?'true':'false');});
 });
 document.addEventListener('click',function(e){
  document.querySelectorAll('.hasmenu.on').forEach(function(p){
   if(!p.contains(e.target)){p.classList.remove('on');var b=p.querySelector('.navlink');if(b)b.setAttribute('aria-expanded','false');}});
 });
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.hasmenu.on').forEach(function(p){p.classList.remove('on');});document.body.classList.remove('navopen');}});
 var g=new URLSearchParams(location.search).get('g');
 if(g){var el=document.getElementById(g);if(el){setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'});},90);}}
})();
