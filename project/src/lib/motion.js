import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ── Smooth scroll (one instance, driven by GSAP's ticker) ───────
let lenis = null
export function startSmoothScroll() {
  if (reducedMotion()) return () => {}
  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(200, 33) // a stall must not skip the intro zoom
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
}

export function scrollToTarget(target, immediate = false) {
  if (lenis) lenis.scrollTo(target, { immediate, force: true, duration: 1.4 })
  else if (typeof target === 'number') window.scrollTo(0, target)
  else target.scrollIntoView({ behavior: immediate || reducedMotion() ? 'auto' : 'smooth' })
}

// Nested-safe scroll lock (menu, video modal, intro)
let locks = 0
export function lockScroll() {
  if (++locks === 1) { lenis?.stop(); document.documentElement.style.overflow = 'hidden' }
  return () => {
    if (--locks === 0) { lenis?.start(); document.documentElement.style.overflow = '' }
  }
}

// ── Intro handshake: hero/nav animate in as the logo flies past ─
let entered = false
export const hasEntered = () => entered
export function announceEnter() {
  entered = true
  window.dispatchEvent(new Event('site:enter'))
}
export function onEnter(cb) {
  if (entered) { cb(); return () => {} }
  window.addEventListener('site:enter', cb, { once: true })
  return () => window.removeEventListener('site:enter', cb)
}

/**
 * Declarative scroll effects inside a section:
 *   data-reveal            fade + rise
 *   data-stagger           children rise one after another
 *   data-lines             heading lines rise out of a mask (wrap with <Line>)
 *   data-mask              image wipes open
 *   data-parallax="12"     drifts by ±n% while scrolling
 *   data-count             number counts up ("50+")
 * Elements are visible by default, so content never depends on JS.
 */
export function useScrollFx(deps = []) {
  const ref = useRef(null)
  useEffect(() => {
    if (reducedMotion() || !ref.current) return
    const ctx = gsap.context((self) => {
      const q = self.selector
      const once = (el, start = 'top 86%') => ({ trigger: el, start, once: true })
      q('[data-reveal]').forEach((el) =>
        gsap.from(el, { y: 48, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: once(el) }))
      q('[data-stagger]').forEach((el) =>
        gsap.from(el.children, { y: 70, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'power3.out', clearProps: 'transform', scrollTrigger: once(el) }))
      q('[data-lines]').forEach((el) =>
        gsap.from(el.querySelectorAll('[data-line]'), { yPercent: 115, rotate: 3, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: once(el) }))
      q('[data-mask]').forEach((el) => {
        const img = el.querySelector('img')
        const tl = gsap.timeline({ scrollTrigger: once(el) })
        tl.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'expo.inOut', clearProps: 'clipPath' })
        if (img) tl.from(img, { scale: 1.35, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, 0.2)
      })
      q('[data-parallax]').forEach((el) => {
        const n = Number(el.dataset.parallax)
        gsap.fromTo(el, { yPercent: n }, { yPercent: -n, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } })
      })
      // Phones and tablets have no hover, so scrolling does the animating
      if (window.matchMedia('(max-width: 1023px)').matches) {
        q('[data-slide] > *').forEach((el, i) =>
          gsap.fromTo(el, { xPercent: i % 2 ? 18 : -18, rotate: i % 2 ? 3 : -3, scale: 0.9 },
            { xPercent: 0, rotate: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 55%', scrub: 0.4 } }))
        q('[data-zoom] img').forEach((img) =>
          gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
      }
    }, ref)
    return () => ctx.revert()
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  return ref
}
