// @ts-check
// Dental AI Receptionist & Clinic Management System (demo clinic: Bright Smile Dental).
// Filled from the case study write-up. Fields still empty ('') show their default
// [placeholder] on the page. Images go in public/images/case-studies/dental-system/.
// See schema.js for the shape.
//
// OPEN ITEMS (not shown on the page; notes from the write-up):
// - details.role: FILL IN: e.g. design, build, deployment. The code does not say which parts you did.
// - details.timeline: FILL IN.
// - stack (Hosting setup): CONFIRM: that the demo runs on Vercel. Only a Vercel config file was found.
// - problem.text: CONFIRM: the last sentence is a general industry picture, not drawn from the code.
// - problem.points: taken from problem.text, so they carry the same CONFIRM (general industry picture).
// - modules[3] (Admin dashboard): CONFIRM: check what the data export contains.
// - screens #3: CONFIRM: that the chat widget looks right on mobile.
// - architecture.text: CONFIRM: that "anyone can use the assistant, no login check" is intended.
// - challenges[3]: CONFIRM: check the 15 minute reset code expiry in the code.
// - Screenshots: use clearly fake sample data (made-up names, emails, phone numbers). No real people.

/** @type {import('./schema.js').CaseStudy} */
export default {
  slug: 'dental-system',
  name: 'Dental AI Receptionist & Clinic Management System',
  summary:
    `A dental clinic website with online booking, an admin dashboard and an AI receptionist that answers from the clinic's own information.`,

  seo: { title: '', description: '' },

  details: {
    type: 'Our product (demo project)',
    role: '', // FILL IN, see open items
    timeline: '', // FILL IN, see open items
  },

  stack: [
    { layer: 'Frontend', items: ['React', 'Vite', 'React Router', 'Axios'] },
    { layer: 'Backend', items: ['Python', 'FastAPI'] },
    { layer: 'Database', items: ['MongoDB (Atlas), used through the Motor driver'] },
    {
      layer: 'AI model',
      items: ['openai/gpt-oss-20b, called through the Groq API (using the OpenAI Python client)'],
    },
    { layer: 'Login and passwords', items: ['JWT tokens (python-jose)', 'bcrypt password hashing'] },
    { layer: 'Email', items: ['SMTP (set up for Gmail in the example settings)'] },
    {
      layer: 'Hosting setup',
      // CONFIRM: that this is where the demo runs, see open items
      items: [
        'A Vercel config file is in the project (static frontend plus the API as a serverless function)',
      ],
    },
    {
      layer: 'Not used',
      items: ['No vector database, no embeddings and no RAG library were found. See section 06.'],
    },
  ],

  // The Work section image, as the other case studies do.
  hero: {
    device: 'laptop',
    src: '/images/work/dental.png',
    alt: 'Bright Smile Dental, a dental clinic site: the headline "Your Smile Deserves the Best Care." beside a photo of a dentist and a smiling patient in a treatment chair, with Book Appointment and Ask AI Receptionist buttons.',
    width: 1280,
    height: 800,
  },

  overview: {
    text: `This is a demo system for dental clinics. It puts a public clinic website, online appointment requests, an admin dashboard and an AI receptionist in one place. The demo uses a made-up clinic called Bright Smile Dental, with three dentists and seven services. Patients can ask the AI assistant about prices, opening hours, dentists, insurance and how to book. The assistant answers only from the clinic's own information. It does not give medical advice, and it never confirms a booking. Staff do that.`,
    audience: `It is built for dental clinics that want appointments, clinic information and a front-desk assistant in one tool.`,
  },

  problem: {
    text: `Small dental clinics often handle bookings by phone and email. Front-desk staff spend time answering the same questions about prices, hours and insurance. Double bookings and missed follow-ups are easy to make when everything is tracked by hand. Patients also tend to call outside opening hours and cannot get an answer.`,
    // Points are taken from problem.text above. The industry picture there is still marked CONFIRM.
    points: [
      'Front-desk staff kept answering the same questions about prices, hours and insurance.',
      'Double bookings and missed follow-ups were easy to make by hand.',
      'Patients called outside opening hours and got no answer.',
    ],
  },

  // Screenshots: all six modules have one. Unplaced: assistant-chat-mobile.png (a phone shot of the assistant).
  modules: [
    {
      title: 'Online appointment requests',
      text: `A patient picks a service, a dentist (or "Any Available Doctor"), a date and a time slot. The system works out the visit length from the service, from 30 to 90 minutes. It only accepts dates from today up to 90 days ahead. Each request starts as "pending".`,
      // Screenshot: booking-slots-desktop.png
      image: {
        device: 'laptop',
        src: '/images/case-studies/dental-system/booking-slots-desktop.png',
        alt: 'Bright Smile Dental "Book an Appointment" window, step 2 of 3: a General Checkup with Dr. Sarah Jenkins, a date picker and a grid of available and reserved time slots, with Morning and Afternoon filters.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Booking clash check',
      text: `Before saving a request, the system looks for pending or confirmed visits at the same date and time for that dentist. If the slot is taken, the patient is told to pick another time. The patient screen can also load the free and booked slots for a day.`,
      // Screenshot: booking-slots-mobile.png
      image: {
        device: 'phone',
        src: '/images/case-studies/dental-system/booking-slots-mobile.png',
        alt: 'Bright Smile Dental "Book an Appointment" window on a phone, step 2 of 3: a General Checkup with Dr. Sarah Jenkins, a date picker, and a grid of available and reserved time slots with 11:15 AM selected.',
        width: 1170,
        height: 2532,
      },
    },
    {
      title: 'Admin dashboard',
      text: `Staff see all requests and can filter by status and search by name, email or phone. They can confirm, decline or complete a visit, and confirm several at once. The dashboard also has tabs for services, analytics and activity. It can export data. Admins can edit service prices and add staff or admin accounts.`,
      // Screenshot: admin-appointments-desktop.png
      image: {
        device: 'laptop',
        src: '/images/case-studies/dental-system/admin-appointments-desktop.png',
        alt: 'Bright Smile Dental clinic administration page: counts of pending and confirmed requests, realized value, an appointment status bar, and a table of incoming patient requests with Accept Request and Decline buttons.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Patient accounts and emails',
      text: `Patients register, log in and see their own requests and their status in a patient dashboard. A "forgot password" flow sends a 6-digit code by email. The clinic gets an email when a new request comes in. The patient gets an email when a visit is confirmed or cancelled.`,
      // Screenshot: patient-dashboard-desktop.png
      image: {
        device: 'laptop',
        src: '/images/case-studies/dental-system/patient-dashboard-desktop.png',
        alt: 'Bright Smile Dental patient portal for Olivia Bennett: totals for requests, confirmed visits and pending verification, a table of her appointment requests with their statuses, and a profile card.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Clinic information the assistant uses',
      text: `Services, prices, opening hours, policies and FAQs are stored in the database, seeded from four JSON files in the project. An admin can change prices and hours, and the assistant uses the new values on its next answer. It does not need a restart.`,
      // Screenshot: admin-services-desktop.png
      image: {
        device: 'laptop',
        src: '/images/case-studies/dental-system/admin-services-desktop.png',
        alt: 'Bright Smile Dental clinic administration, Dental Services and Dynamic Pricing tab: a table of services with descriptions, editable prices and an Active status.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'AI receptionist (RAG-style assistant)',
      text: `A chat widget on the public site. It answers questions about services, prices, hours, dentists, insurance and booking, using only the clinic's stored information. It has fixed rules: no diagnosis, no medicine advice, no invented prices, no confirming appointments, and no asking for medical history. When it does not know, it says so and gives the clinic's phone and email.`,
      // Screenshot: assistant-chat-desktop.png
      image: {
        device: 'laptop',
        src: '/images/case-studies/dental-system/assistant-chat-desktop.webp',
        alt: 'Bright Smile Dental home page with the AI receptionist chat open: a greeting, suggested questions, and an answer to "How much is a professional teeth cleaning?" giving the price as $200.',
        width: 1440,
        height: 900,
      },
    },
  ],

  // This Screens section is hidden (see `hide` below), as in the other case studies.
  // Put each file in public/images/case-studies/dental-system/ and then set
  // src: '/images/case-studies/dental-system/<filename>', alt, and the real width and height.
  // Several of these can go on the module images above instead.
  screens: [
    {
      // 1 File: home-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Home page with the AI showcase.',
    },
    {
      // 2 File: assistant-chat-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'AI assistant chat window open, with a price or opening-hours question answered.',
    },
    {
      // 3 File: assistant-chat-mobile.png (CONFIRM: that the widget looks right on mobile)
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'AI assistant chat on a phone screen.',
    },
    {
      // 4 File: booking-slots-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Booking window: dentist picker and time slots.',
    },
    {
      // 5 File: booking-slots-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'Booking window on a phone.',
    },
    {
      // 6 File: patient-dashboard-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Patient dashboard with a few sample requests and their statuses.',
    },
    {
      // 7 File: admin-appointments-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Admin dashboard, appointment requests list with filters.',
    },
    {
      // 8 File: admin-services-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Admin services tab, editing a price.',
    },
    {
      // 9 File: admin-analytics-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Admin analytics tab.',
    },
    {
      // 10 File: login-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Login page.',
    },
  ],

  roles: [
    {
      name: 'Visitor (not logged in)',
      summary: '',
      can: [
        'Browse the public pages, chat with the AI assistant, see services, hours and dentists, check free time slots, and submit an appointment request.',
      ],
    },
    {
      name: 'Patient',
      summary: '',
      can: [
        'Everything a visitor can do, plus see their own appointment requests.',
        'The code checks that a patient can only open an appointment that matches their own email.',
      ],
    },
    {
      name: 'Staff',
      summary: '',
      can: [
        'See all appointments, filter them by status or date, and change an appointment\'s status (confirm, cancel and so on).',
        'Staff cannot edit prices or hours. Those routes are admin only.',
      ],
    },
    {
      name: 'Admin',
      summary: '',
      can: [
        'Everything staff can do, plus delete appointments, edit services and prices, edit opening hours, and create staff and admin accounts from the dashboard.',
      ],
    },
  ],

  architecture: {
    text: `The patient-facing site and the dashboards are a React app. It talks to a Python FastAPI backend. The backend stores users, appointments and clinic information in MongoDB. It sends emails through an SMTP mail account. For the chat, the backend loads the clinic information from the database, puts it into the instructions it sends to the AI model, and returns the model's answer. One thing to be clear about: this is a simple form of RAG, not a full one. The code does not split documents into pieces, create embeddings or search a vector database. It sends the whole clinic information set to the model with every question. This works because the information is small (seven services, six FAQs, policies, hours). Who can use the assistant: anyone. The chat route has no login check. When it does not know: the instructions tell the model to say so and offer human help with the clinic phone and email.`,
    // Diagram: 3200 x 2000 export (2x of a 1600 x 1000 design), for sharp display on retina screens.
    diagram: {
      src: '/images/case-studies/dental-system/architecture.png',
      alt: 'Dental clinic system architecture diagram: the React app in the browser sends HTTPS JSON requests to the FastAPI server, which reads and writes a MongoDB database, reads a clinic knowledge record on every chat, sends a prompt to a language model and gets a reply, and sends email over SMTP.',
      width: 3200,
      height: 2000,
    },
    // Architecture, as text (source for the diagram; not shown on the page):
    //
    // Browser (React app)
    //   |-- Public pages, booking window, patient dashboard, admin dashboard, chat widget
    //   |
    //   v  HTTPS calls (token in header after login)
    // FastAPI backend
    //   |-- Auth routes: register, login, forgot/reset password
    //   |-- Appointment routes: slots, create, list, change status
    //   |-- Clinic routes: services, prices, hours
    //   |-- Chat route: /api/chat
    //   |
    //   |--> MongoDB: users, appointments, clinic_configs
    //   |--> SMTP mail account: admin alerts, patient confirmation and cancellation, reset codes
    //   |--> Groq API: model openai/gpt-oss-20b
    //
    // Assistant flow:
    // 1. Visitor types a question in the chat widget.
    // 2. The widget sends the question and the last messages to /api/chat.
    // 3. The backend reads the clinic information from MongoDB
    //    (profile, hours, active services and prices, policies, FAQs).
    //    If the database is down it reads the same information from local JSON files.
    // 4. The backend writes it all into the model instructions, with the rules
    //    ("use only this information", "do not diagnose", "do not confirm bookings").
    // 5. The model writes a reply from that information (the last 10 messages are included for context).
    // 6. The reply is shown in the chat.
    //    If the model call fails or returns nothing, the backend sends a pre-written answer
    //    for prices, hours, dentists, insurance, booking or location, or a general welcome message.
  },

  stats: [
    {
      value: '25',
      label:
        'API endpoints in the backend (10 appointments, 6 login and account, 6 clinic settings, 3 general including chat and health check).',
    },
    { value: '3', label: 'user roles defined in the code (patient, staff, admin).' },
    {
      value: '3',
      label: 'database collections in use (users, appointments, clinic_configs).',
    },
    {
      value: '9',
      label:
        'screens in the frontend app (home, about, services, contact, login, register, forgot password, patient dashboard, admin dashboard).',
    },
  ],

  challenges: [
    {
      title: `Keeping the assistant on the clinic's own information`,
      problem: `An AI model can make up prices or give health advice.`,
      decision: `We chose to give it the clinic's real data on every question and add strict rules against inventing details, diagnosing, or confirming bookings. We chose this over a search system because the clinic's data is small, and it keeps the setup simple.`,
    },
    {
      title: 'Price changes show up in the assistant at once',
      problem: `If prices live inside the AI's instructions, someone has to edit code to change them.`,
      decision: `We chose to store prices and hours in the database and rebuild the instructions on every question. An admin edit is picked up on the next answer, with no restart. The same data feeds the website's service list.`,
    },
    {
      title: 'Avoiding double bookings',
      problem: `Two patients could request the same time with the same dentist.`,
      decision: `We chose to check the database for pending or confirmed visits at that date and time before saving, and to reject a clash with a "conflict" error. A request for "Any Available Doctor" counts against every dentist's slots.`,
    },
    {
      title: 'Checking roles on the server',
      problem: `Hiding buttons in the interface does not stop someone from calling the API directly.`,
      decision: `We chose to check the login token and role inside each protected route. The routes for status changes, listing all appointments and deleting return a "forbidden" error to the wrong role. Passwords are stored as bcrypt hashes. The reset code expires after 15 minutes.`,
    },
  ],

  headings: {},
  // Screens is hidden: screenshots sit beside each module in "What we built" (module `image`).
  hide: ['screens'],
}
