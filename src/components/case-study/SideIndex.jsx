const NO_MOTION = '(prefers-reduced-motion: reduce)'

// Sticky section index (lg and up), styled like the Work list. Plain links,
// so it works without JS; with JS the jump is smooth (unless reduced motion)
// and focus moves to the section heading, so Tab continues from there.
export default function SideIndex({ sections, active }) {
  const jump = (e, id) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    const smooth = !window.matchMedia(NO_MOTION).matches
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    document.getElementById(`${id}-title`)?.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <nav aria-label="Case study sections" className="sticky top-24">
      <ol>
        {sections.map((s, i) => (
          <li key={s.id} className="border-t border-line last:border-b">
            <a
              href={`#${s.id}`}
              onClick={(e) => jump(e, s.id)}
              aria-current={i === active ? 'location' : undefined}
              className="cs-index-item grid grid-cols-[2.5rem_1fr] items-baseline py-3"
            >
              <span className="cs-index-num font-display text-[18px] tabular-nums">{s.number}</span>
              <span className="cs-index-name text-[15px] font-medium">{s.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
