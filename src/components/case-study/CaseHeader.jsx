import Copy from './Copy.jsx'
import Device from '../devices/Device.jsx'

// Back link, name, summary and the main screenshot. Same split
// as the Work header: heading on the left, summary bottom-right.
export default function CaseHeader({ study, showHero }) {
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
