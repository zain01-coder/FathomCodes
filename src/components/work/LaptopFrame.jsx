import { useEffect, useState } from 'react'

const FADE_MS = 350
const NO_MOTION = '(prefers-reduced-motion: reduce)'

// A laptop with a 16:10 screen. When `src` changes, the current screenshot
// fades out, the new one loads while hidden, then fades in. Styles live in
// index.css (.laptop-*). The screenshot fills the screen from the top left
// with object-fit: cover, so it is cropped, never stretched.
export default function LaptopFrame({ src, alt, className = '' }) {
  const [shown, setShown] = useState({ src, alt })
  const [loaded, setLoaded] = useState(true)
  // Hidden from the moment a new project is asked for until its image loads.
  const hidden = src !== shown.src || !loaded

  useEffect(() => {
    if (src === shown.src) return
    const wait = window.matchMedia(NO_MOTION).matches ? 0 : FADE_MS
    const timer = setTimeout(() => {
      setLoaded(false)
      setShown({ src, alt })
    }, wait)
    return () => clearTimeout(timer)
  }, [src, alt, shown.src])

  // Fade in once loaded, or if it cannot load (the screen then stays plain
  // until the real files are added).
  const reveal = () => setLoaded(true)

  return (
    <div className={`laptop-device ${className}`}>
      <div className="laptop">
        <div className="laptop-lid">
          <div className="laptop-screen">
            <img
              src={shown.src}
              alt={shown.alt}
              decoding="async"
              data-hidden={hidden}
              onLoad={reveal}
              onError={reveal}
              className="laptop-shot"
            />
          </div>
        </div>
        <div className="laptop-base" aria-hidden="true" />
      </div>
    </div>
  )
}
