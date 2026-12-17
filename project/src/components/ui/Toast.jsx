import { motion, AnimatePresence } from "framer-motion";
import { FaCheck } from "react-icons/fa";

export default function Toast({ message, isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-cinema-card/95 border border-cinema-gold/40 text-cinema-cream text-xs font-mono tracking-cinematic shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
            <span className="w-5 h-5 rounded-full bg-cinema-gold/20 text-cinema-gold flex items-center justify-center text-xs">
              <FaCheck />
            </span>
            <span>{message || "Copied to clipboard"}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
