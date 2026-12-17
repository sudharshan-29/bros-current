import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { scrollToTarget } from "../lib/motion";

/**
 * Returns a click handler for in-page section links (e.g. "#about").
 *
 * - If the section exists on the current page, smooth-scroll to it.
 *   (Sub-pages render their own #contact section, so "Contact" stays local.)
 * - Otherwise, navigate to the home page with the hash ("/#about");
 *   <ScrollToTop /> then scrolls to the section once it has rendered.
 */
export function useSectionNav() {
  const navigate = useNavigate();

  return useCallback(
    (e, hash) => {
      if (e) e.preventDefault();

      const el = document.querySelector(hash);
      if (el) {
        scrollToTarget(el);
        return;
      }

      navigate(`/${hash}`);
    },
    [navigate],
  );
}
