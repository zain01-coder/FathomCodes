import { footerContacts } from '../data/contact.js'
import logo from '../assets/fathomcodes-logo-footer.png'
import { makeTilt } from '../lib/tilt.js'

const CURRENT_YEAR = new Date().getFullYear()

// A wide logo needs less tilt than the navbar mark to read the same
const logoTilt = makeTilt(6)

const pages = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
]

function LinkList({ label, items, className = '' }) {
  return (
    <nav aria-label={label} className={className}>
      <h2 className="text-[14px] font-semibold text-accent-light">{label}</h2>
      <ul className="mt-3 flex flex-col lg:mt-5 lg:gap-3.5">
        {items.map((item) => (
          <li key={item.id ?? item.href}>
            {item.href ? (
              <a
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="footer-link"
              >
                <span>{item.label}</span>
              </a>
            ) : (
              // Placeholder value: plain text until it is real (see data/contact.js)
              <span className="footer-link is-static">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="footer footer-3d relative bg-bg-deep">
      <div className="footer-stage px-6 pt-24 pb-10 md:px-16">
        <div data-footer-content>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 lg:col-span-6">
              <p className="text-[15px] font-medium text-accent-light">6 fathoms</p>
              {/* Made from 3d-logo-style.png: cropped to the logo, with a
                  transparent background so it sits on bg-deep. */}
              <div className="footer-logo mt-6 max-w-[500px]" {...logoTilt}>
                <img
                  src={logo}
                  alt="fathomcodes"
                  width="2421"
                  height="307"
                  className="block h-auto w-full"
                />
              </div>
              <p className="mt-6 max-w-[380px] text-[18px] leading-[1.6] text-text-body">
                Small studio. Careful engineering. Software that ships.
              </p>
            </div>

            <LinkList
              label="Pages"
              items={pages}
              className="col-span-12 mt-16 lg:col-span-2 lg:col-start-8 lg:mt-0"
            />
            <LinkList
              label="Contact"
              items={footerContacts}
              className="col-span-12 mt-10 lg:col-span-3 lg:col-start-10 lg:mt-0"
            />
          </div>

          <div className="footer-groove mt-16 pt-6 lg:mt-[104px]">
            <p className="text-[14px] text-text-muted">
              © {CURRENT_YEAR} fathomcodes. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* End of the depth ruler (App.jsx), like the last mark on a measuring scale */}
      <span aria-hidden="true" className="ruler-end" />
    </footer>
  )
}
