// Services section copy. ALL text for the section lives here: edit freely.
//
// Each card:
//   title, description (keep to 2 lines), pills (plain labels, no tech stack)
//   image    optional. { src, alt }. Put the file in public/images/services/ and
//            use '/images/services/<file>'. Leave it out and the text takes the
//            full card width. Use alt: '' if the picture is purely decorative.
//   related  optional. { href }. Shows one "See related work" link.
//            Case study pages live at /work/<slug>.

export const services = {
  label: '2 fathoms',
  heading: 'Services',
  intro:
    'We design and build software for businesses and startups, from the first version to the live product.',
}

export const serviceList = [
  {
    title: 'Full-Stack Web Development',
    description:
      'Websites and web apps built end to end, from the screen your customers see to the system behind it.',
    pills: [
      'Web App Development',
      'Backend & API Development',
      'Admin Dashboards',
      'Responsive Interfaces',
    ],
    // image: { src: '/images/services/full-stack.png', alt: '' },
  },
  {
    title: 'Custom Software & SaaS',
    description:
      'Management systems and software products built around how your business actually works.',
    pills: [
      'Management Systems',
      'SaaS Product Development',
      'MVP Development',
      'Payments & Integrations',
    ],
    // image: { src: '/images/services/custom-software.png', alt: '' },
    related: { href: '/work/restaurant-management-system' },
  },
  {
    title: 'AI & Machine Learning',
    description: 'Models and AI features built into real products, not just demos.',
    pills: ['Machine Learning Models', 'AI Assistants', 'AI Integration', 'Image & Text Analysis'],
    // image: { src: '/images/services/ai-ml.png', alt: '' },
  },
  {
    title: 'AI Agents & Automation',
    description:
      'Software that does repetitive work for your team, so they can focus on the real job.',
    pills: [
      'AI Agent Development',
      'Workflow Automation',
      'Email & Reporting Automation',
      'App Integrations',
    ],
    // image: { src: '/images/services/ai-agents.png', alt: '' },
  },
]
