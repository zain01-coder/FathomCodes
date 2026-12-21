// @ts-check
// E-commerce Platform (code name "ecomstore"). Filled from the case study write-up.
// Fields still empty ('') show their default [placeholder] on the page.
// Images go in public/images/case-studies/e-commerce-platform/. See schema.js for the shape.
//
// OPEN ITEMS (not shown on the page; notes from the write-up):
// - name: write-up says "E-Commerce Store (code name "ecomstore")". CONFIRM: use a real brand or
//   client name if there is one. `name` is kept as 'E-commerce Platform' to match the Work section.
// - details.type: FILL IN: our product or client project. The README calls it "a learning project",
//   so it may be our own build.
// - details.role: CONFIRM: add design, testing or support work if it applies.
// - details.timeline: FILL IN: start date, launch date and team size.
// - stack, Packaging and hosting setup: CONFIRM: where it is actually hosted.
// - overview.audience: FILL IN: the real business or client this was made for, what they sell,
//   and who their customers are.
// - problem.text: CONFIRM: replace with the real situation of the business this was built for.
// - modules, Customer dashboard and newsletter: CONFIRM: the newsletter only sends a welcome email.
//   Email addresses are not stored in the database.
// - roles, Visitor: CONFIRM (last bullet, about the cart).
// - roles, Store admin: CONFIRM: whether categories and reviews also appear in the admin area
//   (not checked). CONFIRM: how the store team moves an order from "New" through "Accepted",
//   "Completed" or "Cancelled".
// - architecture.text: CONFIRM: the live hosting provider. The code has settings aimed at
//   Render and Vercel.
// - challenges, 3: CONFIRM: the 2% tax rate is fixed in the code. Check whether the client needs
//   a different rate or per-region tax.

