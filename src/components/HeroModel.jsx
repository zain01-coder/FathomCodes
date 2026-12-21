import { useEffect, useRef } from 'react'

// The 3D code-window stack shown in the Hero. Decorative, so hidden from screen readers.
// three.js is loaded lazily so it stays out of the main bundle.
export default function HeroModel({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    let cleanup
    let cancelled = false
    import('../lib/heroModel.js').then(({ mountHeroModel }) => {
      if (!cancelled && ref.current) cleanup = mountHeroModel(ref.current)
    })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className={className} />
}
