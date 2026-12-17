import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const QUICK_LINKS = [
  { label: "Production", to: "/production" },
  { label: "Digital Marketing", to: "/digital-marketing" },
  { label: "Clothing", to: "/clothing" },
  { label: "Printora", to: "/printora" },
  { label: "Careers", to: "/careers" },
];

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Bros Companies"
        description="The page you are looking for doesn't exist. Explore Bros Companies — Digital Marketing Agency and Short Film Production in Koyambedu, Chennai."
        path="/404"
        noindex
      />

      <main className="relative bg-cinema-dark min-h-dvh flex items-center justify-center overflow-hidden pt-28 pb-24">
        <div className="noise-overlay" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(58,123,213,0.5) 0%, transparent 60%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl mx-auto px-6 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="gold-line" />
            <span className="section-label">Error 404</span>
            <div className="gold-line" />
          </div>

          <p
            className="font-display font-light text-gradient-gold leading-none mb-6"
            style={{ fontSize: "clamp(6rem, 20vw, 11rem)" }}
          >
            404
          </p>

          <h1 className="section-title-sm mb-4">
            This Scene <em className="text-gradient-gold not-italic">Didn't</em> Make The Cut
          </h1>

          <p className="text-cinema-muted text-base leading-relaxed mb-10">
            The page you're looking for doesn't exist or may have been moved.
          </p>

          <Link to="/" className="cinema-btn-solid">
            ← Back to Home
          </Link>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-mono text-xs tracking-cinematic uppercase px-4 py-2 border border-cinema-border text-cinema-muted hover:border-cinema-gold/50 hover:text-cinema-gold transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </main>
    </>
  );
}
