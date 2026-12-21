import { useEffect, useState } from 'react'

// Index of the section the reader is in: the last one whose top has passed
// a line a third of the way down the viewport. -1 above the first section.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(-1)
  const key = ids.join(',')

  useEffect(() => {
    const els = key.split(',').map((id) => document.getElementById(id))
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight / 3
      let next = -1
      els.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i
      })
      setActive(next)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [key])

  return active
}
