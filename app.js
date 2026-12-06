(function(){
  var html=document.documentElement,btn=document.getElementById('lang');
  function set(l){
    html.lang=l;html.dir=l==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-'+l+']').forEach(function(e){
      var t=e.getAttribute('data-'+l);
      e.textContent=t;
      if(t.indexOf('El-Deeb')>-1){e.innerHTML=t.split('El-Deeb').join('<span style="white-space:nowrap">El-Deeb</span>');}
    });
    btn.textContent=l==='ar'?'EN':'AR';
    document.title=l==='ar'?'إنعام سمير الديب | محامية':'Inaam Samir El-Deeb | Lawyer';
  }
  btn.addEventListener('click',function(){set(html.lang==='ar'?'en':'ar');});
  document.getElementById('send').addEventListener('click',function(){
    var f=document.querySelectorAll('#form input,#form textarea');
    var body='Name: '+f[0].value+'\nPhone: '+f[1].value+'\n\n'+f[2].value;
    location.href='mailto:inaamsamirmuhammed@gmail.com?subject='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(body);
  });
  var q=location.search+location.hash;
  set(/en/.test(location.hash)?'en':'ar');
  var els=document.querySelectorAll('.rv');
  if(/static/.test(q)||!('IntersectionObserver' in window)){return;}
  document.body.classList.add('anim');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  els.forEach(function(e,i){e.style.transitionDelay=(i%4)*80+'ms';io.observe(e);});
})();
