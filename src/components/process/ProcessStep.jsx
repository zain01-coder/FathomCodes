// One step on the stepped line.
// lg and up: the step's top border is a horizontal segment, and a 64px
// vertical segment on its left edge climbs to the previous step's top border.
// Below lg: one vertical segment runs down the left edge to the next step.
// All line parts are decorative.
export default function ProcessStep({ step, index, isLast }) {
  const titleId = `process-step-${index + 1}`

  return (
    <li
      style={{ '--i': index }}
      className="process-step relative pb-16 pl-7 lg:pr-8 lg:pb-0"
    >
      <span aria-hidden="true" className="step-line-h" />
      {index > 0 && <span aria-hidden="true" className="step-line-v" />}
      {!isLast && <span aria-hidden="true" className="step-line-m" />}
      <span aria-hidden="true" className="step-mark" />

      <div className="step-body pt-7">
        <p className="step-number font-display text-[84px] leading-none font-normal tabular-nums">
          {step.number}
        </p>
        <h3
          id={titleId}
          className="mt-6 font-display text-[30px] leading-[1.1] font-medium text-text-high"
        >
          {step.title}
        </h3>
        <p className="mt-4 max-w-[30rem] text-base leading-[1.6] text-text-body">{step.description}</p>
        <p className="mt-4 max-w-[30rem] text-base leading-[1.6] text-text-body">
          <span className="font-medium text-accent-light">Client gets:</span> {step.clientGets}
        </p>
      </div>
    </li>
  )
}
