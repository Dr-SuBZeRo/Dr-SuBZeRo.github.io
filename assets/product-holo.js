(function(){
  "use strict";
  if(!document.body.classList.contains("catalogue-page"))return;
  var cards=document.querySelectorAll(".catalogue-page .holo-card");
  if(!cards.length||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;

  cards.forEach(function(card){
    var frame=0;
    card.addEventListener("pointermove",function(event){
      if(event.pointerType==="touch")return;
      var rect=card.getBoundingClientRect();
      var x=(event.clientX-rect.left)/rect.width;
      var y=(event.clientY-rect.top)/rect.height;
      var rotateY=(x-.5)*10;
      var rotateX=(.5-y)*8;
      if(frame)cancelAnimationFrame(frame);
      frame=requestAnimationFrame(function(){
        card.style.setProperty("--holo-x",(x*100).toFixed(1)+"%");
        card.style.setProperty("--holo-y",(y*100).toFixed(1)+"%");
        card.style.setProperty("--holo-rx",rotateX.toFixed(2)+"deg");
        card.style.setProperty("--holo-ry",rotateY.toFixed(2)+"deg");
      });
    });
    card.addEventListener("pointerleave",function(){
      if(frame)cancelAnimationFrame(frame);
      card.style.setProperty("--holo-x","50%");
      card.style.setProperty("--holo-y","50%");
      card.style.setProperty("--holo-rx","0deg");
      card.style.setProperty("--holo-ry","0deg");
    });
  });
})();
