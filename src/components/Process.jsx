import ProcessStep from './process/ProcessStep.jsx'
import { process, steps } from '../data/process.js'

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative scroll-mt-16 border-t border-line bg-bg-base"
    >
      <div className="px-6 py-24 md:px-16">
        <header className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="text-[15px] font-medium text-accent-light">{process.label}</p>
            <h2
              id="process-title"
              className="mt-6 text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[56px]"
            >
              {process.heading}
            </h2>
          </div>
          <p className="col-span-12 mt-6 max-w-[30rem] text-[17px] leading-[1.6] font-medium text-text-body md:text-lg lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            {process.intro}
          </p>
        </header>

        <ol className="process-steps mt-24 lg:grid lg:grid-cols-4">
          {steps.map((step, i) => (
            <ProcessStep key={step.number} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  )
}
