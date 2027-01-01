// Everything a future edit is likely to touch lives in this file.

// Default Cloudflare Pages address. Change this if the project gets a different
// pages.dev name or a custom domain, then run `npm run build` again.
export const SITE_URL = 'https://ignisia-labs.pages.dev';

export const LEGAL_EFFECTIVE_DATE = 'December 31, 2026';

export const site = {
  name: 'Ignisia Labs',
  url: SITE_URL,
  tagline: 'From the first spark to a finished tool.',
  homeTitle: 'Ignisia Labs | Docket, Prepd and free courses',
  description:
    'Ignisia Labs is a small software studio. We make Docket for bookings and client payments, Prepd, a free meal planner, and free courses for solo builders.',
  // Studio contact email. Used in the Contact section, the footer, the Courses
  // page, the Notes page, the FAQ and the legal pages from this one value.
  contact: 'goprepd.official@gmail.com',
} as const;

export const contactHref = `mailto:${site.contact}`;

export const coursesPage = {
  label: 'Courses',
  path: '/courses',
  title: 'Courses | Ignisia Labs',
  description:
    'Eight free, interactive courses for people who build software on their own. Short lessons, a research page and templates, with no account needed.',
  heading: 'Ignisia Courses',
} as const;

export const notesPage = {
  label: 'Notes',
  path: '/notes',
  title: 'Notes | Ignisia Labs',
  description:
    'Short studio notes from Ignisia Labs about what it ships and how: the free courses on this site, Docket pricing, Prepd and this plain static site.',
  heading: 'Notes',
} as const;

export const navLinks = [
  { label: 'Products', hash: 'products' },
  { label: coursesPage.label, path: coursesPage.path },
  { label: notesPage.label, path: notesPage.path },
] as const;

export const products = [
  {
    name: 'Docket',
    summary:
      'Booking and client payments for small businesses. A booking page, a dashboard and a pay-first flow, live at docket.ignisialabs.workers.dev.',
    url: 'https://docket.ignisialabs.workers.dev',
    status: 'live',
    fossUrl: null,
  },
  {
    name: 'Prepd',
    summary:
      'A free meal planner. Plan the week, keep count of your pantry and get a grocery list that buys only what is missing. Free to use with no paywalls, at go-prepd.vercel.app.',
    url: 'https://go-prepd.vercel.app',
    status: 'live',
    fossUrl: 'https://github.com/ignisia-labs-official/prepd',
  },
  {
    name: 'RustPaper',
    summary:
      'Free live wallpapers for Windows 10 and 11, written in Rust. An early build in development: the Windows parts have not been run on Windows yet. Code and releases are on GitHub.',
    url: 'https://github.com/ignisia-labs-official/RustPaper',
    status: 'wip',
    fossUrl: 'https://github.com/ignisia-labs-official/RustPaper',
  },
] as const;

export const principles = [
  {
    title: 'Small focused tools that do one job properly.',
    detail:
      'We make simple web apps and services for small businesses and everyday people: booking and client payments with Docket, meal planning with Prepd, live wallpapers with RustPaper, and free courses for people who build software on their own.',
  },
  {
    title: 'Simple pricing and no dark patterns.',
    detail:
      'Free stays free, paid tools show one clear price and a free trial, and nothing important sits behind a surprise paywall.',
  },
  {
    title: 'Works on a phone first.',
    detail:
      'The important parts are easy to use on a small screen, quick to learn and calm to use.',
  },
] as const;

export const about = {
  lead: 'Ignisia Labs is a small software studio with one solo builder. We make sharp, simple tools for small businesses and everyday people.',
  paragraphs: [
    'Our work covers booking and client payments, meal planning, live wallpapers and free courses for people who build software on their own. Docket, Prepd and RustPaper are our own products, and the courses are open to anyone. RustPaper is an early build in development.',
    'We build each tool around one job, test it on a phone first and keep the price simple. No dark patterns. No clutter. If a feature does not help the job, it stays out.',
  ],
} as const;

