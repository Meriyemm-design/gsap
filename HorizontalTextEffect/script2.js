// var gt = gsap.timeline();
// gt.from("img", {
//   x: -30,
//   opacity: 0,
//   duration: 0.8,
// });

// gt.from("li", {
//   y: -30,
//   opacity: 0,
//   duration: 0.7,
//   stagger: 0.4,
// });

// gt.from("h1", {
//   y: 200,
//   scale: 0.8,
//   opacity: 0,
//   duration: 0.5,
//   stagger: 0.1,
// });

gsap.to("#page2", {
  y: "0%",
  opacity: 1,
  duration: 1.8,
  delay: 0.6,
  ease: "power2.out",
  //   onStart: () => {
  //     // the time when our page loads, #page2 will become interactiv and will come as fade-in transition
  //     document.querySelector("#page2").style.pointerEvents = "auto";
  //   },
});

gsap.from("#nav img", {
  x: -30,
  opacity: 0,
  duration: 0.8,
  delay: 2.2,
  markers: true,
  //   delay: 0.2,
});

gsap.from("#nav #nav-links li", {
  y: -30,
  opacity: 0,
  duration: 0.7,
  delay: 2.4,
  stagger: 0.4,
});

gsap.from("h1", {
  y: 200,
  scale: 0.8,
  opacity: 0,
  duration: 0.65,
  delay: 3.8,
  stagger: 0.1,
});

// var gt = gsap.timeline();
// gt.from("#exp_h1", {
//   transform: "translateX(-150%)",
//   scrollTrigger: {
//     trigger: "#exp_h1",
//     scrollar: "body",
//     scrub: 2,
//     pin: true,
//   },
// });


let h1 = document.querySelector("#exp_h1");
let distance = h1.scrollWidth - window.innerWidth; // how much text needs to travel

gsap.fromTo(
  h1,
  { x: window.innerWidth }, // start off-screen right
  {
    x: -distance, // move until the last dots are visible
    scrollTrigger: {
      trigger: "#exp",
      start: "top top",
      end: () => "+=" + distance, // scroll exactly the needed distance
      scrub: 1,
      pin: true,
    },
  }
);
