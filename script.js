gsap.registerPlugin(ScrollTrigger);

//LOADER
const tl = gsap.timeline();

tl.to(".logo", {
  backgroundPosition: "0% 100%",
  duration: 2,
  ease: "power2.out"
})
.to({}, { duration: 0.5 })
.to(".loader", {
  opacity: 0,
  duration: 1,
  onComplete: () => {
    document.querySelector(".loader").style.display = "none";
  }
});

//INITIAL POSITION
gsap.set(".bottle", {
  x: "60vw"
});

//SCROLL ANIMATION (BOTTLE)
let tlScroll = gsap.timeline({
  scrollTrigger: {
    trigger: ".scroll-area",
    start: "top top",
    end: "bottom bottom",
    scrub: 1.2
  }
});

tlScroll
.to(".bottle", {
  x: "40vw",
  scale: 0.9,
  rotate: -5
})
.to(".bottle", {
  x: "20vw",
  scale: 1.1,
  rotate: 0
})
.to(".bottle", {
  x: "10vw",
  scale: 1,
  rotate: -15
});

//HERO TEXT PARALLAX
gsap.to(".hero-text", {
  y: 50,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1
  }
});

//SECTIONS FADE + MOVE
gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    opacity: 0.6,
    y: 50,
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      end: "top 40%",
      scrub: 1
    }
  });
});