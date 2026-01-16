function marqueeAnimation () {
    window.addEventListener("wheel", function (dets) {
  if (dets.deltaY > 0) {
    gsap.to("#page2 #main #marquee", {
      transform: "translateX(-200%",
      duration: 3,
      repeat: -1,
      ease: "none",
    });

    gsap.to("#page2 #main #marquee img", {
      rotate: 180,
    });
  } else {
    gsap.to("#page2 #main #marquee", {
      transform: "translateX(0%",
      duration: 3,
      repeat: -1,
      ease: "none",
    });

    gsap.to("#page2 #main #marquee img", {
      rotate: 0,
    });
  }
  //   console.log(dets.deltaY);
});
}

marqueeAnimation ()