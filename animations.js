gsap.registerPlugin(ScrollTrigger);

if (window.matchMedia("(pointer:fine)").matches) {
  let mx = 0, my = 0;
  window.addEventListener("mousemove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 10;
    my = (e.clientY / window.innerHeight - 0.5) * 10;
    document.body.style.setProperty("--bgx", `${mx}px`);
    document.body.style.setProperty("--bgy", `${my}px`);
  }, { passive: true });
}

document.querySelectorAll(".glass-hover").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty("--gx", `${x}%`);
    card.style.setProperty("--gy", `${y}%`);
  });
});

const bar = document.querySelector(".scroll-progress");
const onScroll = () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
  if (bar) bar.style.width = `${p}%`;
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.querySelectorAll(".btn-anim").forEach(btn => {
  btn.addEventListener("mousemove", (ev) => {
    const r = btn.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * 100;
    const y = ((ev.clientY - r.top) / r.height) * 100;
    btn.style.setProperty("--mx", `${x}%`);
    btn.style.setProperty("--my", `${y}%`);
  });
});

const revealOne = (selector, fromVars) => {
  gsap.utils.toArray(selector).forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      duration: 0.85,
      ease: "power2.out",
      ...fromVars,
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none",
        once: true,
      },
    });
  });
};

revealOne(".reveal-up", { y: 18 });
revealOne(".reveal-left", { x: -18, y: 0 });
revealOne(".reveal-right", { x: 18, y: 0 });

gsap.utils.toArray(".stagger").forEach((wrap) => {
  const kids = Array.from(wrap.children);
  if (!kids.length) return;

  gsap.from(kids, {
    opacity: 0,
    y: 14,
    duration: 0.75,
    ease: "power2.out",
    stagger: 0.10,
    scrollTrigger: {
      trigger: wrap,
      start: "top 88%",
      toggleActions: "play none none none",
      once: true,
    },
  });
});

window.addEventListener("load", () => {
  gsap.from(".hero-left", { opacity: 0, y: 10, duration: 0.65, ease: "power2.out" });
  gsap.from(".hero-card", { opacity: 0, x: 12, duration: 0.75, ease: "power2.out", delay: 0.05 });

  const card = document.querySelector(".hero-card");
  if (card) {
    gsap.to(card, {
      y: -10,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.6
      }
    });
  }
});

const navLinks = document.querySelectorAll(".nav-links a");
const sections = Array.from(document.querySelectorAll("section[id]"));

const setActive = (id) => {
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
};

sections.forEach(sec => {
  ScrollTrigger.create({
    trigger: sec,
    start: "top 35%",
    end: "bottom 35%",
    onEnter: () => setActive(sec.id),
    onEnterBack: () => setActive(sec.id),
  });
});