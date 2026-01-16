function BreakedText() {
  var h1 = document.querySelector("#main h1");

  var h1Text = h1.textContent;

  var splittedText = h1Text.split(""); // split into characters
  var halfValue = splittedText.length / 2;

  var clutter = "";

  splittedText.forEach(function (elem, ind) {
    // clutter += `<span>${elem}</span>`;

    if (ind < halfValue) {
      clutter += `<span class="first">${elem}</span>`;
    } else {
      clutter += `<span class="second">${elem}</span>`;
    }

    // console.log(elem, ind);
  });

  //   console.log(clutter)
  h1.innerHTML = clutter;
}

BreakedText();

gsap.from("h1 .first", {
  y: -180,
  duration: 0.6,
  delay: 0.5,
  opacity: 0,
  stagger: 0.25,
});

gsap.from("h1 .second", {
  y: 180,
  duration: 0.6,
  delay: 0.3,
  opacity: 0,
  stagger: -0.25,
});
