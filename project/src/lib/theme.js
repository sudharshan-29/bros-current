import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { reducedMotion } from './motion'

const root = () => document.documentElement
export const isLight = () => root().classList.contains('theme-light')

const apply = (light) => {
  root().classList.toggle('theme-light', light)
  try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch { /* storage blocked */ }
}

/** Current theme, kept in step with the <html> class. */
export function useLightTheme() {
  const [light, setLight] = useState(isLight)
  useEffect(() => {
    const mo = new MutationObserver(() => setLight(isLight()))
    mo.observe(root(), { attributes: true, attributeFilter: ['class'] })
    setLight(isLight())
    return () => mo.disconnect()
  }, [])
  return light
}

export function toggleTheme(e) {
  const next = !isLight()
  if (reducedMotion()) return apply(next)

  const r = e.currentTarget.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const frames = [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${end}px at ${x}px ${y}px)` }]
  const timing = { duration: 750, easing: 'cubic-bezier(.76,0,.24,1)' }

  if (document.startViewTransition) {
    const t = document.startViewTransition(() => flushSync(() => apply(next)))
    t.ready.then(() => root().animate(frames, { ...timing, pseudoElement: '::view-transition-new(root)' })).catch(() => {})
    return
  }
  // Older browsers: a disc of the new colour sweeps over, then fades away
  const veil = document.createElement('div')
  veil.style.cssText = `position:fixed;inset:0;z-index:200;pointer-events:none;background:${next ? '#f2f6fd' : '#06080e'}`
  document.body.appendChild(veil)
  veil.animate(frames, timing).onfinish = () => {
    apply(next)
    veil.animate({ opacity: [1, 0] }, { duration: 300 }).onfinish = () => veil.remove()
  }
}
