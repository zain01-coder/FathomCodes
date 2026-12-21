// One working principle in the ruled list. The hairline above it is a
// separate element so it can draw in from the left on reveal.
export default function Principle({ principle, index }) {
  return (
    <li style={{ '--i': index }} className="principle relative">
      <span aria-hidden="true" className="principle-rule" />
      <div className="principle-body flex gap-6 py-6">
        <span className="principle-number w-10 shrink-0 font-display text-[28px] leading-[1.1] tabular-nums">
          {principle.number}
        </span>
        <p className="principle-text pt-[3px] text-[20px] leading-[1.45] text-text-high">
          {principle.text}
        </p>
      </div>
    </li>
  )
}
