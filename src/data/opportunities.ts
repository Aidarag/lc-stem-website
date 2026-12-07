/**
 * Every listing on /opportunities lives in this file.
 *
 * To add one: copy an entry in `opportunities`, give it a unique `id`, and set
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

export const opportunities: Opportunity[] = [
  // Internships
  {
    id: 'doe-suli-summer-2027',
    title: 'Science Undergraduate Laboratory Internships (SULI), Summer 2027',
    organization: 'U.S. Department of Energy',
    description: 'A paid summer placement on a research project at a Department of Energy national laboratory.',
    eligibility: 'U.S. citizens and permanent residents, 18 or older, with a 3.0 GPA, one completed college semester, and at least 12 credit hours (6 in STEM).',
    departments: ['cis', 'biology', 'mathematics'],
    category: 'internships',
    deadline: 'January 6, 2027, 5:00 PM ET',
    action: 'Apply',
    url: 'https://science.osti.gov/wdts/suli/How-to-Apply',
    expiresOn: '2027-01-06',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'nih-sip-2027',
    title: 'NIH Summer Internship Program 2027',
    organization: 'National Institutes of Health',
    description: 'A paid summer working alongside scientists in an NIH biomedical research group.',
    eligibility: 'U.S. citizens and permanent residents enrolled at least half-time in an accredited college, and 18 by September 30, 2027.',
    departments: ['biology'],
    category: 'internships',
    deadline: 'January 26, 2027, 12:00 PM ET',
    eventDate: 'Between May 10 and August 31, 2027',
    action: 'Apply',
    url: 'https://www.training.nih.gov/research-training/pb/sip/',
    expiresOn: '2027-01-26',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'nasa-ostem-summer-2027',
    title: 'NASA OSTEM Internships, Summer 2027',
    organization: 'NASA',
    description: 'A paid 10-week project with a NASA mentor. Project topics vary by center.',
    eligibility: 'U.S. citizens, 18 or older by the start date, enrolled in a degree program with a 3.0 GPA. All majors.',
    departments: ['cis', 'biology', 'mathematics'],
    category: 'internships',
    deadline: 'March 1, 2027, 11:59 PM ET',
    action: 'Apply',
    url: 'https://www.nasa.gov/learning-resources/internship-programs/',
    expiresOn: '2027-03-01',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'new-york-life-actuarial-2027',
    title: '2027 Actuarial Summer Internship Program',
    organization: 'New York Life',
    description: 'Actuarial work in New York City, such as pricing new insurance and annuity products.',
    eligibility: 'Rising juniors and seniors with a 3.0 GPA. Mathematics, statistics, data science, and related majors preferred. The listing also asks for credit on at least one actuarial exam.',
    departments: ['mathematics'],
    category: 'internships',
    deadline: 'Reviewed on a rolling basis',
    action: 'Apply',
    url: 'https://careers.newyorklife.com/careers/job/43396087-2027-actuarial-summer-internship-program-new-york-new-york-united-states?domain=newyorklife.com&microsite=newyorklife.com',
    expiresOn: '2027-03-31',
    verifiedOn: '2026-12-07',
  },

  // Scholarships
  {
    id: 'goldwater-2027',
    title: 'Barry Goldwater Scholarship',
    organization: 'Goldwater Scholarship Foundation',
    description: 'Up to $7,500 per academic year for students planning a research career in science, mathematics, or engineering.',
    eligibility: 'Sophomores and juniors with a 3.0 GPA who are U.S. citizens, nationals, or permanent residents. A Goldwater Campus Representative must nominate you, so talk to your department first.',
    departments: ['cis', 'biology', 'mathematics'],
    category: 'scholarships',
    deadline: 'Nominations due January 29, 2027. Campus deadlines are earlier.',
    action: 'View details',
    url: 'https://goldwaterscholarship.gov/students/',
    expiresOn: '2027-01-29',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'noaa-hollings-2027',
    title: 'Ernest F. Hollings Undergraduate Scholarship',
    organization: 'NOAA',
    description: 'Up to $9,500 per year for two years, plus a paid 10-week summer internship at a NOAA facility.',
    eligibility: 'U.S. citizens who are full-time second-year students with a 3.0 GPA, graduating between December 2028 and August 2029. Biology, mathematics, and computer and information science majors qualify.',
    departments: ['cis', 'biology', 'mathematics'],
    category: 'scholarships',
    deadline: 'January 31, 2027, 11:59 PM ET',
    action: 'Apply',
    url: 'https://www.noaa.gov/office-education/hollings-scholarship',
    expiresOn: '2027-01-31',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'nih-ugsp-2027',
    title: 'NIH Undergraduate Scholarship Program',
    organization: 'National Institutes of Health',
    description: 'Up to $20,000 per academic year. Each year of support requires a 10-week NIH summer internship and a year of full-time NIH work after graduation.',
    eligibility: 'U.S. citizens and permanent residents who will be full-time juniors or seniors, with a 3.3 GPA (or top 5% of class) and exceptional financial need certified by the financial aid office.',
    departments: ['biology'],
    category: 'scholarships',
    deadline: 'Opens January 5, 2027. Closes March 31, 2027, 12:00 PM ET.',
    action: 'View details',
    url: 'https://www.training.nih.gov/programs/ugsp',
    expiresOn: '2027-03-31',
    verifiedOn: '2026-12-07',
  },

  // Hackathons
  {
    id: 'hoyahacks-2027',
    title: 'HoyaHacks 2027',
    organization: 'Georgetown University',
    description: 'A 36-hour student hackathon on Georgetown’s campus in Washington, DC.',
    eligibility: 'College students. Use the college registration form.',
    departments: ['cis'],
    category: 'hackathons',
    eventDate: 'January 22–24, 2027',
    action: 'Register',
    url: 'https://hoyahacks.georgetown.domains/',
    expiresOn: '2027-01-24',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'mcm-icm-2027',
    title: 'Mathematical Contest in Modeling (MCM/ICM) 2027',
    organization: 'COMAP',
    description: 'A hackathon-style weekend contest. Teams choose one real-world problem, model it, and submit a solution paper.',
    eligibility: 'Undergraduate teams of one to three from the same school, registered by an advisor from that school. $100 per team.',
    departments: ['mathematics'],
    category: 'hackathons',
    deadline: 'January 28, 2027, 3:00 PM ET',
    eventDate: 'January 28 – February 1, 2027',
    action: 'Register',
    url: 'https://www.contest.comap.com/undergraduate/contests/mcm/instructions.php',
    expiresOn: '2027-01-28',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'hack-ncstate-2027',
    title: 'Hack_NCState 2027',
    organization: 'NC State University',
    description: 'A free 24-hour hackathon in Raleigh with workshops, hardware, and meals included. Registration opens soon.',
    eligibility: 'Undergraduate and graduate students from any college or university. All majors.',
    departments: ['cis', 'mathematics'],
    category: 'hackathons',
    eventDate: 'February 6–7, 2027',
    action: 'View details',
    url: 'https://hackncstate.org/',
    expiresOn: '2027-02-07',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'hackrare-2027',
    title: 'HackRare 2027: A Rare Disease Hackathon',
    organization: 'HackRare',
    description: 'A free weekend at Harvard University building solutions to rare disease challenges. Travel funding applications are due January 29.',
    eligibility: 'Teams of two to five undergraduate or graduate students with .edu email addresses. First come, first served.',
    departments: ['cis', 'biology'],
    category: 'hackathons',
    deadline: 'February 14, 2027, 11:59 PM ET',
    eventDate: 'February 27–28, 2027',
    action: 'Register',
    url: 'https://www.hackrare.org/the-hackathon',
    expiresOn: '2027-02-14',
    verifiedOn: '2026-12-07',
  },

  // Research
  {
    id: 'fred-hutch-surp-2027',
    title: 'Summer Undergraduate Research Program 2027',
    organization: 'Fred Hutch Cancer Center',
    description: 'A nine-week research internship in Seattle with a $7,304 stipend and up to $450 for travel. Housing is not included.',
    eligibility: 'U.S. citizens and permanent residents entering the summer before their final undergraduate year.',
    departments: ['biology'],
    category: 'research',
    deadline: 'January 8, 2027, midnight PT',
    action: 'Apply',
    url: 'https://www.fredhutch.org/en/education-training/undergraduate-students/summer-undergraduate-research-program.html',
    expiresOn: '2027-01-08',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'nitmb-surp-2027',
    title: 'NITMB Summer Undergraduate Research Program',
    organization: 'National Institute for Theory and Mathematics in Biology',
    description: 'Eight weeks of lab or computational research in Chicago where mathematics meets biology. Includes a stipend, housing, and meal plan.',
    eligibility: 'Freshmen, sophomores, and juniors at U.S. institutions interested in biology, mathematics, computer science, or data science. International students need a valid J-1 visa.',
    departments: ['cis', 'biology', 'mathematics'],
    category: 'research',
    deadline: 'January 31, 2027, 11:59 PM',
    eventDate: 'June 21 – August 13, 2027',
    action: 'Apply',
    url: 'https://www.nitmb.org/summer-undergraduate-research-program/',
    expiresOn: '2027-01-31',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'fsu-math-reu-2027',
    title: 'REU 2027: Applied Mathematics in Real World Applications',
    organization: 'Florida State University',
    description: 'An eight-week research program in Tallahassee with a $5,400 stipend, free housing, and travel support.',
    eligibility: 'U.S. citizens and permanent residents, preferably in their second or third year, with a B or higher in the calculus series, linear algebra, and differential equations.',
    departments: ['mathematics'],
    category: 'research',
    deadline: 'January 31, 2027',
    eventDate: 'May 17 – July 10, 2027',
    action: 'Apply',
    url: 'https://artsandsciences.fsu.edu/event/reu-2027-applied-mathematics-real-world-applications',
    expiresOn: '2027-01-31',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'nyu-surp-2027',
    title: 'NYU Summer Undergraduate Research Program (SURP) 2027',
    organization: 'NYU Grossman School of Medicine',
    description: 'A summer of biomedical research in New York City. Competitive applicants usually have some lab experience.',
    eligibility: 'Students who will have finished their sophomore or junior year. Citizenship requirements are not stated on the admissions page, so confirm with the program.',
    departments: ['biology'],
    category: 'research',
    deadline: 'February 2, 2027, 5:00 PM ET',
    eventDate: 'June 1 – July 30, 2027',
    action: 'Apply',
    url: 'https://med.nyu.edu/research/vilcek-institute-graduate-biomedical-sciences/summer-undergraduate-research-program/admissions',
    expiresOn: '2027-02-02',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'brown-ai-reu-2027',
    title: 'REU: AI for Computational Creativity',
    organization: 'Brown University',
    description: 'A nine-week residential AI research program in Providence with a $6,300 stipend, housing, and travel covered.',
    eligibility: 'U.S. citizens and permanent residents enrolled in an associate or bachelor’s degree program.',
    departments: ['cis'],
    category: 'research',
    deadline: 'February 3, 2027',
    eventDate: 'June 1 – July 30, 2027',
    action: 'Apply',
    url: 'https://aireu.cs.brown.edu/',
    expiresOn: '2027-02-03',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'umd-caar-2027',
    title: 'REU-CAAR: Combinatorics, Algorithms, and AI for Real Problems',
    organization: 'University of Maryland',
    description: 'A ten-week research program with a $7,000 stipend plus room and food money. Admission is rolling, so apply early.',
    eligibility: 'Undergraduates at U.S. colleges who will still be students in Fall 2027. Non-citizens may apply, but the program may only be able to cover their housing.',
    departments: ['cis', 'mathematics'],
    category: 'research',
    deadline: 'March 1, 2027',
    eventDate: 'June 7 – August 13, 2027',
    action: 'Apply',
    url: 'https://www.cs.umd.edu/projects/reucaar/',
    expiresOn: '2027-03-01',
    verifiedOn: '2026-12-07',
  },

  // Conferences
  {
    id: 'jmm-2027',
    title: 'Joint Mathematics Meetings 2027',
    organization: 'American Mathematical Society and partners',
    description: 'A national mathematics meeting at McCormick Place in Chicago.',
    eligibility: 'Open to undergraduates. Student registration is $95 through December 15, 2026, then $115.',
    departments: ['mathematics'],
    category: 'conferences',
    eventDate: 'January 12–15, 2027',
    action: 'Register',
    url: 'https://jointmathematicsmeetings.org/meetings/national/jmm2027/jmm2027-registration',
    expiresOn: '2027-01-15',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'ncur-2027',
    title: 'National Conference on Undergraduate Research (NCUR) 2027',
    organization: 'Council on Undergraduate Research',
    description: 'Undergraduate research from every discipline, in Grand Rapids, Michigan. Presentation submissions closed December 4, 2026.',
    eligibility: 'Undergraduate students and their mentors, by registration only.',
    departments: ['cis', 'biology', 'mathematics'],
    category: 'conferences',
    deadline: 'Registration runs January 13 – March 5, 2027',
    eventDate: 'April 12–14, 2027',
    action: 'View details',
    url: 'https://www.cur.org/events-services/ncur/',
    expiresOn: '2027-03-05',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'maa-southeastern-2027',
    title: 'MAA Southeastern Section Meeting 2027',
    organization: 'Mathematical Association of America',
    description: 'The regional mathematics meeting, hosted by Georgia Southern University in Statesboro, Georgia.',
    eligibility: 'See the meeting page for student participation. Registration details are still to be posted.',
    departments: ['mathematics'],
    category: 'conferences',
    eventDate: 'March 18–20, 2027',
    action: 'View details',
    url: 'https://southeastern.maa.org/events/2027-section-meeting',
    expiresOn: '2027-03-20',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'asb-2027',
    title: 'Association of Southeastern Biologists Annual Meeting 2027',
    organization: 'Association of Southeastern Biologists',
    description: 'A regional biology meeting in Winston-Salem, North Carolina, with student awards for talks and posters.',
    eligibility: 'Open to students. The student member rate is $160 through February 24, 2027, then $210.',
    departments: ['biology'],
    category: 'conferences',
    deadline: 'Abstracts due January 20, 2027',
    eventDate: 'March 31 – April 3, 2027',
    action: 'Register',
    url: 'https://www.sebiologists.org/asb-2027.html',
    expiresOn: '2027-04-03',
    verifiedOn: '2026-12-07',
  },
  {
    id: 'nsbe-2027',
    title: 'NSBE 2027 Annual Convention',
    organization: 'National Society of Black Engineers',
    description: 'A national STEM convention in Boston for students, professionals, and educators.',
    eligibility: 'Students through professionals. Member rates require an active NSBE membership.',
    departments: ['cis'],
    category: 'conferences',
    eventDate: 'March 31 – April 4, 2027',
    action: 'Register',
    url: 'https://convention.nsbe.org/',
    expiresOn: '2027-04-04',
    verifiedOn: '2026-12-07',
  },
];

/** Current listings for one department and category, soonest to close first. */
export function getOpportunities(department: Department['slug'], category: Category['slug']): Opportunity[] {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  return opportunities
    .filter((o) => o.category === category && o.departments.includes(department) && o.expiresOn >= today)
    .sort((a, b) => a.expiresOn.localeCompare(b.expiresOn));
}
