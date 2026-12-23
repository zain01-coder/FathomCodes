import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import stackedLogo from '../assets/fathomcodes-stacked-logo.png'
import { makeTilt } from '../lib/tilt.js'

// `depth` matches each section's own label; shown in the small-screen menu
const links = [
  { label: 'Work', href: '/#work', depth: '1 fathom' },
  { label: 'Services', href: '/#services', depth: '2 fathoms' },
  { label: 'Process', href: '/#process', depth: '3 fathoms' },
  { label: 'About', href: '/#about', depth: '4 fathoms' },
]

// Tilt the logo toward the pointer, so the bevels catch the "light"
const tilt = makeTilt(14)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  // While the menu is open: the page behind is inert, Escape closes it, and
  // growing past the lg breakpoint (where the inline links return) closes it.
  useEffect(() => {
    if (!open) return
    const page = [...headerRef.current.parentElement.children].filter(
      (el) => el !== headerRef.current,
    )
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      close()
      toggleRef.current?.focus()
    }

    page.forEach((el) => { el.inert = true })
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      page.forEach((el) => { el.inert = false })
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header ref={headerRef} data-enter="fade" className="nav-3d sticky top-0 z-30">
      {/* Desktop: three columns (1fr auto 1fr) so the links sit at the true page center.
          Under lg the links move into the menu sheet below. */}
      <div className="flex h-16 items-center gap-4 px-6 md:px-16 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
        <a
          href="/"
          className="logo-3d mr-auto justify-self-start"
          {...tilt}
        >
          <img
            src={logo}
            alt="FathomCodes"
            width="380"
            height="314"
            className="logo-mark h-9 w-auto md:h-10"
          />
          {/* Revealed on hover/focus; overlays the bar so the layout never shifts */}
          <img
            src={stackedLogo}
            alt=""
            aria-hidden="true"
            width="2139"
            height="847"
            className="logo-stacked absolute inset-y-0 left-0 my-auto h-11 w-auto max-w-none md:h-12"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-10 text-[15px] font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/#contact" onClick={() => setOpen(false)} className="btn-primary btn-3d h-10 justify-self-end px-4 text-sm">
          <span>Start a project</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle -mr-3 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
      </div>

      <div id="mobile-menu" className="menu lg:hidden" data-open={open}>
        <div className="menu-scrim" aria-hidden="true" onClick={() => setOpen(false)} />
        <nav aria-label="Main" className="menu-sheet px-6 pt-2 pb-6 md:px-16">
          <ul>
            {links.map((l, i) => (
              <li key={l.href} className="menu-item" style={{ '--i': i }}>
                <a href={l.href} className="menu-link" onClick={() => setOpen(false)}>
                  <span className="menu-label">{l.label}</span>
                  <span className="menu-depth">{l.depth}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
