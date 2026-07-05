import './style.css'
import { gsap } from "gsap";
    
import { Draggable } from "gsap/Draggable";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Draggable,Flip,ScrollTrigger,SplitText);

//split text
// let split = new SplitText(".title h1", {
//   type: "chars",
//   mask: "chars",

// })

// gsap.from(split.chars, {
//   yPercent: 100,
//   opacity:0,
//   duration: 1,
//   ease : "power2.out",
//   stagger: {
//     each: 0.2 ,
//     from: "start",
//   }

// })

//draggable

// 1. drag pe scale
// Draggable.create(".box", {
//   onDragStart() {
//     gsap.to(this.target, {
//       scale: 1.2,
//       duration: 0.2
//     })
//   },

//   onDragEnd() {
//     gsap.to(this.target, {
//       scale: 1,
//       duration: 0.2
//     })
//   }
// })

// 2. drag pe rotate
// Draggable.create(".box", {
//   onDrag() {
//     gsap.to(this.target, {
//       rotation: this.x,
//       duration: 0.1
//     })
//   }
// })


// 3. drag start pr glow effect
// Draggable.create(".box", {
//   onDragStart() {
//     gsap.to(this.target, {
//       scale: 1.1,
//       boxShadow: "0 0 50px red"
//     })
//   },

//   onDragEnd() {
//     gsap.to(this.target, {
//       scale: 1,
//       boxShadow: "0 0 0px red"
//     })
//   }
// })


// 4. inertia effect
// Draggable.create(".box", {
//   inertia: true
// })

// 5. real world card interaction
// Draggable.create(".box", {
//   onDragStart() {
//     gsap.to(this.target, {
//       scale: 1.1,
//       rotation: 5,
//       duration: 0.2
//     })
//   },

//   onDrag() {
//     gsap.to(this.target, {
//       rotation: this.x / 10,
//       duration: 0.1
//     })
//   },

//   onDragEnd() {
//     gsap.to(this.target, {
//       scale: 1,
//       rotation: 0,
//       duration: 0.4,
//       ease: "power3.out"
//     })
//   }
// })


// 6. bounds 
// Draggable.create(".box",{
//   bounds: "#app",

// })

// 7. 
// Draggable.create(".box", {
//   bounds: "#app",
//   edgeResistance: 0.85,
//   inertia: true,
//   cursor: "grab",
//   activeCursor: "grabbing"
// })




// FLIP

//1. copy every property of state
// 2. dom change
// 3. transition by flip.from

const img = document.querySelectorAll("img")
const imageGallery = document.querySelector(".imageGallery");
const imageShow = document.querySelector(".imageShow");
const currentImg = imageShow.querySelector("img");

img.forEach((img)=>{

  img.addEventListener("click", ()=>{
  const state = Flip.getState("img")
  const currentImg = imageShow.querySelector("img");

  if(currentImg){
    imageGallery.appendChild(currentImg);
}

  imageShow.appendChild(img)

  Flip.from(state, {
  duration: 1,
  ease: "expo.inOut",
  absolute: true,
  scale: true,
  nested: true,
  fade: true
})

})
})