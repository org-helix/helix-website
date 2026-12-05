/**
 * Scroll reveal for `.ds-reveal` blocks. Only blocks still below the fold are hidden, and only
 * from here, so nothing is ever hidden without JavaScript, on load, or with reduced motion.
 * Stagger siblings with `style="--delay: 80ms"`.
 */
export function initReveal(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of document.querySelectorAll('.ds-reveal')) {
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    el.classList.add('is-pending');
    observer.observe(el);
  }
}
