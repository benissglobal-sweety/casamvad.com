/**
 * Smooth-scroll to a section by id with a small micro-delay
 * for a premium "click → glide" feel.
 */
export const smoothScrollTo = (id: string, delay = 80) => {
  window.setTimeout(() => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, delay);
};
