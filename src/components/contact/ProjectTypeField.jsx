import { projectTypes } from '../../data/contact.js'

// A native radio group styled as small bordered buttons. Arrow keys move
// between options; the selected one takes the primary button style.
export default function ProjectTypeField({ value, onChange }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-semibold text-text-high">Project type</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {projectTypes.map((type) => (
          <label key={type.value} className="ptype">
            <input
              type="radio"
              name="projectType"
              value={type.value}
              checked={value === type.value}
              onChange={() => onChange(type.value)}
              className="sr-only"
            />
            <span className="ptype-box">{type.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
