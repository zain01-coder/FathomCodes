import LaptopFrame from './LaptopFrame.jsx'

// The laptop showing the active project's screenshot, with the counter
// and progress segments underneath.
export default function PreviewStage({ projects, active, id }) {
  const current = projects[active]
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div>
      <div id={id} role="region" aria-live="polite" aria-label={`Preview: ${current.name}`}>
        <p className="sr-only">
          Showing project {active + 1} of {projects.length}: {current.name}
        </p>
        <LaptopFrame src={current.image} alt={current.alt} />
      </div>

      <div className="mt-6 flex items-center gap-6">
        <p className="text-sm text-text-body tabular-nums">
          {pad(active + 1)} / {pad(projects.length)}
        </p>
        <ol aria-hidden="true" className="flex gap-2">
          {projects.map((p, i) => (
            <li key={p.slug} className="relative h-[2px] w-10 overflow-hidden bg-line sm:w-14">
              <span
                className="work-seg absolute inset-0"
                data-state={i < active ? 'done' : i === active ? 'active' : 'todo'}
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
