var menu = document.querySelector("#nav-bar i");
var close = document.querySelector("#nav-links i");

var gt = gsap
  .timeline
  // pause - true
  ();

gt.to("#nav-links", {
  right: 0,
  duration: 0.5,
  // delay: 2,
});

gt.from("#nav-links li", {
  x: 100,
  duration: 1,
  stagger: 0.35,
  opacity: 0,
});

gt.from("#nav-links i", {
  opacity: 0,
  duration: 0.4,
});

gt.pause(); 

menu.addEventListener("click", function () {
  gt.play()
})

close.addEventListener("click", function () {
  gt.reverse() 
})
