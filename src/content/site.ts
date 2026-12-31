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

export const coursesPage = {
  label: 'Courses',
  path: '/courses',
  title: 'Courses | Ignisia Labs',
  description:
    'Practical, short, interactive courses for people building software on their own. See the eight planned topics and how to hear when they open.',
} as const;

export const navLinks = [
  { label: 'Products', hash: 'products' },
  { label: coursesPage.label, path: coursesPage.path },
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

export const courseTopics = [
  {
    name: 'Offline-first web apps',
    detail:
      'You will be able to build an app that still works without a signal, stores data on the device and syncs when the connection returns.',
  },
  {
    name: 'The zero-cost stack for a solo builder',
    detail:
      'You will be able to choose free hosting, storage and tools for a small app, and know where the limits are.',
  },
  {
    name: 'AI workflows for one-person teams',
    detail:
      'You will be able to set up a repeatable AI workflow for drafting, research and code review in a one-person team.',
  },
  {
    name: 'Getting cited by AI search',
    detail:
      'You will be able to write clear pages, structured data and crawler files that help AI search find and quote your site.',
  },
  {
    name: 'Payments for small businesses without a merchant account',
    detail:
      'You will be able to compare simple payment options for a small business and set up a checkout without a full merchant account.',
  },
  {
    name: 'Marketing a small app with no budget',
    detail:
      'You will be able to make a launch plan for a small app, use free channels and write copy that explains the product in one line.',
  },
  {
    name: 'Short video ads made with code',
    detail:
      'You will be able to generate frames, text and motion from code, then turn them into a short ad ready to post.',
  },
  {
    name: 'Shipping a real product safely',
    detail:
      'You will be able to take a project from a demo to a live product with tests, backups, error checks and a release routine.',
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
    question: 'How does a small studio run two products at once?',
    answer:
      'Ignisia Labs has one solo builder, and he builds and runs Docket and Prepd himself. Both are kept small and focused on one job each, which makes them easier to build, test and look after. The studio stays small on purpose.',
  },
  {
    question: 'Is Prepd really free, and why?',
    answer:
      'Yes. Prepd is free to use with no paywalled features, and it works offline. We keep it free because planning the week, tracking your pantry and making a grocery list should not sit behind a paywall.',
  },
  {
    question: 'What does Docket cost, and who is it for?',
    answer:
      'Docket is the booking and payment tool for small businesses. This site does not state a price for Docket, so check the Docket site for its current details before you sign up.',
  },
  {
    question: 'Do I need an account or an email address to use your tools?',
    answer:
      'Not to use this site. It has no accounts, no forms and no newsletter, so you never need to sign in or leave an email address here. Docket and Prepd are separate sites and explain what they need when you open them.',
  },
  {
    question: 'Will the courses cost money, and can I be told when they open?',
    answer: `Courses are still in the works, and no prices are set. When there is news, it will appear on the Courses page. To hear when they open, send a note to the contact address on this site: ${site.contact}. The address is a placeholder until a working inbox is published. There is no form and no mailing list.`,
  },
  {
    question: 'How do you use AI in your work, and do you hide it?',
    answer:
      'We use AI tools in our everyday software work, for example to draft text, do research and check code, and we do not hide it. A person still makes the decisions and checks the result. AI workflows are also one of the planned course topics.',
  },
  {
    question: 'Can I ask you to build something for me?',
    answer: `This site does not offer custom builds. If you have a question or an idea, use the contact address on this site: ${site.contact}. The address is a placeholder until a working inbox is published.`,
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
