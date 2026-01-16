const main = document.querySelector("#main");
const imageDiv = document.querySelector("#image");
const cursor = document.querySelector("#cursor");

// document.addEventListener("mousemove", function (dets) {
//   gsap.to(cursor, {
//     x: dets.x,
//     y: dets.y,
//     duration: 0.2,
//   });
// });

document.addEventListener("mousemove", function (e) {
  gsap.to("#cursor", {
    top: e.clientY - 10, // -10 = half of height
    left: e.clientX - 10, // -10 = half of width
    duration: 0.9,
    // ease: "power2.out",
  });
});

imageDiv.addEventListener("mouseenter", function () {
  cursor.innerHTML = "View More";
  gsap.to(cursor, {
    scale: 5,
    fontSize: "3px",
    duration: 0.3,
    color: "#fff",
    backgroundColor: "#ffffff8a",
  });
});

imageDiv.addEventListener("mouseleave", function () {
  cursor.innerHTML = "";
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    backgroundColor: "",
  });
});
