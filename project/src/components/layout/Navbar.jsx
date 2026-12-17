import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, Link } from 'react-router-dom'
import { useSectionNav } from '../../hooks/useSectionNav'
import { toggleTheme, useLightTheme } from '../../lib/theme'
import { hasEntered, onEnter, lockScroll } from '../../lib/motion'
import camera from '../../assets/images/logo_camera.webp'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Marketing', href: '#marketing' },
  { label: 'Production', href: '#production' },
  { label: 'Careers', href: '/careers', isRoute: true },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [entered, setEntered] = useState(hasEntered)
  useEffect(() => onEnter(() => setEntered(true)), [])
  useEffect(() => (menuOpen ? lockScroll() : undefined), [menuOpen])
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const goToSection = useSectionNav()
  useEffect(() => {
    let last = window.scrollY
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 500); last = y }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const light = useLightTheme()

  // Works from any page: scrolls if the section is on this page,
  // otherwise navigates to the home page section.
  const handleNavClick = (e, href) => {
    setMenuOpen(false)
    goToSection(e, href)
  }

  const isActiveRoute = (href) => location.pathname === href

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={entered ? { y: hidden && !menuOpen ? -100 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        onFocusCapture={() => setHidden(false)}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'bg-cinema-black/95 backdrop-blur-md border-b border-cinema-border'
            : ['/', '/careers'].includes(location.pathname) ? 'bg-transparent' : 'on-dark bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            {isHomePage ? (
              <a
                href="#"
                onClick={(e) => handleNavClick(e, '#hero')}
                className="flex items-center gap-2 group"
              >
                <img src={camera} alt="" className={`h-8 w-auto ${scrolled || ['/', '/careers'].includes(location.pathname) ? '[.theme-light_&]:invert' : ''}`} />
                <span className="font-accent text-[24px] text-cinema-cream tracking-wider group-hover:text-cinema-gold transition-colors duration-300">
                  BROS
                </span>
                <div className="w-px h-5 bg-cinema-gold/50" />
                <span className="font-mono text-[13px] sm:text-[15px] text-cinema-muted tracking-cinematic uppercase">
                  Companies
                </span>
              </a>
            ) : (
              <Link
                to="/"
                className="flex items-center gap-2 group"
              >
                <img src={camera} alt="" className={`h-8 w-auto ${scrolled || ['/', '/careers'].includes(location.pathname) ? '[.theme-light_&]:invert' : ''}`} />
                <span className="font-accent text-[24px] text-cinema-cream tracking-wider group-hover:text-cinema-gold transition-colors duration-300">
                  BROS
                </span>
                <div className="w-px h-5 bg-cinema-gold/50" />
                <span className="font-mono text-[13px] sm:text-[15px] text-cinema-muted tracking-cinematic uppercase">
                  Companies
                </span>
              </Link>
            )}

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.href}
                    to={link.href}
                    aria-current={isActiveRoute(link.href) ? 'page' : undefined}
                    className={`font-mono text-[12px] tracking-cinematic uppercase hover:text-cinema-gold transition-colors duration-300 relative group ${
                      isActiveRoute(link.href) ? 'text-cinema-gold' : 'text-cinema-muted'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-px bg-cinema-gold group-hover:w-full transition-all duration-300 ${
                      isActiveRoute(link.href) ? 'w-full' : 'w-0'
                    }`} />
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={`/${link.href}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="font-mono text-[12px] tracking-cinematic uppercase text-cinema-muted hover:text-cinema-gold transition-colors duration-300 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-cinema-gold group-hover:w-full transition-all duration-300" />
                  </a>
                )
              ))}
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="cinema-btn text-xs py-2 px-5"
              >
                Work With Us
              </a>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-11 h-11 rounded-full border border-cinema-border text-cinema-cream hover:bg-cinema-card/50 transition-colors duration-300"
                aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
              >
                {light ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-gold">
                    <circle cx="12" cy="12" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-cream">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden flex flex-col items-center justify-center gap-1.5 w-11 h-11"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span className={`block w-6 h-px bg-cinema-cream transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-4 h-px bg-cinema-gold transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-px bg-cinema-cream transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 h-dvh z-40 bg-cinema-black/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {!isHomePage && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0 }}
              >
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-4xl font-light text-cinema-cream hover:text-cinema-gold transition-colors duration-300"
                >
                  Home
                </Link>
              </motion.div>
            )}
            {NAV_LINKS.map((link, i) => (
              link.isRoute ? (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i + 1) * 0.08 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActiveRoute(link.href) ? 'page' : undefined}
                    className={`font-display text-4xl font-light hover:text-cinema-gold transition-colors duration-300 ${
                      isActiveRoute(link.href) ? 'text-cinema-gold' : 'text-cinema-cream'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ) : (
                <motion.a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i + 1) * 0.08 }}
                  className="font-display text-4xl font-light text-cinema-cream hover:text-cinema-gold transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              )
            ))}
            <motion.a
              href="/#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (NAV_LINKS.length + 1) * 0.08 }}
              className="cinema-btn mt-4"
            >
              Work With Us
            </motion.a>
            {/* Mobile theme toggle */}
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-11 h-11 rounded-full border border-cinema-border text-cinema-cream hover:bg-cinema-card/50 transition-colors duration-300"
                aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
              >
                {light ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-gold">
                    <circle cx="12" cy="12" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-cream">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
