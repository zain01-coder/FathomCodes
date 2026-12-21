// @ts-check
// Registry of case studies, in the order "Next project" walks through them.
// To add a project: create <slug>.js next to this file (copy an empty one),
// import it here and add it to the list.
import restaurant from './restaurant-management-system.js'
import ecommerce from './e-commerce-platform.js'
import gym from './gym-management-system.js'
import dental from './dental-system.js'
import { headings, placeholders } from './defaults.js'
import { isPlaceholder } from '../contact.js'

/** @type {import('./schema.js').CaseStudy[]} */
export const caseStudies = [restaurant, ecommerce, gym, dental]

const text = (value, fallback) => (typeof value === 'string' && value.trim() ? value : fallback)
const list = (value, fallback) => (Array.isArray(value) && value.length ? value : fallback)
const real = (value) => typeof value === 'string' && value.trim() !== '' && !isPlaceholder(value)

// A case study with every empty field replaced by its placeholder, so the
// components never have to check for missing data.
function withDefaults(s) {
  const ph = placeholders
  const summary = text(s.summary, ph.summary)
  return {
    slug: s.slug,
    name: s.name,
    summary,
    seo: {
      title: real(s.seo?.title) ? s.seo.title : `${s.name} · Case study · fathomcodes`,
      description: real(s.seo?.description)
        ? s.seo.description
        : real(summary)
          ? summary
          : `${s.name}: a case study by fathomcodes.`,
    },
    details: {
      type: text(s.details?.type, ph.details.type),
      role: text(s.details?.role, ph.details.role),
      timeline: text(s.details?.timeline, ph.details.timeline),
    },
    stack: list(s.stack, ph.stack),
    hero: s.hero ?? { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
    overview: {
      text: text(s.overview?.text, ph.overview.text),
      audience: text(s.overview?.audience, ph.overview.audience),
    },
    problem: {
      text: text(s.problem?.text, ph.problem.text),
      points: list(s.problem?.points, ph.problem.points),
    },
    modules: list(s.modules, ph.modules),
    screens: list(s.screens, ph.screens),
    roles: list(s.roles, ph.roles),
    architecture: {
      text: text(s.architecture?.text, ph.architecture.text),
      diagram: s.architecture?.diagram ?? { src: '', alt: '', width: 0, height: 0 },
    },
    stats: list(s.stats, ph.stats),
    challenges: list(s.challenges, ph.challenges),
    headings: { ...headings, ...s.headings },
    // Global structure: no separate Screens page; screenshots sit beside each module.
    hide: s.hide ?? ['screens'],
  }
}

export function getCaseStudy(slug) {
  const found = caseStudies.find((s) => s.slug === slug)
  return found ? withDefaults(found) : null
}

export function nextCaseStudy(slug) {
  const i = caseStudies.findIndex((s) => s.slug === slug)
  if (caseStudies.length < 2 || i < 0) return null
  return caseStudies[(i + 1) % caseStudies.length]
}
