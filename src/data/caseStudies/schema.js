// @ts-check
// The shape of one case study data file. Types only: nothing here renders.
//
// Rules the page follows:
// - An empty string or empty list shows the default placeholder from
//   defaults.js. Placeholders are always in [square brackets] and render in
//   muted text with a data-placeholder attribute, so they are easy to find
//   (search the code for "[" or the page for [data-placeholder]).
// - Any text you write in [brackets] is also treated as a placeholder.
// - To leave a whole section out (for example Screens and User roles on a
//   deep learning project), add its key to `hide`.
// - Standard structure for every case study: screenshots sit beside the text in
//   "What we built" (one `image` per module; the last module may have none), and
//   the separate Screens section is left out (`hide: ['screens']`, also the
//   default when `hide` is missing). Keep `screens` only as a list of unplaced shots.
// - An image with an empty `src` shows its frame with "Screenshot coming soon".

/**
 * @typedef {'laptop' | 'phone'} Device
 *   laptop: desktop screenshots (16:10 screen). phone: mobile screenshots (9:19.5 screen).
 */

/**
 * @typedef {object} Shot
 * @property {Device} device
 * @property {string} src     Path under public/, e.g. '/images/case-studies/<slug>/orders.png'. '' = coming soon.
 * @property {string} alt     What the screenshot shows, for screen readers. Required when src is set.
 * @property {number} width   The image file's real pixel width.
 * @property {number} height  The image file's real pixel height.
 */

/**
 * @typedef {object} Module
 * @property {string} title
 * @property {string} text
 * @property {Shot} [image]   Optional. Leave the key out for a text-only module.
 */

/**
 * @typedef {object} Screen
 * @property {Shot} image
 * @property {string} caption
 */

/**
 * @typedef {object} Role
 * @property {string} name      e.g. Admin, Manager, Staff, Customer
 * @property {string} summary   One line on who this is. Optional ('' hides it).
 * @property {string[]} can     What this role can do, one item per line.
 */

/**
 * @typedef {object} StackLayer
 * @property {string} layer     e.g. Backend, Frontend, Database, Deployment
 * @property {string[]} items   e.g. ['Django REST Framework']
 */

/**
 * @typedef {object} Stat
 * @property {string} value     e.g. '1,200'. Only real, measured numbers.
 * @property {string} label     e.g. 'orders per week'
 */

/**
 * @typedef {object} Challenge
 * @property {string} title
 * @property {string} problem
 * @property {string} decision
 */

/**
 * @typedef {'hero' | 'overview' | 'problem' | 'built' | 'screens' | 'roles' | 'architecture' | 'numbers' | 'challenges'} SectionKey
 */

/**
 * @typedef {object} CaseStudy
 * @property {string} slug        URL: /work/<slug>. Must match the slug in data/projects.js.
 * @property {string} name        Project name (page heading).
 * @property {string} summary     One line under the name.
 * @property {{ title: string, description: string }} seo
 *   Browser tab title and meta description. '' falls back to the name and summary.
 * @property {{ type: string, role: string, timeline: string }} details
 *   type: 'Our product' or 'Client project'.
 * @property {StackLayer[]} stack Used for the header tags and beside the diagram.
 * @property {Shot} hero          Main screenshot under the header.
 * @property {{ text: string, audience: string }} overview
 * @property {{ text: string, points: string[] }} problem
 * @property {Module[]} modules   4 to 6.
 * @property {Screen[]} screens  Not shown by default (see `hide`); put screenshots on `modules[].image` instead.
 * @property {Role[]} roles
 * @property {{ text: string, diagram: { src: string, alt: string, width: number, height: number } }} architecture
 * @property {Stat[]} stats       3 or 4.
 * @property {Challenge[]} challenges 2 to 4.
 * @property {Partial<Record<SectionKey, string>>} headings Optional heading overrides, e.g. { built: 'Model and pipeline' }.
 * @property {SectionKey[]} hide  Sections to leave out. Defaults to ['screens'] when missing.
 */

export {}
