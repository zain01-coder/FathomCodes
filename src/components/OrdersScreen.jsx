import { useEffect, useState } from 'react'
import { columns, service, sidebar, stats } from '../data/orders.js'

const statusColor = {
  new: 'bg-status-new',
  preparing: 'bg-status-preparing',
  ready: 'bg-status-ready',
}

// Counts up once after the page entrance has finished. With reduced motion
// (or before JS runs) the final number is shown as it is.
function useCountUp(target, { delay = 1050, duration = 650 } = {}) {
  const [animate] = useState(
    () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches,
  )
  // Starts at 0 only when it will animate; the screen is still off-stage then.
  const [value, setValue] = useState(animate ? 0 : target)

  useEffect(() => {
    if (!animate) return

    let raf
    const timer = setTimeout(() => {
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - t, 4)
        setValue(Math.round(eased * target))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [animate, target, delay, duration])

  return value
}

// The screen rests at rotateX(4deg) rotateY(-9deg) (set in CSS) and leans
// up to this many degrees further toward the pointer.
const BASE_RX = 4
const BASE_RY = -9
const LEAN = 5

function handleLean(e) {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width // 0 .. 1
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--ry', `${BASE_RY + (x - 0.5) * LEAN * 2}deg`)
  el.style.setProperty('--rx', `${BASE_RX - (y - 0.5) * LEAN * 2}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

function resetLean(e) {
  const s = e.currentTarget.style
  ;['--rx', '--ry', '--mx', '--my'].forEach((p) => s.removeProperty(p))
}

function Stat({ value, suffix, of, label }) {
  const shown = useCountUp(value)
  return (
    <div className="border-t border-line pt-3">
      <p className="font-display text-[32px] leading-none text-text-high tabular-nums">
        {shown}
        {suffix && <span className="text-xl text-text-body">{suffix}</span>}
        {of && <span className="text-xl text-text-muted"> / {of}</span>}
      </p>
      <p className="mt-2 text-[13px] text-text-muted">{label}</p>
    </div>
  )
}

function Ticket({ id, table, timer, items }) {
  return (
    <li className="ticket-3d rounded-control border border-line p-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-semibold text-text-high">
          #{id} · Table {table}
        </span>
        <span className="text-xs text-text-muted tabular-nums">{timer}</span>
      </div>
      <p className="mt-2 text-[13px] leading-snug text-text-body">{items}</p>
    </li>
  )
}

export default function OrdersScreen() {
  return (
    <div className="screen-stage">
      <div
        role="img"
        aria-label="Example of a restaurant orders board we could build: open orders, ticket times and tables seated for tonight's service."
        className="screen-3d overflow-hidden rounded-window border border-line bg-bg-card"
        onPointerMove={handleLean}
        onPointerLeave={resetLean}
      >
        {/* Browser chrome */}
        <div className="flex h-10 items-center gap-4 border-b border-line bg-bg-deep px-4">
          <div className="flex gap-2" aria-hidden="true">
            <span className="chrome-dot size-2 rounded-full" />
            <span className="chrome-dot size-2 rounded-full" />
            <span className="chrome-dot size-2 rounded-full" />
          </div>
          <div className="well rounded-control border border-line bg-bg-card px-3 py-1 text-xs text-text-muted">
            app.example.com/orders
          </div>
        </div>

        <div className="grid min-h-[880px] grid-cols-[160px_1fr]">
          {/* Sidebar */}
          <ul className="border-r border-line bg-bg-deep p-3 text-[13px]">
            {sidebar.map((item, i) => (
              <li
                key={item}
                className={
                  i === 0
                    ? 'side-active rounded-control border-l-2 border-accent-light bg-bg-raised px-3 py-2 font-medium text-text-high'
                    : 'border-l-2 border-transparent px-3 py-2 text-text-muted'
                }
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Board */}
          <div className="p-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-[26px] leading-tight text-text-high">
                {service.title}
              </p>
              <p className="text-[13px] text-text-muted">{service.time}</p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-6">
              {stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {columns.map((col) => (
                <section key={col.status}>
                  <p className="mb-3 flex items-center gap-2 text-[13px] font-medium text-text-high">
                    <span
                      className={`pip size-[7px] ${statusColor[col.status]}`}
                      aria-hidden="true"
                    />
                    {col.title}
                    <span className="text-text-muted tabular-nums">{col.count}</span>
                  </p>
                  <ul className="flex flex-col gap-2">
                    {col.tickets.map((t) => (
                      <Ticket key={t.id} {...t} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
