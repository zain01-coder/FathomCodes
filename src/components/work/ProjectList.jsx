import { useRef } from 'react'
import { caseStudyReady } from '../../data/projects.js'

// Description, type, tags and the case study link. Used by the open list
// item (desktop) and by the stacked layout (mobile, no JS).
export function ProjectDetails({ project }) {
  const ready = caseStudyReady.includes(project.slug)

  return (
    <>
      <p className="max-w-[34rem] text-base leading-[1.6] text-text-body">{project.description}</p>
      <p className="mt-3 text-sm text-text-muted">
        Type: <span className="text-text-body">{project.type}</span>
      </p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology">
        {project.stack.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-6">
        {ready ? (
          <a href={`/work/${project.slug}`} className="link-draw text-[15px]">
            View case study <span className="arrow" aria-hidden="true">→</span>
            <span className="sr-only">: {project.name}</span>
          </a>
        ) : (
          <span className="text-[15px] text-text-muted">Case study coming soon</span>
        )}
      </p>
    </>
  )
}

const KEYS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

// Desktop list beside the pinned preview. Each item is a real button;
// the active one opens to show its details. Names are 30/34px from 1280px;
// between 1024 and 1279 the column is narrow, so they step down to 26/30px.
export default function ProjectList({ projects, active, onSelect, previewId }) {
  const buttons = useRef([])

  const onKeyDown = (e) => {
    const last = projects.length - 1
    let next = null
    if (e.key in KEYS) next = Math.min(Math.max(active + KEYS[e.key], 0), last)
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    buttons.current[next]?.focus()
    if (next !== active) onSelect(next)
  }

  return (
    <ol className="work-list" onKeyDown={onKeyDown}>
      {projects.map((p, i) => {
        const isActive = i === active
        return (
          <li
            key={p.slug}
            className="border-t border-line last:border-b"
          >
            <button
              ref={(el) => (buttons.current[i] = el)}
              type="button"
              aria-current={isActive ? 'true' : undefined}
              aria-controls={previewId}
              onClick={() => onSelect(i)}
              className="work-item grid w-full grid-cols-[2.5rem_1fr] items-baseline py-4 text-left xl:py-5"
            >
              <span className="work-item-num font-display text-[18px] tabular-nums">{p.number}</span>
              <span
                className={`work-item-name font-display leading-[1.1] font-medium ${
                  isActive ? 'text-[30px] xl:text-[34px]' : 'text-[26px] xl:text-[30px]'
                }`}
              >
                {p.name}
              </span>
            </button>
            <div className="work-detail" data-open={isActive} inert={!isActive}>
              <div className="work-detail-inner">
                <div className="pb-7 pl-10">
                  <ProjectDetails project={p} />
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
