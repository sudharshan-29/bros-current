import { FaInstagram, FaYoutube, FaWhatsapp, FaLinkedin, FaCopy, FaCheck } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useSectionNav } from '../../hooks/useSectionNav'
import { useClipboard } from '../../hooks/useClipboard'
import Toast from '../ui/Toast'

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: 'https://www.instagram.com/_bros_production', label: 'Instagram' },
  { Icon: FaYoutube, href: 'https://www.youtube.com/@brosproductionn', label: 'YouTube' },
  { Icon: FaWhatsapp, href: 'https://wa.me/919962947115', label: 'WhatsApp' },
  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/bros-production-310aa93b3?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
]

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Marketing', href: '#marketing' },
  { label: 'Production', href: '#production' },
  { label: 'Contact', href: '#contact' },
]

const SERVICE_LINKS = [
  { label: 'Bros Production', to: '/production' },
  { label: 'Bros Digital Marketing', to: '/digital-marketing' },
  { label: 'Bros Clothing', to: '/clothing' },
  { label: 'Bros Printora', to: '/printora' },
  { label: 'Careers', to: '/careers' },
]

export default function Footer() {
  const { copy, isCopied, copiedKey } = useClipboard()
  // Scrolls to the section on this page, or navigates to the home section.
  const handleNavClick = useSectionNav()

  return (
    <footer className="bg-cinema-black border-t border-cinema-border">
      {/* Top Strip */}
      <div className="border-b border-cinema-border/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-accent text-3xl text-cinema-cream">BROS</span>
                <div className="w-px h-6 bg-cinema-gold/50" />
                <span className="font-mono text-[16px] text-cinema-muted tracking-cinematic uppercase">Companies</span>
              </div>
              <p className="text-cinema-muted text-sm leading-relaxed max-w-xs">
                A premium Digital Marketing, Short Film Production, Clothing and Printing agency in Koyambedu, Chennai. Connecting your vision to reality.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <p className="section-label mb-4">Navigate</p>
              <div className="flex flex-col gap-2">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={`/${link.href}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-cinema-muted hover:text-cinema-gold transition-colors duration-200 text-sm font-body"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <p className="section-label mb-4">Services</p>
              <div className="flex flex-col gap-2">
                {SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-cinema-muted hover:text-cinema-gold transition-colors duration-200 text-sm font-body"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <p className="section-label mb-4">Get In Touch</p>
              <div className="flex flex-col gap-2.5 text-cinema-muted text-sm">
                <div className="flex items-center justify-between gap-2">
                  <a href="tel:+919962947115" className="hover:text-cinema-gold transition-colors duration-200">
                    +91 99629 47115
                  </a>
                  <button
                    type="button"
                    onClick={() => copy("+91 99629 47115", "footer-phone")}
                    title="Copy phone number"
                    aria-label="Copy phone number"
                    className="w-11 h-11 grid place-items-center shrink-0 text-cinema-muted hover:text-cinema-gold transition-colors"
                  >
                    {isCopied("footer-phone") ? (
                      <FaCheck size={11} className="text-cinema-gold" />
                    ) : (
                      <FaCopy size={11} />
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a href="mailto:brosproductionn@gmail.com" className="hover:text-cinema-gold transition-colors duration-200 break-all text-xs sm:text-sm">
                    brosproductionn@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={() => copy("brosproductionn@gmail.com", "footer-email")}
                    title="Copy email address"
                    aria-label="Copy email address"
                    className="w-11 h-11 grid place-items-center shrink-0 text-cinema-muted hover:text-cinema-gold transition-colors"
                  >
                    {isCopied("footer-email") ? (
                      <FaCheck size={11} className="text-cinema-gold" />
                    ) : (
                      <FaCopy size={11} />
                    )}
                  </button>
                </div>
                <p className="mt-1 text-xs sm:text-sm">Koyambedu, Chennai, Tamil Nadu, India</p>
              </div>
              <div className="flex gap-4 mt-5">
                {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-11 h-11 rounded-full flex items-center justify-center border border-cinema-border text-cinema-muted hover:text-cinema-gold hover:border-cinema-gold transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wordmark */}
      <div aria-hidden="true" className="overflow-hidden select-none text-center font-accent leading-[0.8] text-[27vw] text-transparent bg-clip-text bg-gradient-to-b from-cinema-cream/30 to-transparent pt-8">
        BROS
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-cinema-muted tracking-wider">
          © {new Date().getFullYear()} BROS PRODUCTIONS — ALL RIGHTS RESERVED
        </p>
        <p className="font-mono text-xs text-cinema-muted tracking-wider">
          CRAFTED WITH PASSION
        </p>
      </div>

      <Toast
        isVisible={Boolean(copiedKey)}
        message={
          copiedKey === 'footer-phone'
            ? 'Phone copied: +91 99629 47115'
            : 'Email copied: brosproductionn@gmail.com'
        }
      />
    </footer>
  )
}
