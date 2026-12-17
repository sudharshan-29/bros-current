import { useEffect } from "react";
import { createPortal } from "react-dom";
import { lockScroll } from "../../lib/motion";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaExternalLinkAlt, FaPlay } from "react-icons/fa";

/**
 * Extracts YouTube video ID from various URL patterns:
 * - youtu.be/ID
 * - youtube.com/watch?v=ID
 * - youtube.com/embed/ID
 * - youtube.com/shorts/ID
 */
export function getYouTubeId(url) {
  if (!url || typeof url !== "string") return null;
  const regExp =
    /^.*(?:(?:youtu\.be\/|v\/|vi\/|u\/\w\/|embed\/|shorts\/)|(?:(?:watch)?\?v(?:i)?=|\&v(?:i)?=))([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[1].length === 11 ? match[1] : null;
}

export default function VideoModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Prevent background scrolling while modal is open
    const unlock = lockScroll();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      unlock();
    };
  }, [item, onClose]);

  if (!item) return null;

  const videoUrl = item.link || item.videoUrl;
  const youtubeId = getYouTubeId(videoUrl);

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="on-dark fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title || "Cinema Video Player"}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-cinema-card border border-cinema-border overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar with Close button */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-cinema-border/60 bg-cinema-dark/80">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cinema-gold animate-pulse" />
                <span className="font-mono text-xs tracking-cinematic uppercase text-cinema-gold">
                  {item.category || "Cinema Showcase"}
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close video modal"
                className="w-8 h-8 rounded-full border border-cinema-border/60 text-cinema-muted hover:text-cinema-cream hover:border-cinema-gold/60 flex items-center justify-center transition-colors duration-200"
              >
                <FaTimes size={13} />
              </button>
            </div>

            {/* Video Player Area (Responsive 16:9) */}
            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
              {youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={item.title || "Production Video"}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : item.thumbnail ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <p className="font-mono text-xs text-cinema-muted">
                      No video stream available for this project.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6">
                  <FaPlay className="text-cinema-gold/40 text-3xl mb-2 mx-auto" />
                  <p className="font-mono text-xs text-cinema-muted">
                    Video unavailable
                  </p>
                </div>
              )}
            </div>

            {/* Footer / Description Bar */}
            <div className="p-5 sm:p-6 bg-cinema-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <h3 className="font-display text-lg sm:text-xl text-cinema-cream font-light leading-snug">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-cinema-muted text-xs sm:text-sm leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>

              {videoUrl && (
                <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-mono text-xs tracking-cinematic uppercase px-4 py-2.5 border border-cinema-gold/40 text-cinema-gold hover:bg-cinema-gold hover:text-cinema-black transition-all duration-300 whitespace-nowrap self-start sm:self-auto"
                >
                  <FaExternalLinkAlt size={10} />
                  <span>Open in YouTube</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
