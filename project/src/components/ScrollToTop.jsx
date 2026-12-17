import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTarget } from '../lib/motion'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPathname = useRef(pathname)
  const initialLocationHandled = useRef(false)

  useEffect(() => {
    if (!initialLocationHandled.current) {
      initialLocationHandled.current = true
      if (pathname === '/' && !hash) {
        if (typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(() => scrollToTarget(0, true))
        } else {
          scrollToTarget(0, true)
        }
        prevPathname.current = pathname
        return
      }
    }

    // Arriving with a section hash (e.g. "/#about" from a sub-page link):
    // wait for the section to render, then scroll to it.
    if (hash) {
      let attempts = 0
      let timer
      const tryScroll = () => {
        let el = null
        try {
          el = document.querySelector(hash)
        } catch {
          return // invalid selector in the URL — ignore
        }
        if (el) {
          scrollToTarget(el)
        } else if (attempts++ < 20) {
          timer = setTimeout(tryScroll, 100)
        }
      }
      timer = setTimeout(tryScroll, 50)
      prevPathname.current = pathname
      return () => clearTimeout(timer)
    }

    // Only scroll to top when navigating TO a sub-page (away from home).
    // When returning to '/', let the browser restore the scroll position.
    if (pathname !== '/') {
      scrollToTarget(0, true)
    }
    prevPathname.current = pathname
  }, [pathname, hash])

  return null
}
