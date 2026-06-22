import {gsap} from 'gsap'
import './style.css'

//marqueue animation

// gsap.set('.box',{
//   x: -300,
// })

// gsap.to('.box', {
//   x: 1600,
//   delay: 0.6, 
//   duration: 1,
//   ease: "power2.inOut",
//   repeat: -1,
  

// })

// repeat , yoyo, ease

// gsap.to(".box", {
//   x: 800,
//   duration: 2,
//   delay: 0.6,
//   ease: "power2.inOut",
//   // ease: "back.inOut(1.7)",
//   // ease: "bounce.inOut",
//   // ease: "elastic.inOut(1,0.3)",

//   // repeat: -1,
//   // yoyo: true,

//   repeat: 3,
//   yoyo: true,
  

// })

// callback functions:
gsap.to(".box", {
  x:500,
  duration: 1.5,
  delay: 0.6,
  ease: "power2.inOut",

  onStart: ()=>{
    console.log("animation is started with delay of 0.6")
  },

  onComplete: ()=>{
    console.log("animation is completed")
    gsap.from(".box",{
      y: 300,
      duration: 1,
      ease: "power2.inOut",

    })

  },

  onUpdate: ()=>{
    console.log("FRAMES")
  }
})

