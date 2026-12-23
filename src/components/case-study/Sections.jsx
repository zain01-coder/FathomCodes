import Copy from './Copy.jsx'
import RollingNumber from './RollingNumber.jsx'
import Zoomable from './Zoomable.jsx'
import { isPlaceholder } from '../../data/contact.js'

const pad = (n) => String(n).padStart(2, '0')

// One numbered section. The number matches the side index. The heading takes
// focus (tabIndex -1) when the side index jumps to it.
export function Section({ id, number, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line py-16 md:py-24">
      <div className="flex items-baseline gap-4">
        <span aria-hidden="true" className="w-10 shrink-0 font-display text-[18px] text-accent-light tabular-nums">
          {number}
        </span>
        <h2
          id={`${id}-title`}
          tabIndex={-1}
          className="text-[32px] leading-[1.05] font-semibold tracking-[-0.03em] text-text-high md:text-[40px]"
        >
          {title}
        </h2>
      </div>
      <div className="mt-10 md:mt-16 md:pl-14">{children}</div>
    </section>
  )
}

// Small label above a block of text, as in "Client gets:" on Process.
function Label({ children }) {
  return <p className="text-[14px] font-semibold text-accent-light">{children}</p>
}

export function Overview({ study }) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <Copy
        value={study.overview.text}
        className="col-span-12 max-w-[40rem] text-[20px] leading-[1.55] text-text-high md:text-[22px] xl:col-span-7"
      />
      <div className="col-span-12 border-t border-line pt-6 xl:col-span-4 xl:col-start-9">
        <Label>Who it is for</Label>
        <Copy value={study.overview.audience} className="mt-3 text-[17px] leading-[1.6] text-text-body" />
      </div>
    </div>
  )
}

export function Problem({ study }) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <Copy
        value={study.problem.text}
        className="col-span-12 max-w-[34rem] text-[19px] leading-[1.6] text-text-body xl:col-span-5"
      />
      <ol className="col-span-12 border-b border-line xl:col-span-6 xl:col-start-7">
        {study.problem.points.map((point, i) => (
          <li key={i} className="flex gap-6 border-t border-line py-5">
            <span className="w-8 shrink-0 font-display text-[20px] leading-[1.3] text-accent-light tabular-nums">
              {pad(i + 1)}
            </span>
            <Copy value={point} className="text-[18px] leading-[1.45] text-text-high" />
          </li>
        ))}
      </ol>
    </div>
  )
}

