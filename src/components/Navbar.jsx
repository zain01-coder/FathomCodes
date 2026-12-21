import logo from '../assets/logo.png'
import stackedLogo from '../assets/fathomcodes-stacked-logo.png'
import { makeTilt } from '../lib/tilt.js'

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
]

// Tilt the logo toward the pointer, so the bevels catch the "light"
const tilt = makeTilt(14)

export default function Navbar() {
  return (
    <header data-enter="fade" className="nav-3d sticky top-0 z-30">
      {/* Desktop: three columns (1fr auto 1fr) so the links sit at the true page center */}
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 px-6 py-3 md:px-16 lg:grid lg:h-16 lg:grid-cols-[1fr_auto_1fr] lg:py-0">
        <a
          href="/"
          className="logo-3d justify-self-start"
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

        <nav aria-label="Main" className="order-last w-full lg:order-none lg:w-auto">
          <ul className="flex gap-6 text-sm font-medium md:gap-10 md:text-[15px]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/#contact" className="btn-primary btn-3d h-10 justify-self-end px-4 text-sm">
          <span>Start a project</span>
        </a>
      </div>
    </header>
  )
}
