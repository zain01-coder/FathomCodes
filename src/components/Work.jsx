import { useRef } from 'react'
import ProjectList from './work/ProjectList.jsx'
import PreviewStage from './work/PreviewStage.jsx'
import useActiveProject from '../hooks/useActiveProject.js'
import { projects, work } from '../data/projects.js'

const PREVIEW_ID = 'work-preview'

// List of projects and one laptop showing the active project's screenshot.
// At 1024px+ the section is pinned: a tall wrapper scrolls past while its
// sticky child stays, and scroll progress picks the project (clicking the
// list scrolls to it). Under 1024px nothing is pinned, the list sits above
// the laptop and only clicks / arrow keys change the project.
export default function Work() {
  const wrapperRef = useRef(null)
  const stickyRef = useRef(null)
  const [active, goTo] = useActiveProject(wrapperRef, stickyRef, projects.length)

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative scroll-mt-16 border-t border-line bg-bg-base"
    >
      <div className="px-6 py-24 md:px-16">
        <header className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="text-[15px] font-medium text-accent-light">{work.label}</p>
            <h2
              id="work-title"
              className="mt-6 text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[56px]"
            >
              {work.heading}
            </h2>
          </div>
          <p className="col-span-12 mt-6 max-w-[30rem] text-[17px] leading-[1.6] font-medium text-text-body md:text-lg lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            {work.intro}
          </p>
        </header>

        <div ref={wrapperRef} className="mt-16 lg:mt-[72px] lg:h-[310vh]">
          <div
            ref={stickyRef}
            className="grid grid-cols-12 gap-x-6 gap-y-10 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:items-center"
          >
            <div className="col-span-12 lg:col-span-4">
              <ProjectList
                projects={projects}
                active={active}
                onSelect={goTo}
                previewId={PREVIEW_ID}
              />
            </div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <PreviewStage projects={projects} active={active} id={PREVIEW_ID} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
