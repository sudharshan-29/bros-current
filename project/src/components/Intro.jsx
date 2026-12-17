import { useEffect, useRef, useState } from 'react'
import { gsap, announceEnter, lockScroll, reducedMotion, hasEntered } from '../lib/motion'
import camera from '../assets/images/logo_camera.webp'
import wordmark from '../assets/images/logo_wordmark.webp'

const KEY = 'bros-intro-seen'
const shouldPlay = () => {
  if (reducedMotion() || hasEntered()) return false
  try { return !sessionStorage.getItem(KEY) } catch { return true }
}

/** Logo assembles → pulls back → flies past the viewer while an iris opens onto the site. */
export default function Intro() {
  const [show, setShow] = useState(shouldPlay)
  const [waiting, setWaiting] = useState(true)
  const root = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    if (!show) { announceEnter(); return }
    const unlock = lockScroll()
    window.scrollTo(0, 0)
    let cancelled = false
    const finish = () => {
      try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ }
      setShow(false)
    }
    const ctx = gsap.context((self) => {
      const q = self.selector
      tl.current = gsap.timeline({ paused: true, onComplete: finish })
        .from(q('.i-word'), { autoAlpha: 0, z: -600, rotateX: -55, scale: 0.7, duration: 0.95, ease: 'expo.out' }, 0.05)
        .from(q('.i-cam'), { autoAlpha: 0, yPercent: -90, rotateY: -110, rotateZ: -14, duration: 0.9, ease: 'back.out(1.5)' }, 0.3)
        .from(q('.i-sweep'), { xPercent: -160, duration: 0.8, ease: 'power2.inOut' }, 0.7)
        .to(q('.i-logo'), { rotateY: 7, rotateX: -4, duration: 0.6, ease: 'sine.inOut' }, 0.9)
        .to(q('.i-logo'), { scale: 0.86, rotateY: 0, rotateX: 0, duration: 0.35, ease: 'power2.inOut' }, 1.45)
        .add(announceEnter, 1.85)
        .to(q('.i-logo'), { scale: 26, duration: 0.9, ease: 'expo.in' }, 1.7)
        .to(q('.i-logo'), { autoAlpha: 0, duration: 0.25 }, 2.32)
        .to(q('.intro-bg'), { '--hole': '90vmax', duration: 0.85, ease: 'power3.inOut' }, 1.9)
        .to(q('.i-ui'), { autoAlpha: 0, duration: 0.2 }, 1.8)
    }, root)

    // Start once the logo is decoded (never wait more than 700ms).
    Promise.race([
      Promise.all([camera, wordmark].map((src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}) })),
      new Promise((r) => setTimeout(r, 700)),
    ]).then(() => {
      if (cancelled) return
      setWaiting(false)
      if (tl.current.time() < 1.9) tl.current.play()
    })

    const onKey = (e) => e.key === 'Escape' && skip()
    window.addEventListener('keydown', onKey)
    return () => { cancelled = true; window.removeEventListener('keydown', onKey); ctx.revert(); unlock() }
  }, [show])

  const skip = () => {
    const t = tl.current
    if (!t || t.time() >= 1.9) return
    t.seek(1.9, false).timeScale(1.8).play() // jump straight to the iris, no hard cut
  }

  if (!show) return null
  return (
    <div ref={root} className="intro" role="dialog" aria-label="Bros Productions intro">
      <div className="intro-bg" />
      <div className="absolute inset-0 grid place-items-center" style={{ perspective: '900px' }}>
        <div className="i-logo relative w-[min(72vw,520px)]" style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 55%' }}>
          <img src={camera} alt="" className="i-cam block w-[23.5%] ml-[16%] -mb-[0.5%]" />
          <div className="i-word relative overflow-hidden">
            <img src={wordmark} alt="Bros Productions" className="block w-full" />
            {/* light sweep, clipped to the letterforms */}
            <span aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{ WebkitMaskImage: `url(${wordmark})`, maskImage: `url(${wordmark})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}>
              <span className="i-sweep absolute inset-y-0 left-0 w-1/2 translate-x-[220%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#4a8ce8] to-transparent" />
            </span>
          </div>
        </div>
      </div>
      <div className="i-ui absolute inset-x-6 bottom-6 flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-cinematic text-white/75" role="status" aria-live="polite">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4a8ce8] animate-pulse" aria-hidden="true" />
          <span>{waiting ? 'Loading website, please wait...' : 'Please wait...'}</span>
        </p>
        <button onClick={skip} className="ml-auto rounded-full border border-white/25 px-5 py-2.5 font-mono text-xs uppercase tracking-cinematic text-white/70 hover:text-white">
          Skip intro
        </button>
      </div>
    </div>
  )
}
