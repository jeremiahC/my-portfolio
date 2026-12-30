/** True when the visitor asked for less motion. Animations then show their end state at once. */
export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs before first paint (inlined in app/layout.tsx): adds .motion to <html> unless reduced
 * motion is on, so animated elements start hidden without a flash and stay visible without JS.
 */
export const motionScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")`;
