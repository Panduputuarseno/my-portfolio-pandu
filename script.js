gsap.registerPlugin(ScrollTrigger);

const isMobile = window.innerWidth <= 768;

// ==========================================
// 1. ANIMASI FOTO GESER KE KIRI SAAT SCROLL KE ABOUT
//    Hanya aktif di desktop — di mobile foto sudah
//    position: absolute dan tidak perlu digeser
// ==========================================
if (!isMobile) {
  gsap.timeline({
    scrollTrigger: {
      trigger: ".about",
      start: "top bottom",
      end: "top center",
      scrub: 1,
    }
  })
  .to(".hero__photo", {
    left: "25%",
    transformOrigin: "bottom center"
  });
}

// ==========================================
// 2. ENTRANCE ANIMATION SAAT PERTAMA LOAD
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
  const tl = gsap.timeline();

  tl.from(".hero__line", {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power4.out"
  });

  tl.from(".hero__photo", {
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  }, "-=0.6");
});

// ==========================================
// 3. SCROLL REVEAL — elemen muncul halus
// ==========================================
const revealElements = document.querySelectorAll(
  ".project-item, .freelance-item, .about__section-wrapper, .contact__container"
);

revealElements.forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none none"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
  });
});
