import {gsap} from 'gsap'
import './style.css'

gsap.set(".box", {
    x: -900,
    opacity: 0
})

gsap.to(".box", {
    x: 0,
    opacity: 1,
    duration: 1
})