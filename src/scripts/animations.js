import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let activePath = "";
let activeMedia;

function setupAnimations() {
  const main = document.querySelector("#main-content");
  const path = window.location.pathname;

  if (!main || path === activePath) return;

  activeMedia?.revert();
  activePath = path;
  activeMedia = gsap.matchMedia();

  activeMedia.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      desktop: "(min-width: 768px)",
    },
    ({ conditions }) => {
      if (conditions.reduceMotion) return;

      const travel = conditions.desktop ? 26 : 16;
      const hero = main.querySelector(".hero");

      if (hero) {
        const introItems = Array.from(
          hero.querySelectorAll(".hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .hero-intro, .hero-copy > .hero-actions"),
        );
        const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
        const artwork = hero.querySelector(".hero-art");

        if (introItems.length) {
          intro.from(introItems, {
            autoAlpha: 0,
            y: travel,
            duration: 0.65,
            stagger: 0.11,
          });
        }

        if (artwork) {
          intro.from(
            artwork,
            { autoAlpha: 0, x: travel, duration: 0.8 },
            introItems.length ? 0.2 : 0,
          );
        }
      } else {
        const header = main.querySelector(".page-header");
        const headerItems = header
          ? Array.from(header.querySelectorAll(".page-header-copy > *, .page-header-figure"))
          : [];

        if (headerItems.length) {
          gsap.from(headerItems, {
            autoAlpha: 0,
            y: travel,
            duration: 0.65,
            ease: "power2.out",
            stagger: 0.1,
          });
        }
      }

      gsap.utils.toArray(".reveal", main).forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: travel },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      const progress = document.querySelector("[data-scroll-progress]");
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "max",
              scrub: 0.3,
            },
          },
        );
      }

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
  );
}

document.addEventListener("astro:page-load", setupAnimations);
setupAnimations();
