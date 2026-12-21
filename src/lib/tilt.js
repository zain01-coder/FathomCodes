// Pointer tilt for logos: sets --rx / --ry on the element so its bevels
// "catch the light" (CSS applies the rotation). Does nothing with reduced motion.
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function makeTilt(maxDeg) {
  return {
    onPointerMove(e) {
      if (prefersReducedMotion()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5 // -0.5 .. 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ry', `${x * maxDeg * 2}deg`)
      el.style.setProperty('--rx', `${-y * maxDeg * 2}deg`)
    },
    onPointerLeave(e) {
      e.currentTarget.style.setProperty('--rx', '0deg')
      e.currentTarget.style.setProperty('--ry', '0deg')
    },
  }
}
