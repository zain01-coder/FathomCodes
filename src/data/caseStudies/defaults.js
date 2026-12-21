// @ts-check
// Default text for anything a case study file leaves empty. Every default is
// a [bracketed] placeholder, shown in muted text. Section headings are the
// only real copy here; a project can override them with `headings`.

export const headings = {
  overview: 'Overview',
  problem: 'The problem',
  built: 'What we built',
  screens: 'Screens',
  roles: 'User roles',
  architecture: 'How it works',
  numbers: 'Key numbers',
  challenges: 'Challenges and decisions',
}

export const placeholders = {
  summary: '[One-line summary of the project]',
  details: {
    type: '[Our product / Client project]',
    role: '[Our role, e.g. design and full-stack build]',
    timeline: '[Timeline, e.g. 3 months, 2026]',
  },
  stack: [{ layer: '[Layer, e.g. Backend]', items: ['[Technology]'] }],
  overview: {
    text: '[What the system is, in two or three sentences.]',
    audience: '[Who it is for.]',
  },
  problem: {
    text: '[What was going wrong before the system existed.]',
    points: ['[Pain point]', '[Pain point]', '[Pain point]'],
  },
  modules: [1, 2, 3, 4].map(() => ({
    title: '[Module or feature title]',
    text: '[What this part does and who uses it.]',
    image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
  })),
  screens: [
    { image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 }, caption: '[Caption]' },
    { image: { device: 'phone', src: '', alt: '', width: 0, height: 0 }, caption: '[Caption]' },
  ],
  roles: [1, 2, 3].map(() => ({
    name: '[Role, e.g. Admin]',
    summary: '',
    can: ['[What this role can do]', '[What this role can do]'],
  })),
  architecture: {
    text: '[How the parts connect, in two or three sentences.]',
  },
  stats: [1, 2, 3, 4].map(() => ({ value: '[Value]', label: '[Metric, e.g. orders per week]' })),
  challenges: [1, 2].map(() => ({
    title: '[Challenge]',
    problem: '[What made it hard.]',
    decision: '[What we chose, and why.]',
  })),
}
