(function(){
  var book=document.getElementById('book'),leaves=[].slice.call(book.querySelectorAll('.leaf')),n=leaves.length,s=0;
  var prev=document.getElementById('prev'),next=document.getElementById('next'),count=document.getElementById('count');
  var sl=document.getElementById('sl'),sr=document.getElementById('sr');
  function go(t){
    s=Math.max(0,Math.min(n,t));
    leaves.forEach(function(l,k){l.classList.toggle('flipped',k<s);});
    sl.style.width=Math.min(s,6)*2.5+'px';
    sr.style.width=Math.min(n-s,6)*2.5+'px';
    prev.disabled=s===0;next.disabled=s===n;
    count.textContent=s===0?'COVER':(s===n?'THE END':s+' / '+(n-1));
  }
  prev.onclick=function(){go(s-1)};
  next.onclick=function(){go(s+1)};
  book.addEventListener('click',function(e){
    if(e.target.closest('button'))return;
    var r=book.getBoundingClientRect();
    if(e.clientX>r.left+r.width*0.3)go(s+1);else go(s-1);
  });
  document.getElementById('again').onclick=function(){go(0)};
  document.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight')go(s+1);
    if(e.key==='ArrowLeft')go(s-1);
  });
  var sx=null;
  book.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  book.addEventListener('touchend',function(e){
    if(sx===null)return;
    var d=e.changedTouches[0].clientX-sx;sx=null;
    if(d<-50)go(s+1);else if(d>50)go(s-1);
  });
  go(0);
})();
