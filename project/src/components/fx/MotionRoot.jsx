import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, reducedMotion, startSmoothScroll } from '../../lib/motion'

// Smooth scroll, magnetic buttons and trigger refreshes for the whole app.
export default function MotionRoot() {
  const { pathname } = useLocation()

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const SEL = '.cinema-btn, .cinema-btn-solid, [data-magnetic]'
    let active = null
    const release = () => {
      if (!active) return
      gsap.to(active, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
      active = null
    }
    const move = (e) => {
      const el = e.target.closest?.(SEL)
      if (el !== active) release()
      if (!el) return
      active = el
      const r = el.getBoundingClientRect()
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  // Images, fonts and lazy routes change page height — keep triggers honest.
  useEffect(() => {
    let t
    const refresh = () => { clearTimeout(t); t = setTimeout(() => { ScrollTrigger.sort(); ScrollTrigger.refresh() }, 200) }
    const ro = new ResizeObserver(refresh)
    ro.observe(document.getElementById('page'))
    document.fonts?.ready.then(refresh)
    return () => { clearTimeout(t); ro.disconnect() }
  }, [pathname])

  return null
}
