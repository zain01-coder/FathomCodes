// @ts-check
// FitCore: Gym Membership System. Filled from the case study write-up.
// Fields still empty ('') show their default [placeholder] on the page.
// Images go in public/images/case-studies/gym-management-system/. See schema.js for the shape.
//
// OPEN ITEMS (not shown on the page; notes from the write-up):
// - details.type: FILL IN: our own product or a client project? The frontend spec describes it as a
//   portfolio project, so this may be a product we built to show our work.
// - details.role: CONFIRM: also design and hosting?
// - details.timeline: FILL IN: start date, end date, total weeks.
// - overview.audience: FILL IN: the real gym or client, if there is one, and how many people use it.
// - problem.text: CONFIRM: check this matches the real story behind the project.
// - screens: CONFIRM: the "mobile" or "desktop" tags are a suggestion from the code. Pick the view
//   that looks best. Take the screenshots with the seeded demo data (`npm run seed` in the server
//   folder creates demo accounts).
// - architecture.text: CONFIRM: where it is hosted. The code mentions Render, Railway and Vercel
//   only in a comment. No Docker files exist.

/** @type {import('./schema.js').CaseStudy} */
export default {
  slug: 'gym-management-system',
  name: 'FitCore',
  summary:
    'A gym management system for sign-ups, online membership payments, QR check-ins, trainers and reports.',

  seo: { title: '', description: '' },

  details: {
    type: '', // FILL IN, see open items
    role: 'Built the full system: the server, the database, the website and the Stripe payment setup.', // CONFIRM, see open items
    timeline: '', // FILL IN, see open items
  },

  stack: [
    {
      layer: 'Frontend',
      items: [
        'React 18',
        'Vite',
        'Tailwind CSS',
        'React Router',
        'TanStack React Query',
        'React Hook Form',
        'Recharts (charts)',
        'html5-qrcode (QR scanning)',
        'Motion (animation)',
      ],
    },
    { layer: 'Backend', items: ['Node.js', 'Express'] },
    { layer: 'Database', items: ['MongoDB (through Mongoose)'] },
    {
      layer: 'Outside services',
      items: [
        'Stripe (payments and refunds)',
        'Cloudinary (profile photos)',
        'SMTP email through Nodemailer (verification and password reset emails)',
      ],
    },
    {
      layer: 'Security tools',
      items: ['JSON Web Tokens', 'bcrypt', 'Helmet', 'express-rate-limit'],
    },
  ],

  // The existing Work image, as VESPER does.
  hero: {
    device: 'laptop',
    src: '/images/work/gym.png',
    alt: 'FitCore, a gym membership site: the headline "Count every visit." above a barbell loaded with 30, 90 and 365 day plates, with Get started and Login buttons.',
    width: 1127,
    height: 697,
  },

  overview: {
    text: `FitCore is a web app that runs the day-to-day work of a gym. Members sign up, buy a membership online, and get a personal QR code. The front desk scans that code when they arrive. Trainers see their own members and leave notes. The owner sees payments, attendance and reports in one place.`,
    // The write-up's FILL IN (real gym or client, number of users) is left off, see open items.
    audience: `Three kinds of people use it: gym members, trainers, and the gym owner or front-desk staff (the admin). Each one logs in and sees only the screens that belong to their job.`,
  },

  problem: {
    text: `Many small gyms track members on paper or in spreadsheets. Renewals get missed, payments are chased by hand, and nobody knows which members stopped coming or when the gym is busiest. Trainers have no shared place to keep notes on the people they coach.`,
    points: [
      'Expired members kept walking in unnoticed.',
      'Payments were chased by hand, with no proof of who paid.',
      `Trainers had nowhere to record members' goals and injuries.`,
    ],
  },

  modules: [
    {
      title: 'Memberships and plans',
      text: `The admin creates plans with a name, price and length in days. Members pick a plan and pay online. The admin can also add a membership by hand, cancel one, or see which memberships are about to run out. If a member renews early, the new period starts when the old one ends, so they lose no days.`,
      // Screenshot: member-plans-mobile.png (Where a member picks a plan and goes to payment.)
      image: {
        device: 'phone',
        src: '/images/case-studies/gym-management-system/member-plans-mobile.webp',
        alt: `FitCore member plans page on a phone: the heading "Choose your plan" above Monthly, $25.00 for 1 month, with a Choose plan button, and a Quarterly plan at $65.00 for 3 months below.`,
        width: 1170,
        height: 2532,
      },
    },
    {
      title: 'Online payments with refunds',
      text: `Members pay through Stripe Checkout. The membership turns on only after Stripe confirms the payment, so nobody gets access without paying. The admin sees every payment, filters by status, and can refund a Stripe payment in full. A refund also ends the membership it paid for.`,
      // Screenshot: admin-payments-desktop.png (Every payment with its status and a refund option.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/gym-management-system/admin-payments-desktop.png',
        alt: 'FitCore admin payments page: totals for paid, pending, failed and refunded payments above a table of two payments from Sara Member, one failed and one paid with a Refund button.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'QR check-in and attendance',
      text: `Each member has a personal QR code. The admin scans it on a front-desk device, or checks a member in by hand. A member without an active plan is turned away, and a member can only check in once per day. The admin can undo a mistaken check-in. Members see their own history and visit streak.`,
      // Screenshot: admin-check-in-desktop.png (The front-desk screen that scans a member's QR code.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/gym-management-system/admin-check-in-desktop.png',
        alt: 'FitCore admin check-in page: a Scan QR panel with a Start camera button and a token field, beside a Manual check-in panel with a member search box.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Trainers and member notes',
      text: `The admin adds trainers and assigns members to them. A trainer sees only their own members and the last 30 days of their attendance. Trainers and admins can write notes about a member (progress, goals, injuries), and the member can read them.`,
      // Screenshot: trainer-member-detail-desktop.png (A trainer's view of one member with notes.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/gym-management-system/trainer-member-detail-desktop.png',
        alt: 'FitCore trainer view of one member, Sara Member: an active Monthly membership with 25 days left, recent check-ins, and a notes panel with two trainer notes about an injury and a goal.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Dashboards and reports',
      text: `The admin has a dashboard and a reports page with a revenue chart, an attendance trend, a peak-hours chart and a list of expiring memberships. Time ranges can be switched, and the revenue data can be downloaded as a CSV file. Trainers and members each get their own simpler dashboard.`,
      // Screenshot: admin-reports-desktop.png (Charts for revenue, attendance and peak hours, plus expiring memberships.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/gym-management-system/admin-reports-desktop.png',
        alt: `FitCore admin reports page titled "The numbers": a revenue by month bar chart with range buttons and an Export CSV button, four total tiles below it, and the start of the attendance trend chart.`,
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Accounts and security',
      text: `Visitors sign up themselves, confirm their email, and can reset a forgotten password. Everyone can edit their profile and upload a photo.`,
    },
  ],

  // This Screens section is hidden (see `hide` below): the screenshots now sit beside the text in
  // "What we built" (one per module, the last module has none). Kept here for the unplaced ones:
  // landing-desktop.png, admin-dashboard-desktop.png, admin-members-desktop.png,
  // member-qr-mobile.png, member-dashboard-mobile.png.
  // Put each file in public/images/case-studies/gym-management-system/ and then set
  // src: '/images/case-studies/gym-management-system/<filename>', alt, and the real width and height.
  // Device: laptop = desktop shot, phone = mobile shot (see open items).
  screens: [
    {
      // 1 Landing page. File: landing-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'The public home page that explains the product and pricing.',
    },
    {
      // 2 Admin dashboard. File: admin-dashboard-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: `The owner's daily view of members, money and visits.`,
    },
    {
      // 3 Admin reports. File: admin-reports-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Charts for revenue, attendance and peak hours, plus expiring memberships.',
    },
    {
      // 4 Admin members list. File: admin-members-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Search and manage every member in one table.',
    },
    {
      // 5 Admin check-in (desktop or tablet). File: admin-check-in-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: `The front-desk screen that scans a member's QR code.`,
    },
    {
      // 6 Admin payments. File: admin-payments-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Every payment with its status and a refund option.',
    },
    {
      // 7 Member plans. File: member-plans-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'Where a member picks a plan and goes to payment.',
    },
    {
      // 8 Member QR code. File: member-qr-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'The personal QR code a member shows at the door.',
    },
    {
      // 9 Member dashboard. File: member-dashboard-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'Membership status, attendance streak and trainer info.',
    },
    {
      // 10 Trainer's member detail. File: trainer-member-detail-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: `A trainer's view of one member with notes.`,
    },
  ],

  roles: [
    {
      name: 'Member',
      summary: '',
      can: [
        'Signs up on the public site (public signup only ever creates members).',
        'Buys a plan through Stripe and sees their own payment history.',
        'Views their own membership, cancels it, sees their assigned trainer, QR code, attendance, stats and trainer notes.',
        'Edits their own profile and photo.',
      ],
    },
    {
      name: 'Trainer',
      summary: '',
      can: [
        'Created by an admin (not through public signup).',
        'Sees only the members assigned to them, and the last 30 days of their attendance.',
        'Reads, adds and deletes their own notes about those members.',
        `Has a dashboard summary. Cannot see payments, plans or other trainers' members.`,
      ],
    },
    {
      name: 'Admin',
      summary: '',
      can: [
        'Manages members: create, edit, activate or deactivate, delete, assign a trainer, add or cancel a membership.',
        'Manages trainers and plans.',
        'Sees all payments and issues refunds.',
        'Checks members in by QR or by hand, views the attendance log, and removes mistaken check-ins.',
        'Sees the dashboard and all reports. Can read and delete any note.',
      ],
    },
  ],

  architecture: {
    text: `The website is a React app that runs in the browser. It talks to a Node.js and Express server through a JSON API. The server keeps all data in MongoDB. When a member pays, the server sends them to Stripe's hosted payment page. Stripe then tells the server the result, and only then does the membership turn on. Profile photos are stored on Cloudinary, and emails (verification and password reset) go out through an email provider. In development, emails are printed to the server log instead.`,
    // Diagram: the 2x export (3200 x 2000) of the 1600 x 1000 design, for sharp display on retina screens.
    diagram: {
      src: '/images/case-studies/gym-management-system/architecture.png',
      alt: 'FitCore architecture diagram: the React app in the browser sends JSON over HTTPS to the Express API server, which connects to MongoDB, Stripe, Cloudinary and email (SMTP). Stripe sends a "payment done" webhook back to the server, which turns the membership on.',
      width: 3200,
      height: 2000,
    },
    // Architecture, as text (source for the diagram above; not shown on the page):
    //
    // [Browser: React app]
    //    - Member screens / Trainer screens / Admin screens
    //    - Sends a login token with every request
    //         |
    //         v  (JSON over HTTPS)
    // [Express API server]
    //    - Checks login token, then checks role
    //    - 9 resource groups: auth, members, trainers, plans, payments,
    //      attendance, dashboard, me (member self-service), notes
    //         |                |                 |                 |
    //         v                v                 v                 v
    //  [MongoDB]          [Stripe]          [Cloudinary]      [Email (SMTP)]
    //  users, plans,      Checkout page,    profile photos    verify email,
    //  memberships,       refunds                             reset password
    //  payments,
    //  attendance,
    //  notes
    //         ^
    //         |
    //  Stripe --(webhook: "payment done")--> Express API --> turns membership on
  },

  // The write-up notes that all numbers are counted from the code.
  stats: [
    { value: '3', label: 'user roles (member, trainer, admin).' },
    {
      value: '6',
      label: 'database collections (users, plans, memberships, payments, attendance, notes).',
    },
    {
      value: '57',
      label: 'API endpoints: 55 in the 9 route groups, plus the Stripe webhook and a health check.',
    },
    {
      value: '28',
      label:
        'page components in the website (landing, login, 5 account/email pages, 6 member pages, 4 trainer pages, 9 admin pages, profile, and a not-found page).',
    },
  ],

  challenges: [
    {
      title: 'Making sure nobody gets a membership without paying',
      problem: `If the website told the server "I paid", a member could fake it.`,
      decision: `The website never activates a membership. Only Stripe's own signed message to the server does. The server checks the signature before it trusts it. If Stripe sends the same message twice, nothing is applied twice. Payment status has to come from the payment company, not from the person paying.`,
    },
    {
      title: 'One check-in per member per day',
      problem: `Two quick scans at the desk could record the same visit twice.`,
      decision: `The database itself refuses a second check-in for the same member and day. "Day" follows the gym's own time zone, set in a setting, not the server's clock. A rule stored in the database holds even when two requests arrive at the same moment, and visits near midnight land on the right day.`,
    },
    {
      title: 'Role checks on the server, and trainers see only their own members',
      problem: `Hiding a button in the screen does not stop someone from calling the server directly.`,
      decision: `Every route checks the login token and then the role. A trainer asking for a member who is not theirs gets "not found", the same as for a member that does not exist. Changing a password also logs out other devices, and deactivated accounts are blocked. The server is the only place that can be trusted, and it should not reveal which members exist.`,
    },
    {
      title: 'Keeping accounts and data safe',
      problem: `Sign-up, login and email forms are common targets for guessing and spam.`,
      decision: `Passwords are stored hashed. Email and reset links use one-time tokens, and only a hash of each token is saved, with an expiry (24 hours for email confirmation, 1 hour for password reset). Failed logins, sign-ups and email requests are rate limited. Inputs are forced to plain text before database queries, and photo uploads are limited to JPG, PNG or WebP files under 2 MB. A leaked database should not expose passwords or working links, and the public forms should not be easy to abuse.`,
    },
  ],

  headings: {},
  hide: ['screens'],
}