/** @type {import('./schema.js').CaseStudy} */
export default {
  slug: 'e-commerce-platform',
  name: 'E-commerce Platform',
  summary:
    'An online store where customers browse products, pay by card and track orders, and staff manage the catalogue.',

  seo: { title: '', description: '' },

  details: {
    type: '', // FILL IN, see open items
    role: 'Design and build of the whole system: website, server, database, card payments, emails and deployment setup.',
    timeline: '', // FILL IN, see open items
  },

  stack: [
    {
      layer: 'Website (frontend)',
      items: ['React 19', 'Vite', 'React Router', 'Axios', 'React Hook Form', 'react-hot-toast', 'Stripe.js'],
    },
    {
      layer: 'Server (backend)',
      items: [
        'Python 3.12',
        'Django',
        'Django REST Framework',
        'SimpleJWT (login tokens)',
        'django-filter',
        'Gunicorn',
        'WhiteNoise',
      ],
    },
    { layer: 'Database', items: ['PostgreSQL 16'] },
    {
      layer: 'Outside services',
      items: ['Stripe (card payments)', 'Cloudinary (product image storage)', 'Brevo (sending emails)'],
    },
    {
      layer: 'Packaging and hosting setup',
      items: [
        'Docker and Docker Compose',
        'Nginx for the website files',
        'a Vercel config file for the website',
      ],
    },
  ],

  hero: {
    device: 'laptop',
    src: '/images/work/storefront.png',
    alt: 'MyStore, an online shop built on the platform: the homepage headline "Discover the Best Products Made for You" beside a smartwatch priced at $189.99, with category links below.',
    width: 1122,
    height: 698,
  },

  overview: {
    text: `This is a full online store. Visitors can browse products by category, search, filter by price and rating, and read reviews. Customers create an account, confirm their email with a one-time code, fill a cart, pay by card, and see their past orders. The store owner adds and edits products, stock and orders in an admin area.`,
    audience: `The people who use it are shoppers (the customers) and the store team (the admin staff).`,
  },

  problem: {
    text: `Small shops that sell online often start with orders in chat messages, spreadsheets and manual payment checks. Stock gets out of date, payments are hard to match to orders, and customers have no place to see where their order stands. This store puts the catalogue, the cart, the payment and the order history in one system.`,
    points: [
      'Stock counts go out of date.',
      'Payments are hard to match to orders.',
      'Customers have no place to see where their order stands.',
    ],
  },

  modules: [
    {
      title: 'Product catalogue and search',
      text: `Shoppers browse products by category. Each product has a main photo, extra gallery photos, size and colour options, a price and an optional sale price. The sale discount percentage is worked out automatically. Shoppers can search by name, description or category, and filter by price range, in-stock only and minimum rating.`,
      // Screenshot: store-desktop.png (The product list with category links, search, and price and rating filters.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/e-commerce-platform/store-desktop.webp',
        alt: 'MyStore product list page: a category sidebar with price range and rating filters, a "Found 12 Products" banner, and a grid of products with photos, sale badges, star ratings and prices, with a sort menu above.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Accounts and email verification',
      text: `People sign up with an email and password, then confirm with a 6-digit code sent to their inbox. The code expires after 5 minutes. They can ask for a new code, log in, log out, and reset a forgotten password through an emailed link. This keeps fake sign-ups out and gives the store a verified email for every customer.`,
      // Screenshot: signup-verify-mobile.png (The registration form and the code entry step.)
      image: {
        device: 'phone',
        src: '/images/case-studies/e-commerce-platform/signup-verify-mobile.webp',
        alt: 'MyStore email verification page on a phone: the heading "Verify Your Email" and six boxes holding a 6-digit code, with a Verify Email button and Resend and Back to Login links.',
        width: 1170,
        height: 2532,
      },
    },
    {
      title: 'Cart, wishlist and address book',
      text: `Customers add items to a cart with their chosen size and colour, change quantities, or remove items. They can save products to a wishlist and keep several delivery addresses, with one marked as the default for checkout. A cart started before login is merged into the customer's own cart when they log in.`,
      // Screenshot: cart-desktop.png (The cart with quantities, line totals and the checkout button.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/e-commerce-platform/cart-desktop.png',
        alt: 'MyStore shopping cart with three items, quantity controls and line totals, beside an order summary showing subtotal, free shipping, 2% tax and total, with a Proceed to Checkout button.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Checkout, payment and orders',
      text: `Checkout turns the cart into an order and takes payment through Stripe. Card details go straight to Stripe and never pass through our server. When payment succeeds, the order is marked complete, stock goes down, the paid items leave the cart, and a confirmation email goes out. Customers see their order history with status tabs and page-by-page browsing.`,
      // Screenshot: checkout-payment-desktop.png (The delivery details form followed by the Stripe card form.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/e-commerce-platform/checkout-payment-desktop.png',
        alt: 'MyStore payment page: a card form with card number, expiry, security code and country fields, beside the list of ordered items and an order summary.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Reviews and ratings',
      text: `Customers can rate a product from 1 to 5 and write a short review. Each customer can review a product only once, and can edit or delete their own review. The average rating shows on product cards and the product page.`,
      // Screenshot: product-detail-desktop.png (A single product with gallery, size and colour choices, sale price and reviews.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/e-commerce-platform/product-detail-desktop.webp',
        alt: 'MyStore product page for Slim Fit Chino Pants: an image gallery with three thumbnails, a 3.2 star rating, a sale price of Rs. 34.99 with 30% off, size and colour menus, and an Add to Cart button, with a Customer Reviews heading below.',
        width: 1440,
        height: 900,
      },
    },
    {
      title: 'Customer dashboard and newsletter',
      text: `A dashboard page shows the customer's profile, recent orders and wishlist highlights. A signup box on the home page sends a welcome email to anyone who subscribes.`,
      // Screenshot: dashboard-desktop.png (The customer's profile, recent orders and wishlist in one view.)
      image: {
        device: 'laptop',
        src: '/images/case-studies/e-commerce-platform/dashboard-desktop.png',
        alt: 'MyStore customer dashboard for Ayesha Khan: totals for orders and wishlist items, recent orders with their statuses, a wishlist preview and a saved address.',
        width: 1440,
        height: 900,
      },
    },
  ],

  // This Screens section is hidden (see `hide` below): the screenshots now sit beside the text in
  // "What we built" (one per module). Kept here for the unplaced ones: home-desktop.png,
  // product-detail-mobile.png, orders-desktop.png, admin-products-desktop.png.
  // Images are not added yet (src is ''), so each shows "Screenshot coming soon".
  // Put each file in public/images/case-studies/e-commerce-platform/ and then set
  // src: '/images/case-studies/e-commerce-platform/<filename>', alt, and the real width and height.
  screens: [
    {
      // 1 Home. File: home-desktop.png (currently uses the existing storefront.png)
      image: {
        device: 'laptop',
        src: '/images/work/storefront.png',
        alt: 'MyStore, an online shop built on the platform: the homepage headline "Discover the Best Products Made for You" beside a smartwatch priced at $189.99, with category links below.',
        width: 1122,
        height: 698,
      },
      caption: 'The landing page with featured products and the newsletter signup.',
    },
    {
      // 2 Store. File: store-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'The product list with category links, search, and price and rating filters.',
    },
    {
      // 3 Product detail. File: product-detail-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'A single product with gallery, size and colour choices, sale price and reviews.',
    },
    {
      // 4 Product detail. File: product-detail-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'The same page on a phone, showing the add-to-cart button.',
    },
    {
      // 5 Cart. File: cart-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'The cart with quantities, line totals and the checkout button.',
    },
    {
      // 6 Checkout and payment. File: checkout-payment-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'The delivery details form followed by the Stripe card form.',
    },
    {
      // 7 Order history. File: orders-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'Past orders with status tabs and item details.',
    },
    {
      // 8 Dashboard. File: dashboard-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: `The customer's profile, recent orders and wishlist in one view.`,
    },
    {
      // 9 Sign up and verify email. File: signup-verify-mobile.png
      image: { device: 'phone', src: '', alt: '', width: 0, height: 0 },
      caption: 'The registration form and the code entry step.',
    },
    {
      // 10 Admin area (Django's built-in admin, not a custom React screen). File: admin-products-desktop.png
      image: { device: 'laptop', src: '', alt: '', width: 0, height: 0 },
      caption: 'The Django admin product list with stock and price columns.',
    },
  ],

  roles: [
    {
      name: 'Visitor (not logged in)',
      summary: '',
      can: [
        'Can browse the catalogue, search, filter, view product pages and read reviews.',
        'Can sign up, verify email, log in and reset a password.',
        'Can subscribe to the newsletter.',
        'Cannot use the wishlist, address book, checkout or order history. These need login.',
        'The server still allows a visitor to hold a cart (kept by browser session), and merges it on login. The website itself asks for login before adding to the cart (per the recent commit history).',
      ],
    },
    {
      name: 'Customer (logged in with a verified email)',
      summary: '',
      can: [
        'Everything a visitor can do, plus:',
        'Manage their own cart, wishlist and saved addresses.',
        'Place orders and pay by card.',
        `See only their own orders. The server filters orders by the logged-in user, so one customer cannot open another customer's order.`,
        'Write one review per product, and edit or delete only their own reviews.',
        'Accounts that have not confirmed their email cannot log in.',
      ],
    },
    {
      name: 'Store admin (staff account)',
      summary: '',
      can: [
        'Logs in to the admin area to manage products (with extra images), size and colour options, orders and customer accounts.',
        'Admin rights are checked by the is_admin flag.',
        'There is no separate staff dashboard, refund screen or order-status screen in the React app.',
      ],
    },
  ],

  architecture: {
    text: `The customer uses a React website. The website talks to a Django server through a JSON API, and sends a login token with each request. The server keeps all data in a PostgreSQL database. It uses three outside services: Stripe takes the card payment, Cloudinary stores product photos, and Brevo sends the emails (verification codes, password resets, order confirmations, newsletter welcome). Docker files package the server, database and website so the whole system can start with one command.`,
    // Diagram: 3200 x 2000 export (2x of a 1600 x 1000 design), for sharp display on retina screens.
    diagram: {
      src: '/images/case-studies/e-commerce-platform/architecture.png',
      alt: 'E-commerce architecture diagram: the React website in the customer browser sends JSON over HTTPS to the Django REST API server, which has eight apps and connects to a PostgreSQL database, Cloudinary for product photos, Brevo for outgoing email and Stripe for card payment. Stripe sends a "payment succeeded" webhook back to the server.',
      width: 3200,
      height: 2000,
    },
    // Architecture, as text (source for the diagram above; not shown on the page):
    //
    // [Customer's browser]
    //         |
    //         v
    // [React website]  (served by Nginx in Docker, or Vercel)
    //         |   JSON over HTTPS, login token in each request
    //         v
    // [Django REST API server]  (Gunicorn, runs in Docker)
    //    |-- accounts   : sign up, email code, login, password reset
    //    |-- store      : products, images, size/colour options, reviews
    //    |-- category   : product categories
    //    |-- cart       : cart (logged-in and guest)
    //    |-- wishlist   : saved products
    //    |-- address    : saved delivery addresses
    //    |-- order      : orders, payment, fulfilment
    //    |-- newsletter : welcome email
    //         |
    //         |---> [PostgreSQL database]   all store data
    //         |---> [Cloudinary]            product photos
    //         |---> [Brevo]                 outgoing email
    //         |<--> [Stripe]               card payment
    //                  |
    //                  +-- Stripe sends a "payment succeeded" message
    //                      (webhook) back to the server
    //
    // Also: the order success page asks Stripe directly if the payment
    // went through, as a backup for the webhook.
  },

  stats: [
    {
      value: '8',
      label:
        'Server modules we wrote (accounts, store, category, cart, wishlist, address, order, newsletter)',
    },
    {
      value: '14',
      label:
        `Database tables we defined (Account, OTP, Category, Product, ProductImage, Variation, ReviewRating, Cart, CartItem, Address, Wishlist, Payment, Order, OrderProduct). Django's own built-in tables are not counted.`,
    },
    {
      value: '32',
      label:
        'API routes written out in the URL files. The address book adds more routes through a router (list, single address, set default), so the real total is slightly higher.',
    },
    {
      value: '17',
      label:
        'Page files in the website (src/pages). One of these (CheckoutForm) is a part of the payment page, not a screen of its own.',
    },
  ],

  challenges: [
    {
      title: `Getting paid orders recorded even when Stripe's message is late`,
      problem: `After a customer pays, Stripe tells our server in a separate background message. That message can arrive late, arrive twice, or not arrive. A late message could leave a paid order marked unpaid, or a double message could take stock off twice.`,
      decision: `Two routes can finish an order: Stripe's message and a check from the order success page. Both call the same step, which claims the order with one database update. Whichever arrives first does the work and the other does nothing. The step runs as a single unit, so it either fully completes or not at all. Customers get one confirmation, stock drops once, and a delayed message does not cause a paid-but-unfinished order.`,
    },
    {
      title: 'Keeping the cart until payment succeeds',
      problem: `If the cart is emptied when the order is placed, a customer who abandons the card page loses their cart.`,
      decision: `Placing an order does not touch the cart. After payment, only the exact items that were ordered (matched by product and by size/colour) are removed. Anything added later stays. Placing a new order also cancels the customer's earlier unpaid one. Customers can change their mind or retry a failed payment without starting over, and unpaid orders do not pile up as live orders.`,
    },
    {
      title: 'Prices and totals are fixed at the time of purchase, and set by the server',
      problem: `If prices were read from the product later, changing a price would change old orders. If the browser sent the total, a customer could tamper with it.`,
      decision: `Each order line stores the price paid at that moment. The server works out the total from the cart (using the sale price when a product is on sale), adds a 2% tax, and gives that amount to Stripe. The browser never sends a price. Past orders and receipts stay correct, and the amount charged cannot be changed from the customer's side.`,
    },
    {
      title: 'Email verification and safer sign-in',
      problem: `Open sign-ups invite fake accounts, and long-lived login tokens are risky if stolen.`,
      decision: `New accounts stay inactive until the customer enters a 6-digit code that expires after 5 minutes. Login tokens last 30 minutes. A longer-lived refresh token (7 days) is replaced on every use, and the old one is blocked. Logging out blocks the token too. Password reset links use Django's built-in signed tokens. Every account has a real, confirmed email, and a stolen token has a short useful life.`,
    },
  ],

  headings: {},
  hide: ['screens'],
}
