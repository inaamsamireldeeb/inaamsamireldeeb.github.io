(function(){
  var html=document.documentElement, btn=document.getElementById('lang');
  var AR_TITLE=html.getAttribute('data-title-ar')||'إنعام سمير الديب | محامية شركات وعقود';
  var EN_TITLE=html.getAttribute('data-title-en')||'Inaam Samir El-Deeb | Corporate & Commercial Lawyer';
  var AR_DESC=html.getAttribute('data-desc-ar')||'إنعام سمير الديب، محامية شركات وعقود: تأسيس الشركات وتعديلها وتصفيتها، العقود التجارية بالعربية والإنجليزية، والامتثال القانوني.';
  var EN_DESC=html.getAttribute('data-desc-en')||'Inaam Samir El-Deeb, corporate & commercial lawyer: company formation, amendments, governance and liquidation, commercial contracts in Arabic and English, and legal compliance.';
  function set(l){
    html.lang=l;html.dir=l==='ar'?'rtl':'ltr';
    document.querySelectorAll('a[data-nav]').forEach(function(a){var b=a.getAttribute('data-nav');a.setAttribute('href',l==='en'?b+'#en':b);});
    try{history.replaceState(null,'',location.pathname+location.search+(l==='en'?'#en':''));}catch(e){}
    document.querySelectorAll('[data-'+l+']').forEach(function(e){
      var t=e.getAttribute('data-'+l);
      e.textContent=t;
      if(t.indexOf('El-Deeb')>-1){e.innerHTML=t.split('El-Deeb').join('<span style="white-space:nowrap">El-Deeb</span>');}
    });
    if(btn){btn.textContent=l==='ar'?'EN':'AR';btn.setAttribute('aria-label',l==='ar'?'Switch to English':'التبديل إلى العربية');}
    document.title=l==='ar'?AR_TITLE:EN_TITLE;
    var md=document.querySelector('meta[name="description"]');
    if(md){md.setAttribute('content',l==='ar'?AR_DESC:EN_DESC);}
    var ogt=document.querySelector('meta[property="og:title"]');
    if(ogt){ogt.setAttribute('content',l==='ar'?AR_TITLE:EN_TITLE);}
    var ogd=document.querySelector('meta[property="og:description"]');
    if(ogd){ogd.setAttribute('content',l==='ar'?AR_DESC:EN_DESC);}
    var ogl=document.querySelector('meta[property="og:locale"]');
    if(ogl){ogl.setAttribute('content',l==='ar'?'ar_EG':'en_US');}
    var twt=document.querySelector('meta[name="twitter:title"]');
    if(twt){twt.setAttribute('content',l==='ar'?AR_TITLE:EN_TITLE);}
    var twd=document.querySelector('meta[name="twitter:description"]');
    if(twd){twd.setAttribute('content',l==='ar'?AR_DESC:EN_DESC);}
  }
  set(html.lang==='en'?'en':'ar');

  if(btn){
    btn.addEventListener('click',function(){
      var onEn = location.pathname.indexOf('/en') === 0;
      if(html.lang==='en' && onEn){ location.href='/'; }
      else if(html.lang==='en'){ set('ar'); }
      else { set('en'); }
    });
  }

  var form=document.getElementById('form');
  var err=document.getElementById('formerr');
  function lang(){return html.lang==='en'?'en':'ar';}
  function fields(){
    if(!form) return {name:'',phone:'',subject:''};
    var f=form.querySelectorAll('input,textarea');
    return {name:(f[0].value||'').trim(),phone:(f[1].value||'').trim(),subject:(f[2].value||'').trim()};
  }
  function check(){
    var v=fields();
    var ok=v.name.length>1 && v.phone.replace(/[^0-9]/g,'').length>=7;
    if(err){
      if(ok){err.hidden=true;err.textContent='';}
      else{
        err.textContent = lang()==='en'
          ? 'Please add your name and a phone number so she can reply.'
          : 'من فضلك اكتبي الاسم ورقم الهاتف حتى يمكن الرد عليك.';
        err.hidden=false;
      }
    }
    return ok;
  }
  function message(){
    var v=fields();
    var L=lang();
    var lines = L==='en'
      ? ['Name: '+v.name,'Phone: '+v.phone,'','']
      : ['الاسم: '+v.name,'الهاتف: '+v.phone,'',''];
    return lines.join('\n')+v.subject;
  }
  var wa=document.getElementById('sendwa');
  if(wa){wa.addEventListener('click',function(e){
    e.preventDefault();
    if(!check()) return;
    window.open('https://wa.me/201005813349?text='+encodeURIComponent(message()),'_blank','noopener');
  });}
  var mail=document.getElementById('sendmail');
  if(mail){mail.addEventListener('click',function(e){
    e.preventDefault();
    if(!check()) return;
    var subj = lang()==='en' ? 'Consultation request' : 'طلب استشارة';
    location.href='mailto:inaamsamirmuhammed@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(message());
  });}
  if(form){form.addEventListener('submit',function(e){e.preventDefault();check();});}

  var q=location.search+location.hash;
  if(/static/.test(q)||!('IntersectionObserver' in window)){return;}
  document.body.classList.add('anim');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(e,i){e.style.transitionDelay=(i%4)*80+'ms';io.observe(e);});
})();
