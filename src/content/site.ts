// Everything a future edit is likely to touch lives in this file.

// Default Cloudflare Pages address. Change this if the project gets a different
// pages.dev name or a custom domain, then run `npm run build` again.
export const SITE_URL = 'https://ignisia-labs.pages.dev';

export const site = {
  name: 'Ignisia Labs',
  url: SITE_URL,
  tagline: 'From the first spark to a finished tool.',
  description:
    'Ignisia Labs is a small software studio. Docket handles bookings and client payments for small businesses. Prepd is a free meal planner.',
  // Placeholder only. Replace this one line when the real inbox is ready.
  contact: 'contact@ignisia.labs (placeholder)',
} as const;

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
