// gsap.to("#p_box #box", {
//   x: 1250,
//   duration: 2,
//   delay: 1,
//   backgroundColor: "yellow",
// });

// gsap.from("#box2", {
//   x: 300,
//   y: 200,
//   duration: 2,
//   delay: 1,
// });

// gsap.to("#box1", {
//   x: 800,
//   duration: 1.5,
//   delay: 1,
//   rotate: 360,
//   backgroundColor: "green",
//   borderRadius: "25%",
//   scale: 1,
//   repeat: -1,
//   yoyo: true,

//      ****************when true causes the element to go back and forth, alternating backward and forward on each repeat.****************
// });

// gsap.to("#box3", {
//   x: 1230,
//   y: 100,
//   duration: 2,
//   delay: 0.5,
//   rotate: 270,
//   // repeat: 1,

//    ****************it will repeat the animation one more extra time or it gets or sets the number of times the elemeent should repeat after****************
//   **************** its first iteration. For example, if it's 1, animation will play a total of twice.****************

//      ****************if we want the element to repeat ifnite times as giving values of 2,3,4 or 5 will just make it repeat one more extra time****************
//      **************** BUT IF WE WANT OUR ELEMENT TO HAVE A REPEAT OF INFINITE TIMES MEANS IT WILL BE JUST REPEATIN ITSELF WITHOUT DISCONTINUIUNG......****************

//   repeat: -1,

//      ****************we will set the value to -1 and by doing this; element will repeat itself infinite times****************
// });

// gsap.from("h1", {
//   x: -100,
//   duration: 2,
//   delay: 1,
//   color: "red",
//   opacity: 0,
//   stagger: 0.8,

//   ****************by using this elements will come one by one or it adds delay to the animations to the ones having same selector****************

// stagger: -0.5,

//        ****************by giving the value in negative elements will come in opposite order****************
// });

// // moxini7473@cnguopin.com

// var gt =  gsap.timeline()

// gt.to ("#box1", {
//   x : 500,
//   duration: 2,
//   delay: 1,
// })

// gt.to ("#box2", {
//   x : 700,
//   rotate: 180,
//   duration: 2,
// })

// gt.to ("#box3", {
//   x : 900,
//   rotate: -270,
//   duration: 2,
// })

// var gt = gsap.timeline();
// gt.from("h1", {
//   y: -30,
//   opacity: 0,
//   duration: 1,
// }),

// gt.from("li", {
//     y: -40,
//     opacity: 0,
//     duration: 1,
//     stagger: 0.3,
// }),

// gt.from("h2", {
//     x: -50,
//     opacity: 0,
//     duration: 2,
//     scale: 0.2
// })

gsap.from("#page1 #box1", {
  scale: 0.99,
  opacity: 0,
  duration: 1.2,
  delay: 0.3,
  rotate: 180,
});

// gsap.from("#page2 #box1", {
//   scale: 0.99,
//   opacity: 0,
//   duration: 1.2,
//   delay: 0.3,
//   rotate: 180,
// scrollTrigger: {
//   trigger: "#page2 #box1",
//   markers: true,

//  **************** make the starting and ending points visible to us****************

// start: "top 40%"
//   },
// });

// gsap.from("#page3 #box1", {
//   scale: 0.99,
//   opacity: 0,
//   duration: 1.2,
//   delay: 0.3,
//   rotate: 180,
// scrollTrigger: {
//   trigger: "#page3 #box1",
//   markers: true,

//    ****************make the starting and ending points visible to us****************

//     start: "top 50%",
//   },
// });

// gsap.from("#page2 h1", {
//   scale: 0.99,
//   opacity: 0,
//   y: -30,
//   duration: 0.6,
// scrollTrigger: {
//   trigger: "#page2 #h1",
//   markers: true,

//   ****************make the starting and ending points visible to us****************

// start: "top 40%"
//   },
// });

// gsap.from("#page2 h2", {
//   scale: 0.99,
//   opacity: 0,
//   x: -30,
//   duration: 0.6,
// scrollTrigger: {
//   trigger: "#page2 #h2",
//   markers: true,

// *************** make the starting and ending points visible to us ****************

// start: "top 40%"
//   },
// });

// gsap.from("#page #box1", {
//   scale: 0.99,
//   opacity: 0,
//   duration: 1.2,
//   delay: 0.3,
//   rotate: 180,
// });

// gsap.from("#page3 #box1", {
//   scale: 0,
//   opacity: 0,
//   rotate: 720,
//   scrollTrigger: {
//     trigger: "#page3 #box1",
//     markers: true,

//  ****************make the starting and ending points visible to us****************

// start: "top 60%",
// scrub: 4,

// ********makes the animation completely dependent on how the way we scroll throught the webpage********

//     end: "end 30%",
//   },
// });

gsap.from("#page1 h1", {
  opacity: 0,
  duration: 2,
  delay: 1,
  transform: "translateY(-150%)",
  scrollTrigger: {
    trigger: "#page1",
    scrub: 1,
    pin: true,
  },
});

gsap.from("#page2 h1", {
  transform: "translateX(-150%)",
  scrollTrigger: {
    trigger: "#page2",
    scrub: 2,
    pin: true,
  },
});

// gsap.from("#page3 h1", {
//   transform: "translateX(150%)",
//   scrollTrigger: {
//     trigger: "#page3",
//     // start: "top 0%",
//     // end: "top -150%",
//     scrub: 1,
//     pin: true,
//     markers: true
//   },
// });

let h1 = document.querySelector("#page3 h1");
let distance = h1.scrollWidth - window.innerWidth; // how much text needs to travel

gsap.fromTo(
  h1,
  { x: window.innerWidth }, // start off-screen right
  {
    x: -distance, // move until the last dots are visible
    scrollTrigger: {
      trigger: "#page3",
      start: "top top",
      end: () => "+=" + distance, // scroll exactly the needed distance
      scrub: 1,
      pin: true,
      markers: true,
    },
  }
);
