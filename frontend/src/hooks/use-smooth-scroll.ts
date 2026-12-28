import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function useSmoothScroll(progress: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const lenis = new Lenis({ autoRaf: false, anchors: true })
    const tick = (seconds: number) => lenis.raf(seconds * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.to(progress.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: true },
    })
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  })
}
