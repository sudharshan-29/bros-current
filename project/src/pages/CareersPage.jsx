import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import {
  staggerContainer,
  fadeUpVariant,
  fadeInVariant,
} from '../hooks/useReveal'

// All team roles from the Team component + "Other"
const ROLE_OPTIONS = [
  'Business Development Executive',
  'Chief Executive Manager',
  'Social Media Manager',
  'Designer',
  'Editor',
  'Chief Camera Man / Designer',
  'Camera Man',
  'Production Manager',
  'Music Director',
  'Intern',
  'Other',
]

// ── Floating particle component for background decoration ──
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cinema-gold/20"
          style={{
            left: `${15 + i * 15}%`,
            top: `${10 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.7,
          }}
        />
      ))}
    </div>
  )
}

export default function CareersPage() {
  const formRef = useRef(null)
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    role: '',
    message: '',
    resumeUrl: '',
  })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_CAREERS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )

      setStatus('success')
      setForm({ fullName: '', phone: '', email: '', role: '', message: '', resumeUrl: '' })

      setTimeout(() => setStatus(null), 5000)
    } catch (error) {
      console.error('[EmailJS] Error:', error)
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }

  return (
    <>
      <SEO
        title="Careers | Bros Companies — Join Our Creative Team in Chennai"
        description="Apply for exciting roles at Bros Companies. Join our team of storytellers, designers, and strategists building the future of creative media in Koyambedu, Chennai."
        path="/careers"
        keywords={[
          "Creative Jobs Chennai",
          "Digital Marketing Jobs Chennai",
          "Film Production Careers Chennai",
          "Bros Companies Careers",
        ]}
      />

      <main className="relative bg-cinema-dark min-h-dvh pt-28 pb-24 lg:pt-36 lg:pb-36 overflow-hidden">
        <div className="noise-overlay" />

        {/* BG Accents */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            background:
              'radial-gradient(ellipse at top right, rgba(58,123,213,0.4) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(58,123,213,0.3) 0%, transparent 50%)',
          }}
        />
        <FloatingParticles />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-cinematic uppercase text-cinema-muted hover:text-cinema-gold transition-colors duration-300"
            >
              <span className="text-cinema-gold">←</span>
              <span>Back to Home</span>
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mb-16 text-center"
          >
            <motion.div
              variants={fadeUpVariant}
              className="flex items-center justify-center gap-3 mb-5"
            >
              <div className="gold-line" />
              <span className="section-label">Careers</span>
              <div className="gold-line" />
            </motion.div>
            <motion.h1 variants={fadeUpVariant} className="section-title mb-4">
              Join The{' '}
              <em className="text-gradient-gold not-italic">Bros</em>{' '}
              Family
            </motion.h1>
            <motion.p
              variants={fadeUpVariant}
              className="text-cinema-muted text-base leading-relaxed max-w-2xl mx-auto"
            >
              We're always looking for passionate creators, strategists, and
              dreamers who want to shape the future of media and storytelling.
              Apply below and let's build something great together.
            </motion.p>
          </motion.div>

          {/* Application Form Card */}
          <motion.div
            variants={fadeInVariant}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            {/* Decorative border glow */}
            <div className="absolute -inset-px bg-gradient-to-br from-cinema-gold/20 via-transparent to-cinema-gold/10 rounded-sm" />

            <div className="relative bg-cinema-card border border-cinema-border p-8 sm:p-10 lg:p-12">
              {/* Form header accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cinema-gold/60 to-transparent" />

              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 bg-cinema-gold rounded-full animate-pulse-gold" />
                <p className="section-label">Application Form</p>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="careers-fullName"
                      className="block section-label mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="careers-fullName"
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                                 placeholder:text-cinema-muted focus:outline-none focus:border-cinema-gold
                                 transition-colors duration-300 font-body"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="careers-phone"
                      className="block section-label mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="careers-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 99999 99999"
                      className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                                 placeholder:text-cinema-muted focus:outline-none focus:border-cinema-gold
                                 transition-colors duration-300 font-body"
                    />
                  </div>
                </div>

                {/* Email & Preferred Role */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="careers-email"
                      className="block section-label mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="careers-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                                 placeholder:text-cinema-muted focus:outline-none focus:border-cinema-gold
                                 transition-colors duration-300 font-body"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="careers-role"
                      className="block section-label mb-2"
                    >
                      Preferred Role *
                    </label>
                    <select
                      id="careers-role"
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      required
                      className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                                 focus:outline-none focus:border-cinema-gold transition-colors duration-300 font-body"
                    >
                      <option value="" disabled>
                        Select a role
                      </option>
                      {ROLE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message (optional) */}
                <div>
                  <label
                    htmlFor="careers-message"
                    className="block section-label mb-2"
                  >
                    Message{' '}
                    <span className="text-cinema-muted font-normal normal-case tracking-normal">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="careers-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about yourself, your experience, or why you'd like to join Bros..."
                    className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                               placeholder:text-cinema-muted focus:outline-none focus:border-cinema-gold
                               transition-colors duration-300 font-body resize-none"
                  />
                </div>

                {/* Resume / CV — Google Drive link */}
                <div>
                  <label
                    htmlFor="careers-resumeUrl"
                    className="block section-label mb-2"
                  >
                    Resume / CV — Drive Link *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cinema-muted pointer-events-none">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7.71 3.5L1.15 15l4.58 6h11.54l4.58-6L15.29 3.5H7.71zm.79 1h6l5.07 9.5H3.43L8.5 4.5zm-.6 10.5h9.2l-3.1 4H7l-3.1-4h4.2z" />
                      </svg>
                    </div>
                    <input
                      id="careers-resumeUrl"
                      type="url"
                      name="resumeUrl"
                      value={form.resumeUrl}
                      onChange={handleChange}
                      required
                      placeholder="https://drive.google.com/file/d/..."
                      className="w-full bg-cinema-black border border-cinema-border text-cinema-cream pl-10 pr-4 py-3 text-sm
                                 placeholder:text-cinema-muted focus:outline-none focus:border-cinema-gold
                                 transition-colors duration-300 font-body"
                    />
                  </div>
                  <p className="text-cinema-muted/60 text-xs font-mono mt-2 tracking-wider">
                    UPLOAD YOUR RESUME TO GOOGLE DRIVE AND PASTE THE SHAREABLE LINK
                  </p>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full relative overflow-hidden cinema-btn-solid disabled:opacity-50 disabled:cursor-not-allowed py-4 text-sm"
                  >
                    {/* Button shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
                    <span className="relative flex items-center justify-center gap-3">
                      {status === 'sending' ? (
                        <>
                          <svg
                            className="w-4 h-4 animate-spin"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending Application...
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                            />
                          </svg>
                          Submit Application
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>

                {/* Status Messages */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2 p-4 border border-green-500/30 bg-green-500/5"
                  >
                    <svg
                      className="w-5 h-5 text-green-400 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-green-400 font-mono text-xs tracking-cinematic">
                      ✓ APPLICATION SUBMITTED — WE'LL REVIEW AND GET BACK TO
                      YOU!
                    </p>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2 p-4 border border-red-500/30 bg-red-500/5"
                  >
                    <svg
                      className="w-5 h-5 text-red-400 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-red-400 font-mono text-xs tracking-cinematic">
                      ✕ SOMETHING WENT WRONG — PLEASE TRY AGAIN
                    </p>
                  </motion.div>
                )}
              </form>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cinema-gold/30 to-transparent" />
            </div>
          </motion.div>

          {/* Bottom note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-cinema-muted/60 text-xs font-mono text-center mt-8 tracking-wider"
          >
            YOUR INFORMATION IS SECURE AND WILL ONLY BE USED FOR RECRUITMENT
            PURPOSES
          </motion.p>
        </div>
      </main>
    </>
  )
}
