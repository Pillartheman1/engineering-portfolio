(function(){
  var bench=document.getElementById('bench'); if(!bench) return;
  var objs=[].slice.call(bench.querySelectorAll('.obj'));
  [].slice.call(bench.querySelectorAll('[data-depth]')).forEach(function(el){el.style.setProperty('--d',el.getAttribute('data-depth'));});
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  // Parallax on mouse move (desktop only)
  var raf=0,tx=0,ty=0;
  bench.addEventListener('mousemove',function(e){
    if(reduce||!fine.matches) return;
    var r=bench.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-.5)*2; ty=((e.clientY-r.top)/r.height-.5)*2;
    if(!raf) raf=requestAnimationFrame(function(){raf=0;bench.style.setProperty('--mx',tx.toFixed(3));bench.style.setProperty('--my',ty.toFixed(3));});
  });
  bench.addEventListener('mouseleave',function(){bench.style.setProperty('--mx',0);bench.style.setProperty('--my',0);});
  // Touch: first tap reveals the card, second tap (or a tap on the card) opens the project
  function closeAll(except){objs.forEach(function(o){if(o!==except)o.classList.remove('open');});}
  var lastPointer='mouse';
  document.addEventListener('pointerdown',function(e){lastPointer=e.pointerType||'mouse';},true);
  objs.forEach(function(o){
    o.addEventListener('click',function(e){
      var touchy=lastPointer==='touch'||lastPointer==='pen'||!fine.matches;
      if(!touchy) return; // mouse: click opens immediately
      if(o.classList.contains('open')) return; // second tap: follow the link
      e.preventDefault(); closeAll(o); o.classList.add('open');
    });
  });
  document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('.obj'))closeAll(null);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll(null);if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();}});
})();
