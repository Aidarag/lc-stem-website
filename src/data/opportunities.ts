/**
 * Every listing on /opportunities lives in this file.
 *
 * To add one: copy the example entry below into `opportunities`, give it a unique `id`, and set
 * `departments` (one or more) and `category`. Confirm the details on the
 * official page first, then record the day you checked in `verifiedOn`.
 *
 * Listings disappear on their own the day after `expiresOn` (Eastern time).
 * Use the application deadline, or the last day of the event.
 */

export const departments = [
  { slug: 'cis', label: 'CIS', name: 'Computer Information Systems' },
  { slug: 'biology', label: 'Biology', name: 'Biology' },
  { slug: 'mathematics', label: 'Mathematics', name: 'Mathematics' },
] as const;

// `noun` completes "No Biology ___ are currently listed."
export const categories = [
  { slug: 'internships', label: 'Internships', noun: 'internships' },
  { slug: 'scholarships', label: 'Scholarships', noun: 'scholarships' },
  { slug: 'hackathons', label: 'Hackathons', noun: 'hackathons' },
  { slug: 'research', label: 'Research', noun: 'research opportunities' },
  { slug: 'conferences', label: 'Conferences', noun: 'conferences' },
] as const;

export type Department = (typeof departments)[number];
export type Category = (typeof categories)[number];

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  description: string;
  eligibility: string;
  departments: Department['slug'][];
  category: Category['slug'];
  deadline?: string;
  eventDate?: string;
  action: 'Apply' | 'Register' | 'View details';
  url: string;
  /** YYYY-MM-DD */
  expiresOn: string;
  /** YYYY-MM-DD */
  verifiedOn: string;
}

// Example entry:
// {
//   id: 'example-internship-2027',
//   title: 'Opportunity title',
//   organization: 'Sponsoring organization',
//   description: 'One or two sentences about it.',
//   eligibility: 'Who can apply.',
//   departments: ['cis', 'biology'],
//   category: 'internships',
//   deadline: 'January 31, 2027', // optional
//   eventDate: 'June 1 – July 30, 2027', // optional
//   action: 'Apply',
//   url: 'https://official-listing.example',
//   expiresOn: '2027-01-31',
//   verifiedOn: '2026-12-07',
// },
export const opportunities: Opportunity[] = [];

/** Current listings for one department and category, soonest to close first. */
export function getOpportunities(department: Department['slug'], category: Category['slug']): Opportunity[] {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  return opportunities
    .filter((o) => o.category === category && o.departments.includes(department) && o.expiresOn >= today)
    .sort((a, b) => a.expiresOn.localeCompare(b.expiresOn));
}