// Ruled rows: text on the left, the module's screenshot on the right.
// A module without an `image` key is text only.
export function Modules({ study, onOpen }) {
  return (
    <ol className="border-b border-line">
      {study.modules.map((m, i) => {
        const phone = m.image?.device === 'phone'
        return (
          <li key={i} className="grid grid-cols-12 gap-x-6 gap-y-10 border-t border-line py-10 md:py-16">
            <div className={`col-span-12 ${m.image ? 'md:col-span-5 xl:col-span-4' : 'md:col-span-8'}`}>
              <p className="font-display text-[28px] leading-[1.1] text-accent-light tabular-nums">{pad(i + 1)}</p>
              <Copy
                as="h3"
                value={m.title}
                className="mt-6 font-display text-[30px] leading-[1.1] font-medium text-text-high"
              />
              <Copy value={m.text} className="mt-4 max-w-[30rem] text-base leading-[1.6] text-text-body" />
            </div>
            {m.image && (
              <div
                className={`col-span-12 ${
                  phone
                    ? 'max-w-[240px] md:col-span-4 md:col-start-8 xl:col-start-9'
                    : 'md:col-span-7 xl:col-span-8'
                }`}
              >
                <Zoomable image={m.image} label={isPlaceholder(m.title) ? '' : m.title} onOpen={onOpen} />
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

// Gallery. Laptops take 8 of 12 columns, phones 4, packed densely so a
// laptop and a phone share a row. One column on phones.
export function Screens({ study, onOpen }) {
  return (
    <ul className="grid grid-flow-dense grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-12">
      {study.screens.map((s, i) => {
        const phone = s.image.device === 'phone'
        const caption = isPlaceholder(s.caption) ? '' : s.caption
        return (
          <li key={i} className={phone ? 'sm:col-span-4' : 'sm:col-span-8'}>
            <figure className="flex h-full flex-col justify-end">
              <div className={phone ? 'max-w-[240px]' : ''}>
                <Zoomable image={s.image} label={caption} onOpen={onOpen} />
              </div>
              <figcaption className="mt-6 flex gap-3 text-[15px] leading-[1.5]">
                <span className="font-display text-text-muted tabular-nums">{pad(i + 1)}</span>
                <Copy as="span" value={s.caption} className="text-text-body" />
              </figcaption>
            </figure>
          </li>
        )
      })}
    </ul>
  )
}

export function Roles({ study }) {
  return (
    <dl className="border-b border-line">
      {study.roles.map((r, i) => (
        <div key={i} className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-line py-8">
          <dt className="col-span-12 md:col-span-4">
            <Copy as="span" value={r.name} className="block font-display text-[26px] leading-[1.15] font-medium text-text-high" />
            {r.summary && <Copy as="span" value={r.summary} className="mt-2 block text-[15px] text-text-muted" />}
          </dt>
          <dd className="col-span-12 md:col-span-8">
            <ul className="flex flex-col gap-3">
              {r.can.map((c, j) => (
                <li key={j} className="flex items-baseline gap-4 text-[17px] leading-[1.5]">
                  <span aria-hidden="true" className="size-[7px] shrink-0 -translate-y-[2px] bg-accent-mid" />
                  <Copy as="span" value={c} className="text-text-body" />
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Architecture({ study }) {
  const { diagram, text } = study.architecture
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <figure className="col-span-12 overflow-hidden rounded-panel border border-line bg-bg-card shadow-panel">
        {diagram.src ? (
          <img
            src={diagram.src}
            alt={diagram.alt}
            width={diagram.width || undefined}
            height={diagram.height || undefined}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        ) : (
          <div className="flex aspect-[16/10] items-center justify-center text-[13px] text-text-muted">
            Diagram coming soon
          </div>
        )}
      </figure>
      <div className="col-span-12 xl:col-span-5">
        <Copy value={text} className="text-[17px] leading-[1.6] text-text-body" />
      </div>
      <div className="col-span-12 xl:col-span-6 xl:col-start-7">
        <dl className="border-b border-line">
          {study.stack.map((l, i) => (
            <div key={i} className="grid grid-cols-[8rem_1fr] items-baseline gap-x-4 border-t border-line py-4">
              <Copy as="dt" value={l.layer} className="text-[14px] font-semibold text-accent-light" />
              <dd className="flex flex-wrap gap-2">
                {l.items.map((t, j) => (
                  <Copy as="span" key={j} value={t} className="tag" />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

// Two per row on phones, one row from md. Hairlines between blocks only.
function statCell(i) {
  const left = i % 2 === 1 ? 'border-l pl-6' : 'max-md:pl-0'
  const top = i >= 2 ? 'max-md:border-t' : ''
  const md = i > 0 ? 'md:border-l md:pl-6' : ''
  return `${left} ${top} ${md}`
}

export function Numbers({ study }) {
  const cols = study.stats.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
  return (
    <dl className={`grid grid-cols-2 border-y border-line ${cols}`}>
      {study.stats.map((s, i) => (
        <div
          key={i}
          className={`flex flex-col-reverse justify-end gap-3 border-line py-8 pr-6 ${statCell(i)}`}
        >
          <Copy as="dt" value={s.label} className="text-[15px] leading-[1.4] text-text-body" />
          <Copy
            as="dd"
            value={/\d/.test(s.value) && !isPlaceholder(s.value) ? <RollingNumber value={s.value} delay={i * 90} /> : s.value}
            className="font-display text-[44px] leading-none text-text-high tabular-nums md:text-[56px]"
          />
        </div>
      ))}
    </dl>
  )
}

export function Challenges({ study }) {
  return (
    <ol className="border-b border-line">
      {study.challenges.map((c, i) => (
        <li key={i} className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-line py-10">
          <div className="col-span-12 flex gap-6 lg:col-span-4">
            <span className="w-8 shrink-0 font-display text-[20px] leading-[1.4] text-accent-light tabular-nums">
              {pad(i + 1)}
            </span>
            <Copy as="h3" value={c.title} className="text-[22px] leading-[1.3] font-semibold text-text-high" />
          </div>
          <div className="col-span-12 pl-14 lg:col-span-4 lg:pl-0">
            <Label>The problem</Label>
            <Copy value={c.problem} className="mt-3 text-base leading-[1.6] text-text-body" />
          </div>
          <div className="col-span-12 pl-14 lg:col-span-4 lg:pl-0">
            <Label>What we chose</Label>
            <Copy value={c.decision} className="mt-3 text-base leading-[1.6] text-text-body" />
          </div>
        </li>
      ))}
    </ol>
  )
}
