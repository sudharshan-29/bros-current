import { useState } from 'react'
import { FaWhatsapp, FaInstagram, FaYoutube, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCopy, FaCheck } from 'react-icons/fa'
import { useScrollFx } from '../../lib/motion'
import Line from '../fx/Line'
import { useClipboard } from '../../hooks/useClipboard'
import Toast from '../ui/Toast'

const WHATSAPP_NUMBER = '919962947115' // country code 91 required for wa.me
const EMAIL = 'brosproductionn@gmail.com'
const WHATSAPP_MESSAGE = 'Hello Bros Productions! I would like to discuss a project with you.'

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: 'https://www.instagram.com/_bros_production', label: 'Instagram', color: 'hover:text-pink-400' },
  { Icon: FaYoutube, href: 'https://www.youtube.com/@brosproductionn', label: 'YouTube', color: 'hover:text-red-500' },
  { Icon: FaWhatsapp, href: `https://wa.me/${WHATSAPP_NUMBER}`, label: 'WhatsApp', color: 'hover:text-green-400' },
  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/bros-production-310aa93b3?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn', color: 'hover:text-blue-400' },
]

const SERVICE_OPTIONS = [
  'Bros Clothing',
  'Bros Printora',
  'Brand Identity',
  'Digital Marketing',
  'Event Promotion',
  'Poster & Graphic Design',
  'Social Media Management',
  'Short Film Production',
  'Video Production',
  'Other',
]


export default function Contact() {
  const { copy, isCopied, copiedKey } = useClipboard();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const ref = useScrollFx()

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Build message from form data
    const msg = [
      'Hello Bros Productions!',
      '',
      form.name && `*Name:* ${form.name}`,
      form.email && `*Email:* ${form.email}`,
      form.phone && `*Phone:* ${form.phone}`,
      form.service && `*Service:* ${form.service}`,
      form.message && `*Message:* ${form.message}`,
    ].filter((l) => typeof l === 'string').join('\n')

    // Open WhatsApp
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank')

    // Show success message
    setStatus('success')
    setForm({ name: '', email: '', phone: '', service: '', budget: '', message: '' })
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section ref={ref} id="contact" className="relative bg-cinema-black py-28 lg:py-40 overflow-hidden">
      <div className="absolute left-1/2 -bottom-1/4 -translate-x-1/2 w-[80%] h-1/2 rounded-full bg-cinema-gold/15 blur-[150px]" />

      <div className="shell relative">
        <p data-reveal className="section-label mb-6">Contact</p>
        <h2 data-lines className="font-display font-medium text-cinema-cream leading-[0.98] tracking-[-0.025em] mb-8" style={{ fontSize: 'clamp(3rem, 9vw, 8rem)' }}>
          <Line>Let's Create <em className="text-gradient-gold">Something</em></Line>
          <Line>Together</Line>
        </h2>
        <p data-reveal className="text-cinema-muted leading-relaxed max-w-xl mb-16">
          Have a project in mind? Let's talk. Whether you're a brand looking to grow or a creator with a story to tell — we're here for it.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          {/* Contact Form */}
          <div data-reveal className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cf-name" className="block section-label mb-1">Name *</label>
                  <input
                    type="text"
                    name="name"
                    id="cf-name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="cf-email" className="block section-label mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    id="cf-email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cf-phone" className="block section-label mb-1">Phone</label>
                <input
                  type="tel"
                  name="phone"
                    id="cf-phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 99999 99999"
                  className="field"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cf-service" className="block section-label mb-1">Service *</label>
                  <select
                    name="service"
                    id="cf-service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="field"
                  >
                    <option value="" disabled>Select service</option>
                    {SERVICE_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cf-message" className="block section-label mb-1">Message *</label>
                <textarea
                  name="message"
                    id="cf-message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="field resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-3 cinema-btn-solid disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaWhatsapp size={16} />
                  {status === 'sending' ? 'Sending...' : 'Send Message on WhatsApp'}
                </button>
              </div>

              {status === 'success' && (
                <p role="status" className="text-green-400 font-mono text-xs tracking-cinematic text-center">
                  ✓ WHATSAPP OPENED — PRESS SEND TO REACH US
                </p>
              )}
            </form>
          </div>

          {/* Info Panel */}
          <div data-reveal className="lg:col-span-2 flex flex-col gap-8">
            {/* Quick Contact */}
            <div className="rounded-2xl bg-cinema-card/60 border border-cinema-border p-8 backdrop-blur">
              <p className="section-label mb-6">Quick Contact</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between group">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 flex-1"
                  >
                    <div className="w-10 h-10 border border-green-600/40 flex items-center justify-center text-green-400 group-hover:bg-green-600/20 transition-colors duration-300">
                      <FaWhatsapp size={14} />
                    </div>
                    <div>
                      <p className="text-cinema-cream text-sm">WhatsApp</p>
                      <p className="text-cinema-muted text-xs">+91 {WHATSAPP_NUMBER.slice(2)}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(`+91 ${WHATSAPP_NUMBER.slice(2)}`, 'phone')}
                    title="Copy phone number"
                    aria-label="Copy phone number"
                    className="w-11 h-11 grid place-items-center shrink-0 text-cinema-muted hover:text-cinema-gold transition-colors duration-200"
                  >
                    {isCopied('phone') ? (
                      <FaCheck size={12} className="text-cinema-gold" />
                    ) : (
                      <FaCopy size={12} />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between group">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4 flex-1"
                  >
                    <div className="w-10 h-10 border border-cinema-gold/30 flex items-center justify-center text-cinema-gold group-hover:bg-cinema-gold/10 transition-colors duration-300">
                      <FaEnvelope size={14} />
                    </div>
                    <div>
                      <p className="text-cinema-cream text-sm">Email</p>
                      <p className="text-cinema-muted text-xs">{EMAIL}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(EMAIL, 'email')}
                    title="Copy email address"
                    aria-label="Copy email address"
                    className="w-11 h-11 grid place-items-center shrink-0 text-cinema-muted hover:text-cinema-gold transition-colors duration-200"
                  >
                    {isCopied('email') ? (
                      <FaCheck size={12} className="text-cinema-gold" />
                    ) : (
                      <FaCopy size={12} />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-cinema-border flex items-center justify-center text-cinema-muted">
                    <FaMapMarkerAlt size={14} />
                  </div>
                  <div>
                    <p className="text-cinema-cream text-sm">Location</p>
                    <p className="text-cinema-muted text-xs">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl bg-cinema-card/60 border border-cinema-border p-8 backdrop-blur">
              <p className="section-label mb-6">Follow Our Journey</p>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map(({ Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 border border-cinema-border hover:border-cinema-gold/30 
                               text-cinema-muted ${color} transition-all duration-300 group`}
                  >
                    <Icon size={16} />
                    <span className="font-mono text-xs tracking-cinematic">{label.toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className="relative rounded-2xl border border-cinema-gold/40 p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cinema-gold/5 to-transparent" />
              <div className="relative">
                <p className="font-display text-2xl text-cinema-cream italic mb-3">
                  "Your vision is waiting to become reality."
                </p>
                <p className="text-cinema-muted text-sm mb-4">
                  Let's build something extraordinary together.
                </p>
                <p className="font-mono text-xs text-cinema-gold tracking-cinematic">
                  — BROS PRODUCTIONS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast
        isVisible={Boolean(copiedKey)}
        message={
          copiedKey === 'phone'
            ? 'Phone copied: +91 9962947115'
            : 'Email copied: brosproductionn@gmail.com'
        }
      />
    </section>
  )
}
