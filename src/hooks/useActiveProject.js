import { useCallback, useEffect, useRef, useState } from 'react'

const DESKTOP = '(min-width: 1024px)'
const NO_MOTION = '(prefers-reduced-motion: reduce)'

// Which project is active, from scroll progress through the pinned wrapper.
// The wrapper is tall; its sticky child stays on screen while the wrapper
// scrolls past. The scroll distance is split into `count` equal steps.
// Under 1024px nothing is pinned: only goTo changes the project.
//
// wrapperRef: the tall outer element. stickyRef: its sticky child.
// Returns [active, goTo]. goTo(i) scrolls to step i and makes it active.
export default function useActiveProject(wrapperRef, stickyRef, count) {
  const [active, setActive] = useState(0)
  // While a click-scroll runs, ignore the steps it passes through.
  const lockRef = useRef(null)
  const lockTimer = useRef(0)

  const measure = useCallback(() => {
    const wrapper = wrapperRef.current
    const sticky = stickyRef.current
    if (!wrapper || !sticky) return null
    const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0
    const start = wrapper.getBoundingClientRect().top + window.scrollY - stickyTop
    const distance = Math.max(wrapper.offsetHeight - sticky.offsetHeight, 1)
    return { start, distance }
  }, [wrapperRef, stickyRef])

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP)
    let frame = 0

    const update = () => {
      frame = 0
      const m = measure()
      if (!m || !desktop.matches) return
      const progress = Math.min(Math.max((window.scrollY - m.start) / m.distance, 0), 1)
      const next = Math.min(Math.floor(progress * count), count - 1)

      if (lockRef.current !== null) {
        if (next !== lockRef.current) return
        lockRef.current = null
      }
      setActive(next)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    // Any direct input from the visitor ends a click-scroll lock.
    const unlock = () => {
      lockRef.current = null
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('wheel', unlock, { passive: true })
    window.addEventListener('touchstart', unlock, { passive: true })
    desktop.addEventListener('change', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', unlock)
      window.removeEventListener('touchstart', unlock)
      desktop.removeEventListener('change', onScroll)
      cancelAnimationFrame(frame)
      clearTimeout(lockTimer.current)
    }
  }, [count, measure])

  const goTo = useCallback(
    (i) => {
      if (!window.matchMedia(DESKTOP).matches) {
        setActive(i)
        return
      }
      const m = measure()
      if (!m) return
      // A few pixels into the step, so rounding never lands on the one before.
      const top = Math.ceil(m.start + (i * m.distance) / count) + 4
      const smooth = !window.matchMedia(NO_MOTION).matches
      lockRef.current = i
      setActive(i)
      // Safety net: never hold the lock longer than a smooth scroll can take.
      clearTimeout(lockTimer.current)
      lockTimer.current = setTimeout(() => {
        lockRef.current = null
        window.dispatchEvent(new Event('scroll'))
      }, 1200)
      window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
    },
    [count, measure],
  )

  return [active, goTo]
}
