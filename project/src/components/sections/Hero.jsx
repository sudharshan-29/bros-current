import { Component, Suspense, lazy, useEffect, useRef } from 'react'
import { FaPlay } from 'react-icons/fa'
import { gsap, onEnter, reducedMotion, scrollToTarget } from '../../lib/motion'
import logo from '../../assets/images/logo_wordmark.webp'

const HeroScene = lazy(() => import('../three/HeroScene'))

const MARQUEE = ['Production', 'Storytelling', 'Digital Marketing', 'Clothing', 'Short Films', 'Ad Films', 'Design']

// If WebGL is unavailable, show the logo mark instead of the 3D scene.
class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed
      ? <img src={logo} alt="" className="absolute inset-0 m-auto w-3/4 opacity-60" />
      : this.props.children
  }
}

const go = (id) => { const el = document.querySelector(id); if (el) scrollToTarget(el) }

export default function Hero({ data }) {
  const line1 = data?.line1 || 'One Vision'
  const line2 = data?.line2 || 'Multiple Creations'
  const tagline = data?.tagline ||
    'Production. Marketing. Clothing. Print.\nEverything your brand needs to be seen, remembered, and celebrated.'
  const root = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    let off = () => {}
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
        .from('[data-h-line]', { yPercent: 120, rotate: 4, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, 0.05)
        .from('[data-h-fade]', { y: 34, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 0.35)
        .from('[data-h-scene]', { autoAlpha: 0, scale: 0.8, duration: 1.4, ease: 'expo.out' }, 0)
      off = onEnter(() => tl.play())
      if (window.matchMedia('(min-width: 1024px)').matches) gsap.to('[data-h-copy]', { yPercent: -18, autoAlpha: 0.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => { off(); ctx.revert() }
  }, [])

  return (
    <section ref={root} id="hero" className="relative min-h-[100svh] flex flex-col overflow-hidden bg-cinema-black">
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_74%_42%,rgba(48,105,200,0.30),transparent_70%),radial-gradient(45%_40%_at_0%_100%,rgba(30,70,140,0.28),transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(#94c2f4_1px,transparent_1px),linear-gradient(90deg,#94c2f4_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(70%_70%_at_60%_40%,#000,transparent)]" />

      <div data-h-scene className="absolute inset-x-0 top-14 h-[44svh] lg:inset-y-0 lg:left-[40%] lg:top-0 lg:h-auto">
        <SceneBoundary>
          <Suspense fallback={null}><HeroScene host={root} /></Suspense>
        </SceneBoundary>
      </div>

      <div data-h-copy className="shell relative z-10 w-full flex-1 flex flex-col justify-end lg:justify-center pt-[calc(44svh+4.5rem)] lg:pt-24 pb-12">
        <div data-h-fade className="flex items-center gap-3 mb-6">
          <div className="gold-line" />
          <span className="section-label">Bros Group of Companies</span>
        </div>

        <h1 className="font-display font-medium text-cinema-cream leading-[0.94] tracking-[-0.025em] mb-7" style={{ fontSize: 'clamp(3rem, 8.6vw, 7.75rem)' }}>
          <span className="block overflow-hidden pb-[0.1em]"><span data-h-line className="block">{line1}</span></span>
          {line2.split(' ').map((word, i) => (
            <span key={i} className="block overflow-hidden pb-[0.12em] -mt-[0.1em]">
              <span data-h-line className="block"><em className="text-gradient-gold">{word}</em></span>
            </span>
          ))}
        </h1>

        <p data-h-fade className="text-cinema-muted text-base md:text-lg max-w-md leading-relaxed mb-9">
          {tagline.split('\n').map((line, i) => <span key={i} className="block">{line}</span>)}
        </p>

        <div data-h-fade className="flex flex-col sm:flex-row sm:items-center gap-4">
          <button onClick={() => go('#production')} className="cinema-btn-solid"><FaPlay size={10} />View Our Work</button>
          <button onClick={() => go('#contact')} className="cinema-btn">Start A Project</button>
        </div>
      </div>

      <div className="relative z-10 border-t border-cinema-border/60 overflow-hidden py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0">
              {[...MARQUEE, ...MARQUEE].map((word, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 font-accent text-2xl md:text-3xl text-cinema-cream/50 whitespace-nowrap">
                  {word}<span className="text-cinema-gold text-sm">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
