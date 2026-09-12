import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Offset to account for the sticky header (h-20 = 80px) plus a little breathing room
const HEADER_OFFSET = 88;

export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    if (!hash) {
      // No hash — scroll to top on page change
      window.scrollTo({ top: 0, behavior });
      return;
    }

    // Give the page a tick to render before scrolling
    const id = hash.replace("#", "");
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    const attempt = (retries = 0) => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top, behavior });
      } else if (retries < 5) {
        // Element not yet in DOM (e.g. navigating from another route), retry
        retryTimer = setTimeout(() => attempt(retries + 1), 80);
      }
    };

    const frame = requestAnimationFrame(() => attempt());
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(retryTimer);
    };
  }, [pathname, hash, key]);

  return null;
}
