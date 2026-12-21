// Work section: header text and the four projects. All four are our own
// products. Sample data for each preview lives in data/previews/.

export const work = {
  label: '1 fathom',
  heading: 'Selected Work',
  intro: "A closer look at the digital products and experiences we've built.",
}

// Slugs whose case study page exists. Only these get a "View case study" link;
// the rest show "Case study coming soon".
export const caseStudyReady = [
  'restaurant-management-system',
  'e-commerce-platform',
  'gym-management-system',
  'dental-system',
]

export const projects = [
  {
    slug: 'restaurant-management-system',
    number: '01',
    name: 'Restaurant Management System',
    description: 'Restaurant operations and management platform.',
    type: 'Our product',
    stack: ['Django REST Framework', 'React', 'PostgreSQL', 'Docker'],
    image: '/images/work/vesper.webp',
    alt: 'Vesper, a restaurant site built on the platform: the homepage headline "Dinner starts when the light goes." beside a photo of grilled chicken.',
  },
  {
    slug: 'e-commerce-platform',
    number: '02',
    name: 'E-commerce Platform',
    description:
      'Complete online shopping experience with authentication, payments and order management.',
    type: 'Our product',
    stack: ['Django REST Framework', 'React', 'PostgreSQL', 'Stripe'],
    image: '/images/work/storefront.png',
    alt: 'MyStore, an online shop built on the platform: the homepage headline "Discover the Best Products Made for You" beside a smartwatch priced at $189.99, with category links below.',
  },
  {
    slug: 'gym-management-system',
    number: '03',
    name: 'Gym Membership System (FitCore)',
    description:
      'Gym membership and attendance platform with 30, 90 and 365 day plans, visit check-ins and a countdown of days left.',
    type: 'Our product',
    stack: ['Node.js', 'React', 'MongoDB'],
    image: '/images/work/gym.png',
    alt: 'FitCore, a gym membership site: the headline "Count every visit." above a barbell loaded with 30, 90 and 365 day plates, with Get started and Login buttons.',
  },
  {
    slug: 'dental-system',
    number: '04',
    name: 'Dental Clinic System',
    description:
      'Dental clinic platform with a retrieval-augmented (RAG) assistant that answers from the clinic\'s own records and documents.',
    type: 'Our product',
    stack: ['FastAPI', 'React', 'RAG'],
    image: '/images/work/dental.png',
    alt: 'Bright Smile Dental, a dental clinic site: the headline "Your Smile Deserves the Best Care." beside a photo of a dentist and a smiling patient in a treatment chair, with Book Appointment and Ask AI Receptionist buttons.',
  },
]
