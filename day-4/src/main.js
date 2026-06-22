import './style.css'
// import {gsap} from "gsap"


// const play = document.querySelector(".play")
// const pause = document.querySelector(".pause")
// const reverse = document.querySelector(".reverse")
// const restart = document.querySelector(".restart")
// const seek = document.querySelector(".seek")

// const tl = gsap.timeline({paused:true});

// tl.to(".box", {
//   x: 500,
//   duration: 1.3,
//   delay: 0.6,
//   ease: "power3.out",
  
// }).to(".box1", {
//   x:500,
//   duration: 1.3,
//   ease:"bounce.out",

// }).to(".box2", {
//   x:500,
//   duration: 1.3,
//   ease:"back.out",

// },
// "<"
// )
// .addLabel("anything")
// .to(".box3", {
//   x:500,
//   duration: 1.3,
//   ease:"elastic.out",

// })


// play.addEventListener('click', ()=>{
//   tl.play()
// })


// pause.addEventListener('click', ()=>{
//   tl.pause()
// })

// reverse.addEventListener('click', ()=>{
//   tl.reverse()
// })

// restart.addEventListener('click', ()=>{
//   tl.restart()
// })

// seek.addEventListener('click', ()=>{
//   tl.seek("anything")
// })


import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.set(".image-container", {
  scale: 0.3,
})

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".page2",
    start: "top top",
    end: "top -50%",
    scrub: 2,
    pin: true,

  }
})

//children
tl.to(".image-container", {
  scale:1,
}).to(".text", {
  gap: 0
}, "<")