export const faq = [
  {
    question: 'How does a small studio run several products at once?',
    answer:
      'Ignisia Labs has one solo builder, and he builds and runs Docket and Prepd himself, and works on RustPaper, an early open-source build. Each product is kept small and focused on one job, which makes it easier to build, test and look after. The studio stays small on purpose.',
  },
  {
    question: 'Is Prepd really free, and why?',
    answer:
      'Yes. Prepd is free to use with no paywalled features, and it works offline. We keep it free because planning the week, tracking your pantry and making a grocery list should not sit behind a paywall.',
  },
  {
    question: 'What does Docket cost, and who is it for?',
    answer:
      'Docket costs $9 per month or $70 per year, with a 14-day free trial. Several add-ons are optional: $5 per month removes the site watermark, $10 per month lifts the client limit to unlimited and gives 10 collaborators, $2 per month is charged per extra collaborator, and $20 per month adds in-site billing. It suits small businesses that want a booking page, a dashboard and a pay-first flow in one place.',
  },
  {
    question: 'Do I need an account or an email address to use your tools?',
    answer:
      'Not to use this site or the courses. Neither has accounts, forms or a newsletter, so you never need to sign in or leave an email address. Docket and Prepd are separate sites and explain what they need when you open them.',
  },
  {
    question: 'Do the courses cost money, and do I need an account?',
    answer:
      'No. All eight courses are live now on this site, under /courses. They are free to read and need no account. Each course has short lessons, a research page and 7 or 8 templates you can use in your own work.',
  },
  {
    question: 'How do you use AI in your work, and do you hide it?',
    answer:
      'We use AI tools in our everyday software work, for example to draft text, do research and check code, and we do not hide it. A person still makes the decisions and checks the result. AI workflows are also one of the eight course topics.',
  },
  {
    question: 'Can I ask you to build something for me?',
    answer: `This site does not offer custom builds. If you have a question or an idea, send an email to ${site.contact}.`,
  },
] as const;

export const notes = [
  {
    date: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'The courses are live and free on this site',
    paragraphs: [
      'All eight Ignisia Courses are live now on this site, under /courses. The library is free to read, and it needs no account and no forms.',
      'Each course has short lessons, a research page and 7 or 8 templates you can use in your own work. The eight topics run from offline-first web apps to shipping a real product safely.',
    ],
    links: [
      {
        label: 'Browse the courses',
        href: coursesPage.path,
        external: false,
      },
    ],
  },
  {
    date: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'Docket keeps one clear price',
    paragraphs: [
      'Docket costs $9 per month or $70 per year, and every plan starts with a 14-day free trial.',
      'Some add-ons are optional: $5 per month removes the site watermark, $10 per month lifts the client limit to unlimited and gives 10 collaborators, $2 per month is charged per extra collaborator, and $20 per month adds in-site billing.',
      'We kept one clear price because small businesses do not want to compare five plans. Docket gives them a booking page, a dashboard and a pay-first flow, and the price should be just as simple.',
    ],
    links: [
      {
        label: 'Open Docket',
        href: products[0].url,
        external: true,
      },
    ],
  },
  {
    date: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'Prepd is free forever, with no paywall',
    paragraphs: [
      'Prepd is free to use, and it stays free. There are no paywalled features and no paid tier.',
      'Prepd plans your week, keeps count of your pantry and builds a grocery list that buys only what is missing. It also works offline.',
      'We keep it free because a meal planner should not sit behind a paywall. Planning the week is a basic job, not a premium one.',
    ],
    links: [
      {
        label: 'Open Prepd',
        href: products[1].url,
        external: true,
      },
    ],
  },
  {
    date: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'This site is plain on purpose',
    paragraphs: [
      'This site is a plain static site. It has no accounts, no forms and no newsletter.',
      'There is no analytics, no advertising pixel and no tracking script. The site sets no cookies. Cloudflare Pages, our host, may keep basic request logs to run and protect the site, as our Cookie Policy explains.',
      'If you want to reach us, email goprepd.official@gmail.com.',
    ],
    links: [
      {
        label: 'Email the studio',
        href: contactHref,
        external: false,
      },
    ],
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
