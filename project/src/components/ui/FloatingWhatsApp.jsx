import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const PHONE_NUMBER = "919962947115";
const DEFAULT_MESSAGE =
  "Hello Bros Companies! I would like to discuss a project with you.";

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);

  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE,
  )}`;

  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex items-center justify-end"
    >
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Bros Companies on WhatsApp"
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center gap-3 p-3.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow-lg shadow-emerald-950/40 border border-emerald-400/30 transition-all duration-300"
      >
        {/* WhatsApp Icon */}
        <FaWhatsapp size={22} className="text-white group-hover:scale-110 transition-transform duration-300" />

        {/* Text pill for desktop / hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden sm:inline-block font-mono text-xs tracking-wider uppercase whitespace-nowrap font-medium pr-1 overflow-hidden"
            >
              Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>
      </motion.a>
    </aside>
  );
}
