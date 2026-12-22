import type Lenis from "lenis";

/** The page's smooth-scroll instance (set by <SmoothScroll/>), shared with overlays that need to pause it. */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

/** Locks page scrolling (e.g. while a full-screen menu is open). Returns the function that releases it. */
export function lockScroll(): () => void {
  const root = document.documentElement;
  const previous = root.style.overflow;
  root.style.overflow = "hidden";
  instance?.stop();
  return () => {
    root.style.overflow = previous;
    instance?.start();
  };
}

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
