import { useEffect, useRef, useState } from 'react'

// Longest roll for one digit; bigger numbers take a shortcut to the same end.
const MAX_STEPS = 60

// '25' -> one column per digit. A column passes every value it would show while
// counting up from 0: the 2 rolls 0-2, the 5 rolls 0-25. Other characters
// (',' '.' '%') stay still. Leading digits start blank, so 25 starts as "0".
function toColumns(value) {
  const chars = [...value]
  const lastDigit = chars.findLastIndex((c) => /\d/.test(c))
  let count = 0
  return chars.map((char, i) => {
    if (!/\d/.test(char)) return { char }
    count = count * 10 + Number(char)
    const steps = count > MAX_STEPS ? MAX_STEPS - 10 + (count % 10) : count
    const digits = Array.from({ length: steps + 1 }, (_, n) =>
      n === 0 && steps > 0 && i !== lastDigit ? '\u00a0' : n % 10,
    )
    return { steps, digits }
  })
}

// Rolls up from 0 to `value` once, the first time it scrolls into view.
// Screen readers get the plain value; with reduced motion it is simply there.
export default function RollingNumber({ value, delay = 0 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        io.disconnect()
      },
      { threshold: 0.6, rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="roll" data-seen={seen} style={{ '--d': `${delay}ms` }}>
        {toColumns(value).map((c, i) =>
          c.digits ? (
            <span key={i} className="roll-strip" style={{ '--steps': c.steps }}>
              {c.digits.map((d, n) => (
                <span key={n} className="roll-digit">{d}</span>
              ))}
            </span>
          ) : (
            <span key={i} className="roll-digit">{c.char}</span>
          ),
        )}
      </span>
    </>
  )
}
