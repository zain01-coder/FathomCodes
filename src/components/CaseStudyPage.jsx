import { useCallback, useEffect, useRef, useState } from 'react'
import CaseHeader from './case-study/CaseHeader.jsx'
import SideIndex from './case-study/SideIndex.jsx'
import ImageViewer from './case-study/ImageViewer.jsx'
import { CaseCta, NextProject } from './case-study/CaseEnd.jsx'
import {
  Architecture,
  Challenges,
  Modules,
  Numbers,
  Overview,
  Problem,
  Roles,
  Screens,
  Section,
} from './case-study/Sections.jsx'
import useActiveSection from '../hooks/useActiveSection.js'
import { getCaseStudy, nextCaseStudy } from '../data/caseStudies/index.js'

// Page order. `key` matches `headings` and `hide` in the data file; `id` is
// the URL fragment. Hidden sections are skipped and the numbers close up.
const ORDER = [
  { key: 'overview', id: 'overview', Body: Overview },
  { key: 'problem', id: 'problem', Body: Problem },
  { key: 'built', id: 'what-we-built', Body: Modules },
  { key: 'screens', id: 'screens', Body: Screens },
  { key: 'roles', id: 'roles', Body: Roles },
  { key: 'architecture', id: 'how-it-works', Body: Architecture },
  { key: 'numbers', id: 'numbers', Body: Numbers },
  { key: 'challenges', id: 'challenges', Body: Challenges },
]

function setMeta(title, description) {
  document.title = title
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.append(meta)
  }
  meta.content = description
}

function NotFound() {
  useEffect(() => setMeta('Case study not found · fathomcodes', 'This case study does not exist.'), [])
  return (
    <main className="px-6 py-24 md:px-16">
      <a href="/#work" className="link-draw link-back text-[15px]">
        <span className="arrow" aria-hidden="true">←</span> Work
      </a>
      <h1 className="mt-16 text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[56px]">
        Case study not found
      </h1>
    </main>
  )
}

function CaseStudy({ study }) {
  const sections = ORDER.filter((s) => !study.hide.includes(s.key)).map((s, i) => ({
    ...s,
    number: String(i + 1).padStart(2, '0'),
    title: study.headings[s.key],
  }))
  const active = useActiveSection(sections.map((s) => s.id))

  // Image viewer: remembers the screen that opened it, to hand focus back.
  const [view, setView] = useState(null)
  const opener = useRef(null)
  const openViewer = useCallback((image, label, trigger) => {
    opener.current = trigger
    setView({ image, label })
  }, [])
  const closeViewer = useCallback(() => {
    setView(null)
    opener.current?.focus()
  }, [])

  useEffect(() => setMeta(study.seo.title, study.seo.description), [study])

  return (
    <main>
      <CaseHeader study={study} showHero={!study.hide.includes('hero')} />

      <div className="px-6 md:px-16 lg:grid lg:grid-cols-12 lg:gap-x-6">
        <aside className="hidden lg:col-span-3 lg:block xl:col-span-2">
          <div className="h-full border-t border-line pt-16 md:pt-24">
            <SideIndex sections={sections} active={active} />
          </div>
        </aside>
        <div className="lg:col-span-9 xl:col-span-10">
          {sections.map(({ id, number, title, Body }) => (
            <Section key={id} id={id} number={number} title={title}>
              <Body study={study} onOpen={openViewer} />
            </Section>
          ))}
        </div>
      </div>

      <NextProject next={nextCaseStudy(study.slug)} />
      <CaseCta />
      <ImageViewer view={view} onClose={closeViewer} />
    </main>
  )
}

export default function CaseStudyPage({ slug }) {
  const study = getCaseStudy(slug)
  return study ? <CaseStudy key={slug} study={study} /> : <NotFound />
}
