// Shared singleton dynamic importer for GSAP + ScrollTrigger.
// Keeps GSAP out of the initial critical JS bundle while preserving 100% of animations identically.
type GsapBundle = {
  gsap: typeof import('gsap').default;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
};

let gsapPromise: Promise<GsapBundle> | null = null;

export function loadGsap(): Promise<GsapBundle> {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapMod, stMod]) => {
        const gsap = gsapMod.default || (gsapMod as unknown as typeof import('gsap').default);
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });
        return { gsap, ScrollTrigger };
      }
    );
  }
  return gsapPromise;
}

export function onAfterFirstPaint(cb: () => void): void {
  const run = () => {
    if ('requestIdleCallback' in window) {
      (window as unknown as { requestIdleCallback: (fn: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(
        cb,
        { timeout: 600 }
      );
    } else {
      setTimeout(cb, 120);
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}
