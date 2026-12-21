import Copy from './Copy.jsx'
import Device from '../devices/Device.jsx'

function Detail({ label, children, className = '' }) {
  return (
    <div className={className}>
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="mt-2 text-[17px] leading-[1.4] text-text-high">{children}</dd>
    </div>
  )
}

// Back link, name, summary, details row and the main screenshot. Same split
// as the Work header: heading on the left, summary bottom-right.
export default function CaseHeader({ study, showHero }) {
  const tags = study.stack.flatMap((l) => l.items)

  return (
    <header className="px-6 pt-10 pb-16 md:px-16 md:pt-16 md:pb-24">
      <a href="/#work" className="link-draw link-back text-[15px]">
        <span className="arrow" aria-hidden="true">←</span> Work
      </a>

      <div className="mt-10 grid grid-cols-12 gap-x-6 md:mt-16">
        <h1 className="col-span-12 text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[60px] lg:col-span-7 xl:text-[72px]">
          {study.name}
        </h1>
        <Copy
          value={study.summary}
          className="col-span-12 mt-6 max-w-[30rem] text-[17px] leading-[1.6] font-medium text-text-body md:text-lg lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end"
        />
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 md:grid-cols-3 lg:grid-cols-12">
        <Detail label="Type" className="lg:col-span-2">
          <Copy as="span" value={study.details.type} />
        </Detail>
        <Detail label="Role" className="lg:col-span-3">
          <Copy as="span" value={study.details.role} />
        </Detail>
        <Detail label="Timeline" className="lg:col-span-2">
          <Copy as="span" value={study.details.timeline} />
        </Detail>
        <div className="col-span-2 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <dt className="text-sm text-text-muted">Stack</dt>
          <dd className="mt-2">
            <ul className="flex flex-wrap gap-2" aria-label="Technology">
              {tags.map((t, i) => (
                <Copy as="li" key={i} value={t} className="tag" />
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {showHero && (
        <div className="mt-16 grid grid-cols-12 md:mt-24">
          <div className="col-span-12 lg:col-span-9 lg:col-start-4">
            <Device image={study.hero} eager />
          </div>
        </div>
      )}
    </header>
  )
}
