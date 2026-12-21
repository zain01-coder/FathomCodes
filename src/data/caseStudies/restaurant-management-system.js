// @ts-check
// VESPER: Restaurant Management System. Filled from the case study write-up.
// Fields still empty ('') show their default [placeholder] on the page.
// Images go in public/images/case-studies/restaurant-management-system/. See schema.js for the shape.
//
// OPEN ITEMS (not shown on the page; notes from the write-up):
// - details.role: FILL IN: e.g. design, backend, frontend, deployment. State who did what.
// - details.timeline: FILL IN: start and end dates, or total weeks.
// - problem.text: CONFIRM (the problem paragraph).
// - screens: CONFIRM: the kitchen board and admin screens are the main staff screens. The code has
//   no separate mobile layout work noted for them beyond normal responsive styling. Desktop shots
//   are the safe choice.
// - roles, Manager: CONFIRM whether it is intended that the server lets managers use the
//   reservation and table endpoints, though the screens do not link to them.
// - architecture.text: FILL IN: where it is actually hosted, and the live URL if any.
// - challenges, 4: the write-up's sentence about where the refresh token is stored is left off the
//   page on purpose. CONFIRM whether to mention this publicly.

/** @type {import('./schema.js').CaseStudy} */
export default {
  slug: 'restaurant-management-system',
  name: 'VESPER',
  summary:
    'A restaurant system with a customer ordering site, a kitchen board and a staff dashboard in one place.',

  seo: {
    title: '',
    description: '',
  },

  details: {
    type: 'Our product (demo project)',
    role: '', // FILL IN, see open items
    timeline: '', // FILL IN, see open items
  },

  stack: [
    {
      layer: 'Backend',
      items: ['Python', 'Django 6.1', 'Django REST Framework', 'SimpleJWT (token login)'],
    },
    { layer: 'Database', items: ['PostgreSQL (production settings point to Neon; see section 06)'] },
    {
      layer: 'Frontend',
      items: [
        'React 19',
        'React Router',
        'Vite',
        'Tailwind CSS 4',
        'Motion (animation library)',
        'plain JavaScript',
      ],
    },
    {
      layer: 'Services',
      items: ['Cloudinary (menu photos)', 'Brevo (email, via django-anymail)'],
    },
    { layer: 'Server tools', items: ['Gunicorn', 'WhiteNoise (static files)'] },
    { layer: 'Fonts', items: ['Gloock', 'Hanken Grotesk'] },
  ],

  hero: {
    device: 'laptop',
    src: '/images/work/vesper.webp',
    alt: 'Vesper, a restaurant site built on the platform: the homepage headline "Dinner starts when the light goes." beside a photo of grilled chicken.',
    width: 1087,
    height: 678,
  },

  overview: {
    text: `VESPER is a demo restaurant system we built to show what we can make for restaurants. It is not a live system for a real restaurant, and it has no real customers or orders. It has two sides. The public website lets guests browse the menu, order food for delivery, takeaway or dine-in, track their order, and book a table. The management side lets staff run the restaurant day to day.`,
    audience: `It is built for restaurants that want one place for the menu, orders, table bookings and staff, instead of separate tools. A guest, a cook, a manager and an owner each see only the screens that fit their job.`,
  },

  problem: {
    text: `Many restaurants run orders, bookings and menu changes in different places: phone calls, messages, paper tickets and spreadsheets. Orders get lost or mixed up. Kitchen staff do not know what is new or late. Table bookings clash. Owners find it hard to see what sells and what gets cancelled.`,
    points: [
      'Order totals were worked out by hand and could be wrong.',
      'Kitchen staff could not tell which orders were new or running late.',
      'Two guests could be booked into the same table at once.',
    ],
  },

  // Screenshots sit beside the module text (one per module). The last module has none.
  modules: [
    {
      title: 'Online menu and ordering',
      text: `Customers browse a menu with categories, photos and dietary tags such as vegetarian or spicy. They add items to a cart and check out for delivery, takeaway or dine-in. The price, delivery fee and tax are always worked out by the server, so a customer cannot change them. Payment is cash on delivery only. No card payment exists in the code.`,
      // Screenshot: menu-mobile.png (The full menu by category, with photos, dietary tags and an add-to-cart button.)
      image: {
        device: 'phone',
        src: '/images/case-studies/restaurant-management-system/menu-mobile.webp',
        alt: 'Vesper menu page on a phone: the heading "Menu", category filters for All, Karahi, Grill and Burgers, and a Chicken Karahi dish with a photo, the price Rs 1,650 and Spicy and Dairy tags.',
        width: 1170,
        height: 2532,
      },
    },
    {
      title: 'Order tracking and the kitchen board',
      text: `After ordering, a customer sees a live timeline of their order. The page checks for updates every 5 seconds. The kitchen has its own board with the active orders and a "late" flag when an order takes longer than the restaurant's target time. The kitchen board shows no prices and no customer details.`,
      // Screenshot: kitchen-board-desktop.png (Live columns of orders for the cooks, with late orders flagged.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/restaurant-management-system/kitchen-board-desktop.png',
        alt: 'Vesper kitchen board: tiles for active orders, oldest waiting, late orders and target preparation, above New, Preparing and Ready columns of order cards, with one order flagged as late and no prices shown.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Table reservations',
      text: `Customers pick a date and party size and see the times that are free. Staff can see each day's bookings, add a booking made by phone, move a booking to another table, and manage the tables. The system will not let two active bookings take the same table at overlapping times.`,
      // Screenshot: reservation-desktop.png (Choosing a date, party size and an available time slot.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/restaurant-management-system/reservation-desktop.png',
        alt: 'Vesper table booking, step 3 of 4, "Pick a time": Saturday 26 December 2026 for 4 guests, with available start times from 5:00 pm to 9:30 pm.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Menu and order management for staff',
      text: `Managers and admins can add and edit dishes, upload photos, mark items as sold out, and change the order of categories and items. They can also see all orders, filter them, and move or cancel them. Cancelling needs a reason.`,
      // Screenshot: menu-editor-desktop.png (Editing a dish: price, photo, availability and tags.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/restaurant-management-system/menu-editor-desktop.png',
        alt: 'Vesper staff Edit item page for Chicken Karahi: name, description, price, category, dietary tag checkboxes, an Available to order checkbox, and the item photo with upload and Save item buttons.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Dashboard and reports',
      text: `The dashboard shows today's activity and refreshes about every 30 seconds while the tab is open. The reports page covers sales over time, top items, breakdowns, cancellations and preparation times. Orders can be exported as a CSV file.`,
      // Screenshot: dashboard-desktop.png (Today's numbers and active orders for managers and owners.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/restaurant-management-system/dashboard-desktop.png',
        alt: 'Vesper manager dashboard: sales today, orders today, average order and late active orders, then active orders by status, a sales bar chart for the last 7 days and the top items sold today.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Restaurant settings and staff accounts',
      text: `Admins set the tax rate, delivery fee, free-delivery limit, opening hours, booking rules and whether the restaurant is taking orders. They also add staff, change roles and switch accounts off. Every role change is recorded.`,
    },
  ],

  // This Screens section is hidden (see `hide` below): the screenshots now sit beside the text in
  // "What we built" (one per module). Kept here for the unplaced ones: checkout-mobile.png,
  // order-tracking-mobile.png, admin-orders-desktop.png, reports-desktop.png (and home, which is
  // already the header image).
  // Only screen 1 has an image so far (the existing vesper.png). For the others, put each file in
  // public/images/case-studies/restaurant-management-system/ and then set
  // src: '/images/case-studies/restaurant-management-system/<filename>', alt, and the real width and height.
  screens: [
    {
      // 1 Home page (public website). File: home-desktop.png (currently uses the existing vesper.png)
      image: {
        device: 'laptop',
        src: '/images/work/vesper.webp',
        alt: 'Vesper, a restaurant site built on the platform: the homepage headline "Dinner starts when the light goes." beside a photo of grilled chicken.',
        width: 1087,
        height: 678,
      },
      caption: 'The first page guests see, with the photo hero and links to the menu and booking.',
    },
    {
      // 2 Menu. File: menu-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'The full menu by category, with photos, dietary tags and an add-to-cart button.',
    },
    {
      // 3 Cart and checkout. File: checkout-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'The order summary with server-calculated totals, the order type and the delivery address.',
    },
    {
      // 4 Order tracking. File: order-tracking-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: `A customer's order with its status timeline.`,
    },
    {
      // 5 Reservation booking. File: reservation-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Choosing a date, party size and an available time slot.',
    },
    {
      // 6 Kitchen board. File: kitchen-board-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Live columns of orders for the cooks, with late orders flagged.',
    },
    {
      // 7 Admin dashboard. File: dashboard-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: `Today's numbers and active orders for managers and owners.`,
    },
    {
      // 8 Admin orders. File: admin-orders-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'The order list with filters, and the order detail dialog.',
    },
    {
      // 9 Admin menu item editor. File: menu-editor-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Editing a dish: price, photo, availability and tags.',
    },
    {
      // 10 Admin reports. File: reports-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Sales, top items and cancellations over a chosen date range.',
    },
  ],

  roles: [
    {
      name: 'Customer',
      summary: '',
      can: [
        `Browses the menu, places orders, sees only their own orders, cancels their own order while it is still "placed", saves delivery addresses, books and cancels their own tables.`,
      ],
    },
    {
      name: 'Kitchen',
      summary: '',
      can: [
        `Sees active orders without prices or customer details. Can move orders from confirmed to preparing to ready. Can also confirm new orders, but only when the restaurant has turned off auto-confirm.`,
      ],
    },
    {
      name: 'Manager',
      summary: '',
      can: [
        `Sees and manages all orders (any legal status change), the menu, the dashboard, the reports and the reservations. In the screens, a manager's menu shows Dashboard, Orders, Menu and Reports. The server also lets managers use the reservation and table endpoints, though the screens do not link to them.`,
      ],
    },
    {
      name: 'Admin',
      summary: '',
      can: [
        `Everything a manager can do, plus the kitchen board, staff accounts and roles, the restaurant settings, and booking rules and opening hours. The last admin cannot be removed or demoted, and admins cannot change their own role.`,
      ],
    },
  ],

  architecture: {
    text: `The customer website and the staff screens are one React app. It talks to a Django REST API. The API holds all business rules: prices, who may do what, and how orders and bookings change state. Data is stored in a PostgreSQL database. Menu photos are stored on Cloudinary. Emails (account verification and password reset) go out through Brevo. The frontend is set up for Vercel and the backend for Render, with a Neon database, according to the deployment files and commit history.`,
    // Diagram: 3200 x 2000 export (2x of a 1600 x 1000 design), for sharp display on retina screens.
    diagram: {
      src: '/images/case-studies/restaurant-management-system/architecture.png',
      alt: 'VESPER architecture diagram: the React app in the browser sends HTTPS JSON requests with token login to the Django REST API, which has five apps (accounts, menu, orders, reservations, core) and connects to PostgreSQL on Neon, Cloudinary for menu photos and the Brevo email API.',
      width: 3200,
      height: 2000,
    },
    // Architecture, as text (source for the diagram above; not shown on the page):
    //
    // [Browser: React app (Vite)]
    //    |-- Public site: Home, Menu, Cart, Checkout, Orders, Reservations, Account
    //    |-- Staff screens: Kitchen board, Dashboard, Orders, Menu, Reports,
    //    |                  Reservations, Tables, Staff, Settings
    //    |
    //    |  HTTPS, JSON (one API client module; token login)
    //    v
    // [Django REST API (Gunicorn on Render, static files via WhiteNoise)]
    //    |-- accounts      users, roles, login, staff, saved addresses
    //    |-- menu          categories, dishes, photos
    //    |-- orders        pricing, order flow, kitchen, dashboard, reports
    //    |-- reservations  tables, bookings, availability
    //    |-- core          restaurant settings, opening hours
    //    |
    //    +--> [PostgreSQL (Neon)]    all data
    //    +--> [Cloudinary]           menu photos
    //    +--> [Brevo email API]      verification and password reset emails
  },

  stats: [
    {
      value: '13',
      label: 'database models (tables) across the 5 apps of the backend. Counted from the models files.',
    },
    { value: '4', label: 'user roles (customer, kitchen, manager, admin).' },
    {
      value: '46',
      label:
        'API routes. Counted from the URL files. A list-and-detail pair created by a router counts as 2.',
    },
    {
      value: '24',
      label:
        'page files in the frontend pages folder. This includes the 404 page and the password and email pages, and it counts both public and staff pages.',
    },
  ],

  challenges: [
    {
      title: 'Keeping prices honest',
      problem: `If the browser sends prices, anyone could change them.`,
      decision: `The browser sends only item ids and quantities. The server looks up current prices, then works out subtotal, delivery fee, tax and total. The tax rate and delivery fee are stored in the settings, not in the code. When an order is placed, the dish name, price and tax rate are copied into the order. Totals are always correct, and a later menu or price change cannot alter an old order.`,
    },
    {
      title: 'One place for the order flow',
      problem: `An order must move in a sensible sequence, and each role may only do some of the steps.`,
      decision: `The whole flow lives in one file. Orders go from placed to confirmed, preparing and ready. Delivery orders then go out for delivery and are delivered. Takeaway and dine-in orders are completed. Any step before the end can be cancelled. The server rejects other moves, checks the role, locks the order while changing it, and records who made each change and when. Two people clicking at once cannot break an order, the history is always traceable, and the screens read the allowed steps from the server instead of guessing.`,
    },
    {
      title: 'No double bookings, and no double orders',
      problem: `Two guests can try to book the same table at the same moment. A slow connection can also send the same order twice.`,
      decision: `Reservations lock the candidate tables inside a database transaction, and the PostgreSQL database also has a rule that refuses overlapping active bookings for one table. Orders accept an idempotency key (a unique id for each checkout attempt), so a repeated submit returns the first order instead of creating a second. The database is the last line of defence, so the rule holds even if the application code has a gap. A test that runs bookings at the same time exists in the code. It needs PostgreSQL.`,
    },
    {
      title: 'Roles checked on the server, with limited kitchen data',
      problem: `Hiding a button in the screen does not protect data.`,
      decision: `Every API endpoint declares which roles may use it, and the role is read from the database, not from the request. Customers can only fetch their own orders, and someone else's order looks like it does not exist. The kitchen gets a separate endpoint that returns only order number, items, type, status, time and a late flag. Login uses short-lived access tokens (15 minutes) and a 7-day refresh token. Password resets cancel older tokens. Login, password reset and email verification are rate limited. Staff and customers see only what they need, and a changed screen cannot give access to more.`,
    },
  ],

  headings: {},
  hide: ['screens'],
}
