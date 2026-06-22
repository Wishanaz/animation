import "./style.css";
import { gsap } from "gsap";

let count = 0;

const loaderCounter = document.querySelector(".loaderCounter h1");

const interval = setInterval(() => {
  count++;
  loaderCounter.innerHTML = `${count}%`;

  if (count === 100) {
    clearInterval(interval);
    landingAnimation();
  }
}, 20);

function landingAnimation() {
  const tl = gsap.timeline();

  tl.to(".loaderCounter", {
    opacity: 0,
    duration: 0.4
  })

  .to(".loader", {
    yPercent: -100,
    duration: 1.2,
    ease: "power3.inOut"
  }, "-=0.5")

  .from(".background img", {
    scale: 1.2,
    duration: 1.5,
    ease: "expo.out"
  }, "<")

  .from(".tagline", {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: "power2.out"
  }, "-=0.6")

  .from(".title h1", {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out"
  }, "-=0.3")

  .from(".subtitle p", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.7")

  .from(".exploreBtn", {
    opacity: 0,
    y: 20,
    scale: 0.9,
    duration: 0.6,
    ease: "back.out(1.7)"
  }, "-=0.5");
}