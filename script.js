Shery.mouseFollower();
Shery.makeMagnet(".magnet", {
    ease: "linear",
    duration: 0.5
});
Shery.hoverWithMediaCircle(".hvr", {
    videos: [
        "./0.mp4",
        "./2.mp4",
        "./3.mp4"
    ]
});
gsap.registerPlugin(ScrollTrigger);

gsap.to(".fleftelm",{
    scrollTrigger:{
    trigger:".fimages",
    pin :true,
    start:"top top",
    end:"bottom bottom",
    endTrigger:".last",
    scrub:1
    },
    y:"-300%",
    ease: "power1.inOut"

})

let sections = document.querySelectorAll(".fleftelm");
Shery.imageEffect(".images", {
  style: 1,
  config: { onMouse: { value: 1 } },
  slideStyle: (setScroll) => {
    sections.forEach(function (section, index) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        scrub: 1,
        onUpdate: function (prog) {
          setScroll(prog.progress + index);
        },
      });
    });
  },
});