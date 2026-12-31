// Everything a future edit is likely to touch lives in this file.

// Default Cloudflare Pages address. Change this if the project gets a different
// pages.dev name or a custom domain, then run `npm run build` again.
export const SITE_URL = 'https://ignisia-labs.pages.dev';

export const LEGAL_EFFECTIVE_DATE = 'December 31, 2026';

export const site = {
  name: 'Ignisia Labs',
  url: SITE_URL,
  tagline: 'From the first spark to a finished tool.',
  description:
    'Ignisia Labs is a small software studio. Docket handles bookings and client payments for small businesses. Prepd is a free meal planner.',
  // Placeholder only. Replace this one line when the real inbox is ready.
  contact: 'contact@ignisia.labs (placeholder)',
} as const;

export const navLinks = [
  { label: 'Products', hash: 'products' },
  { label: 'Courses', hash: 'courses' },
] as const;

export const products = [
  {
    name: 'Docket',
    summary:
      'Booking and client payments for small businesses. A booking page, a dashboard and a pay-first flow, live at docket.ameeksinghv.workers.dev.',
    url: 'https://docket.ameeksinghv.workers.dev',
  },
  {
    name: 'Prepd',
    summary:
      'A free meal planner. Plan the week, keep count of your pantry and get a grocery list that buys only what is missing. Free to use with no paywalls, at go-prepd.vercel.app.',
    url: 'https://go-prepd.vercel.app',
  },
] as const;

export const principles = [
  {
    title: 'Small tools that do one job properly.',
    detail: 'Each app has a clear purpose and nothing extra in the way.',
  },
  {
    title: 'No bloat, no dark patterns, no surprise paywalls on Prepd.',
    detail: 'If a feature does not help the job, it stays out.',
  },
  {
    title: 'Works on a phone first, and Prepd works offline.',
    detail: 'The important parts are easy to use on a small screen.',
  },
] as const;

export const topics = [
  {
    name: 'AI workflows',
    detail: 'Practical ways to use AI tools in everyday software work.',
  },
  {
    name: 'App development',
    detail:
      'How small apps are planned, built and shipped, with lessons from our own products.',
  },
  {
    name: 'Practical software topics',
    detail: 'Other lessons from building and running useful software.',
  },
] as const;

export const about = {
  lead: 'Ignisia Labs is a small software studio with one solo builder. We make sharp, simple tools that do one job well.',
  paragraphs: [
    'Docket and Prepd are our own products. We build them ourselves, keep them focused and test them on a phone first.',
    'We believe useful software should be honest, quick to learn and calm to use. No dark patterns. No clutter. No surprise paywalls on Prepd. If a feature does not help the job, it stays out.',
  ],
} as const;

export const faq = [
  {
    question: 'Who runs Ignisia Labs?',
    answer:
      'One solo builder runs Ignisia Labs and makes its products. Docket and Prepd are his own apps.',
  },
  {
    question: 'What are Docket and Prepd?',
    answer:
      'Docket is a booking and client payments tool for small businesses. Prepd is a free meal planner. Docket is a product of Ignisia Labs. Prepd is a product of Ignisia Labs.',
  },
  {
    question: 'Are the products free?',
    answer:
      'Prepd is free to use with no paywalls and works offline. This site does not state a price for Docket.',
  },
  {
    question: 'Will there be courses?',
    answer: `Courses are coming on AI workflows, app development and similar practical software topics. They are not open yet. To hear when they open, use the contact address on this site: ${site.contact}.`,
  },
  {
    question: 'How can I get in touch?',
    answer: `Use the contact address on this site: ${site.contact}. The address is a placeholder until a real inbox is ready.`,
  },
  {
    question: 'Is this site tracking me?',
    answer:
      'No. This site has no accounts, forms, newsletter, analytics, advertising pixels or tracking scripts of its own. It sets no cookies. Cloudflare Pages may keep basic technical logs to deliver the site and keep it secure.',
  },
] as const;

export const legal = {
  privacy: {
    label: 'Privacy Policy',
    path: '/privacy',
    title: 'Privacy Policy | Ignisia Labs',
    description:
      'How Ignisia Labs handles personal information for this website, including hosting logs, email contact, retention and your rights.',
  },
  cookies: {
    label: 'Cookie Policy',
    path: '/cookies',
    title: 'Cookie Policy | Ignisia Labs',
    description:
      'How this Ignisia Labs website uses cookies and browser storage, and what Cloudflare Pages may process in its hosting logs.',
  },
  terms: {
    label: 'Terms of Use',
    path: '/terms',
    title: 'Terms of Use | Ignisia Labs',
    description:
      'The terms for using the Ignisia Labs website, including allowed use, intellectual property, product links, warranties and liability.',
  },
} as const;

export const legalPages = [legal.privacy, legal.cookies, legal.terms] as const;
