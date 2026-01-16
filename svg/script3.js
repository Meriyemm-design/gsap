var path = "M 20 100 Q 700 100 1250 100";
var finalPath = "M 20 100 Q 700 100 1250 100";

var string = document.querySelector("#string");

// string.addEventListener("click", function () {
//   console.log("Clicked");
// });

//   dets will tell what events did take place and where did they happened....
//   dets.x tells us the values the points to where  our mouse  moved in x-axis
// string.addEventListener("mousemove", function(dets){
//   console.log(dets.x);
// });

//   dets.x tells us the values the points to where  our mouse  moved in x-axis
string.addEventListener("mousemove", function (dets) {
  path = `M 20 100 Q ${dets.x} ${dets.y} 1250 100`;

  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.5,
    ease: "power3.out",
  });
});

//   dets.y tells us the values the points to where  our mouse  moved in y-axis
// string.addEventListener("mousemove", function (dets) {
//   console.log(dets.y);
// });

string.addEventListener("mouseleave", function () {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1,
    ease: "elastic.out(1,0.2)",
  });
});
