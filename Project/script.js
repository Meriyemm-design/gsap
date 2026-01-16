// gsap.from(".nav-section #nav-bar h1", {
//   y: -10,
//   delay: 0.05,
//   opacity: 0,
//   duration: 1.2,
//   //   ease: "bounce",
// });

// gsap.from(".nav-section #nav-items li", {
//   y: -10,
//   delay: 0.2,
//   opacity: 0,
//   duration: 0.6,
//   stagger: 0.5,
//   //   ease: "bounce",
// });

function Page1Animation() {
  var gt = gsap.timeline();

  gt.from(".nav-section #nav-bar h1", {
    y: -10,
    opacity: 0,
    duration: 1,
    //   ease: "bounce",
  });

  gt.from(".nav-section #nav-items li", {
    y: -10,
    delay: 0.1,
    opacity: 0,
    duration: 0.5,
    stagger: 0.2,
  });

  gt.from(".nav-section .hero-panel .hero-left h1", {
    x: -300,
    opacity: 0,
    duration: 1,
  });

  // gt.from (".nav-section .hero-panel .hero-left h1", {
  //     y: -20,
  //     opacity: 0,
  //     duration: 0.5,
  // })

  gt.from(".nav-section .hero-panel .hero-left p", {
    // y: -20,
    opacity: 0,
    duration: 1,
  });

  gt.from(".nav-section .hero-panel .hero-left button", {
    x: -15,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out",
  });

  gt.from(
    ".nav-section .hero-panel .hero-right",
    {
      x: 300,
      opacity: 0,
      duration: 1,
    },
    "-=0.9"
  );

  gt.from(".logos img", {
    y: 20,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
  });
}

Page1Animation();

// gsap.from(".services-sect h2", {
//   x: -100,
//   opacity: 0,
//   duration: 0.8,
//   scrollTrigger: {
//     trigger: ".services-sect h2",
//     start: "top 60%",
//     end: "bottom 60%",
//     toggleActions: "play none none none",
//     marker: true,
//   },
// });

var gt2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".services-sect h2",
    marker: true,
    start: "top 60%",
    end: "top 0%",
    scrub: 2,
  },
});

gt2.from(".services-sect", {
  y: 30,
  opacity: 0,
  duration: 0.8,
});

gt2.from(".element.elem-white.left", {
  x: -30,
  opacity: 0,
  duration: 0.8,
});

gt2.from(".element.elem-black.right", {
  x: 30,
  opacity: 0,
  duration: 0.8,
});

gt2.from(".element.elem-black.left", {
  x: -30,
  opacity: 0,
  duration: 0.8,
});

gt2.from(".element.elem-white.right", {
  x: 30,
  opacity: 0,
  duration: 0.8,
});