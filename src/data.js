// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Abdallah Ahmed',
  role: 'Backend Developer',
  stack: 'Laravel & PHP',
  location: 'Cairo, Egypt',
  status: 'Open to backend internships',
  intro:
    'Final-year Business Information Systems student at MCI Academy (graduating June 2027). I build REST APIs and backend systems with Laravel — authentication, role-based access, payments, and the business logic in between.',
  email: 'abdallahballo1@gmail.com',
  phone: '+20 100 620 4361',
  github: 'https://github.com/devAbdallahAhmed',
  linkedin: 'https://www.linkedin.com/in/devabdallah-ahmed',
}

export const stats = [
  { value: '50+', label: 'API endpoints documented' },
  { value: '3', label: 'Laravel projects shipped' },
  { value: 'RBAC + KYC', label: 'Access control & verification' },
  { value: '2', label: 'Payment gateways integrated' },
]

export const projects = [
  {
    featured: true,
    title: 'Multi-Vendor Digital Marketplace',
    tagline: 'Authors sell digital products. Admins approve. Buyers pay. Everyone stays in their lane.',
    description:
      'A marketplace platform with a full REST API: sellers pass KYC verification before they can list products, every product waits for admin approval, and orders run through Stripe and PayPal with per-author commission tracking.',
    points: [
      '50+ RESTful endpoints, documented and tested in Postman',
      'Role-based access for Admin, Author, and User — enforced per route',
      'KYC seller verification flow with private document storage',
      'Stripe & PayPal checkout, commissions, reviews and ratings',
      'Redis caching and localization — currently in progress',
    ],
    flow: ['Client', 'Sanctum auth', 'RBAC guard', 'Services', 'MySQL', 'Stripe / PayPal'],
    tech: ['Laravel 11', 'PHP', 'MySQL', 'Sanctum', 'Stripe', 'PayPal', 'Postman'],
    links: [
      { label: 'GitHub repo', url: 'https://github.com/devAbdallahAhmed/Multi-Vendor-Digital-Marketplace' },
      { label: 'API docs', url: 'https://documenter.getpostman.com/view/36684922/2sBYAuRWMz' },
      { label: 'Swagger API docs', url: 'https://devabdallahahmed.github.io/abdallah-portfolio/api-docs/' },
    ],
  },
  {
    title: 'Hotel Management System',
    tagline: 'Rooms, bookings, and the full reservation cycle.',
    description:
      'Booking and room management with secure authentication and an admin side for managing rooms and reservations, built with Laravel and Blade.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    links: [
      { label: 'GitHub repo', url: 'https://github.com/devAbdallahAhmed/Hotel-Booking-Managemen.php' },
    ],
  },
  {
    title: 'Invoice Management System',
    tagline: 'Invoicing with an admin dashboard.',
    description:
      'Invoice creation and management with an administrative dashboard and database-driven workflows, built with Laravel and MySQL.',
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

export const learning = 'Currently learning React with TypeScript, and going deeper into Redis.'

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
