/* Logo intro: draws in the centre, then shrinks into its place above the hero text */
(function(){
  var root=document.documentElement, intro=document.getElementById('intro');
  if(!intro) return;
  if(!root.classList.contains('intro-on')){ intro.remove(); return; }
  var mark=document.getElementById('introMark'), target=document.getElementById('heroMark');
  var done=false, flying=false;
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  window.scrollTo(0,0);

  function finish(){
    if(done) return; done=true;
    root.classList.remove('intro-on');
    intro.remove();
  }
  function fly(){
    if(flying||done) return; flying=true;
    var from=mark.getBoundingClientRect(), to=target.getBoundingClientRect();
    if(!mark.animate||!to.width){ finish(); return; }
    var dx=(to.left+to.width/2)-(from.left+from.width/2);
    var dy=(to.top+to.height/2)-(from.top+from.height/2);
    intro.classList.add('intro--leaving');
    var a=mark.animate(
      [{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale('+(to.width/from.width)+')'}],
      {duration:950, easing:'cubic-bezier(.7,0,.2,1)', fill:'forwards'});
    a.onfinish=finish;
    setTimeout(finish,1300);
  }
  setTimeout(fly,2100);
  intro.addEventListener('click',fly);
})();
