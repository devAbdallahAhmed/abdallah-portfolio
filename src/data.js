// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Abdallah Ahmed',
  role: 'Backend Developer (Laravel/PHP)',
  location: 'Cairo, Egypt',
  status: 'Open to backend internships',
  intro:
    'Business Information Systems student at MCI Academy, graduating June 2027. I build Laravel backends: REST APIs with Sanctum authentication, role-based access, KYC verification, and Stripe/PayPal payments — the marketplace below is the proof, documented in Swagger.',
  email: 'abdallahballo1@gmail.com',
  phone: '+20 100 620 4361',
  github: 'https://github.com/devAbdallahAhmed',
  linkedin: 'https://www.linkedin.com/in/devabdallah-ahmed',
}

export const stats = [
  { value: '54', label: 'Swagger operations documented' },
  { value: '45', label: 'API paths' },
  { value: '12', label: 'API groups' },
  { value: 'KYC + RBAC', label: 'Seller verification & access control' },
]

export const projects = [
  {
    featured: true,
    title: 'Multi-Vendor Digital Marketplace',
    tagline: 'A digital-products marketplace where authors sell after KYC verification and admin approval.',
    description:
      'A marketplace platform with a full REST API: sellers pass KYC verification before they can list products, every product waits for admin approval, and orders run through Stripe and PayPal with per-author commission tracking.',
    points: [
      '54 Swagger-documented operations across 45 paths in 12 API groups',
      'KYC seller verification with private document storage',
      'Stripe and PayPal checkout with per-author commission tracking',
      'Sanctum authentication; Admin, Author, and User roles',
      'Redis caching and localization — currently in progress',
    ],
    decision: {
      title: 'A decision I can defend',
      body: 'The Admin API runs behind its own auth guard (auth:admin-api), separate from regular user tokens, with a Spatie permission check per admin section — so a normal user token can never reach admin actions like approving KYC or changing payment settings. I wrote an admin-authorization feature test for this; it is in the repo and still to be run locally, so I am not claiming it as verified yet.',
    },
    screenshots: [
      { src: 'https://raw.githubusercontent.com/devAbdallahAhmed/Multi-Vendor-Digital-Marketplace/main/public/docs/homepagee.png', alt: 'Marketplace homepage', caption: 'Homepage' },
      { src: 'https://raw.githubusercontent.com/devAbdallahAhmed/Multi-Vendor-Digital-Marketplace/main/public/docs/admin-dashboard.png', alt: 'Admin dashboard with sales, KYC and orders', caption: 'Admin dashboard' },
      { src: 'https://raw.githubusercontent.com/devAbdallahAhmed/Multi-Vendor-Digital-Marketplace/main/public/docs/product-page.png', alt: 'Product listing with filters and categories', caption: 'Product listing' },
    ],
    tech: ['Laravel 11', 'PHP', 'MySQL', 'Sanctum', 'Stripe', 'PayPal', 'Swagger'],
    links: [
      { label: 'GitHub repo', url: 'https://github.com/devAbdallahAhmed/Multi-Vendor-Digital-Marketplace' },
      { label: 'Swagger API docs', url: 'https://devabdallahahmed.github.io/abdallah-portfolio/api-docs/' },
    ],
  },
  {
    title: 'Hotel Management System',
    tagline: 'Guests book a room and pay with PayPal; admins run on a separate guard.',
    description:
      'Room booking with a PayPal payment flow guarded by price-check middleware, a separate auth:admin guard for the hotel dashboard (hotels, rooms, admins), and a my-bookings page for guests. Built with Laravel and Blade.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    links: [
      { label: 'GitHub repo', url: 'https://github.com/devAbdallahAhmed/Hotel-Booking-Managemen.php' },
    ],
  },
  {
    title: 'Invoice Management System',
    tagline: 'Invoices tracked as paid, unpaid, or partially paid — with attachments.',
    description:
      'Invoice management with paid/unpaid/partial status tracking, file attachments per invoice, archiving, print and Excel export, plus invoice and customer reports with search. Roles and users are managed behind auth. Built with Laravel and MySQL.',
    tech: ['Laravel', 'PHP', 'MySQL'],
    links: [
      { label: 'GitHub repo', url: 'https://github.com/devAbdallahAhmed/invoices_project.php' },
    ],
  },
]

export const skillGroups = [
  {
    title: 'Backend',
    skills: ['PHP', 'Laravel 11 / 12', 'REST APIs', 'Sanctum', 'RBAC', 'OOP & SOLID'],
  },
  {
    title: 'Data & Integrations',
    skills: ['MySQL', 'Stripe', 'PayPal', 'Redis (in progress)'],
  },
  {
    title: 'Frontend',
    skills: ['JavaScript', 'HTML / CSS', 'Bootstrap', 'Blade'],
  },
  {
    title: 'Tools',
    skills: ['Git & GitHub', 'Postman'],
  },
]

export const learning = 'Currently learning: React with TypeScript, deeper Redis, and n8n / AI automation as a separate track I am just starting — no production experience there yet.'

export const journey = [
  {
    period: '2023 — 2027',
    title: 'B.Sc. Business Information Systems',
    place: 'MCI Academy',
    note: 'Final year, graduating June 2027.',
  },
  {
    period: 'Jan — Mar 2025',
    title: 'Web Development Trainee',
    place: 'Sprints x Microsoft',
    note: 'Backend role in team web projects, collaborating through Git.',
  },
  {
    period: 'Sept — Oct 2025',
    title: 'Full Stack PHP Trainee',
    place: 'Information Technology Institute (ITI)',
    note: 'Online training focused on PHP and Laravel.',
  },
  {
    period: 'Now',
    title: 'Building & learning',
    place: 'Marketplace + React',
    note: 'Adding Redis caching to the marketplace while learning React and TypeScript.',
  },
]
