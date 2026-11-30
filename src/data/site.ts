/* ==========================================================================
   SITE-WIDE CONTENT
   Projects live in src/content/projects/*.yaml. Everything else on the site is set here.
   ========================================================================== */

export interface Link { label: string; url: string }

export const SHOW_DRAFTS = false; // set to true locally to preview experiments and projects marked `publish: Draft`
export const XP_VISIBLE = 5;      // experience rows shown before the "Show all" button
export const XP_VISIBLE_PHONE = 3;     // the same, on phones (a shorter home page)
export const SKILLS_VISIBLE_PHONE = 2; // skill groups shown on phones before "Show all skills"

export const SITE = {
  owner: {
    name: 'Tien Nguyen',
    initials: 'TN',
    email: 'tiendknguyen@gmail.com',
    role: 'FP&A',
    company: 'Strategic Education Inc.',
    location: 'Minneapolis, MN',
    openTo: 'Open to Bay Area, Seattle, Redmond, New York, and Boston', // optional; set to '' to hide
    /* Put the file in public/ and give its name, e.g. 'resume.pdf'. Empty hides
       every Resume link. An http(s) URL also works. */
    resume: 'resume/Tien_Nguyen_Resume.docx',
    /* A file in src/assets/, e.g. 'headshot.jpg' (resized and served as WebP).
       Empty shows an initials monogram. */
    photo: 'photo.jpeg',
    links: [
      { label: 'GitHub', url: 'https://github.com/tiendknguyen' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tiendknguyen/' }
    ] as Link[]
  },

  home: {
    headline: 'Strategic Finance, end to end.',
    intro: 'Corporate Finance · Audit · Quantitative Analysis',
    featuredTitle: 'Projects.'
  },

  projectsPage: {
    title: 'Projects.',
    intro: 'Things I have built, and what I learned.'
  },

  about: {
    statement: 'A sharp analytical mindset and a keen eye for detail.', // optional; set to '' to remove
    body: 'Well versed in Python, Java, Excel, and SQL, I unlock the potential of complex datasets. Join me on this portfolio journey to discover how I apply my skills in finance, programming, and data analytics to uncover patterns and provide actionable insights!', // optional paragraph under the statement
    link: { label: 'Full experience on LinkedIn', url: 'https://www.linkedin.com/in/tiendknguyen/' } as Link | undefined
  },

  /* Compact timeline in the About section, beside Skills. Dates as 'YYYY-MM'
     (or just 'YYYY'). Leave `end` empty for a current role. Rows sort
     automatically, most recent first. Empty the list to hide the section. */
  experienceTitle: 'Experience',
  experience: [
    { role: 'Financial Analyst', org: 'Strategic Education, Inc.', team: 'Rotation: Digital Analytics & FP&A', location: 'Minneapolis, MN', start: '2025-06', end: '' },
    { role: 'Internal Audit Intern', org: 'Strategic Education, Inc.', team: 'IT Audit', location: 'Minneapolis, MN', start: '2024-06', end: '2025-05' },
    { role: 'Research Intern', org: 'Centurion Financial Strategies', location: 'Bloomington, MN', start: '2023-08', end: '2023-09' },
    { role: 'Teaching Assistant', org: 'University of Minnesota', team: 'Finance Fundamentals, Modeling Business Scenarios in Excel', location: 'Minneapolis, MN', start: '2022-09', end: '2024-12' }
  ] as { role: string; org: string; team?: string; location?: string; start: string; end: string }[],

  /* Grouped list in the About section, beside Experience. Empty the list to hide it. */
  skillsTitle: 'Skills',
  /* Highlighted in the list: the core skills. Names
     must match items below exactly. */
  keySkills: ['Python', 'SQL', 'Java', 'Microsoft Excel', 'Power BI', 'GCP (BigQuery)'],
  skills: [
    { group: 'Programming', items: ['SQL', 'Python', 'Java', 'C', 'Assembly', 'OCaml'] },
    { group: 'Libraries', items: ['Pandas', 'NumPy', 'Matplotlib'] },
    { group: 'Tools', items: ['Microsoft Excel', 'Power BI', 'GCP (BigQuery)', 'Git'] },
    { group: 'Finance', items: ['Financial Modeling', 'Forecasting', 'DCF', 'WACC', 'CAPM', 'Bloomberg', 'Morningstar'] },
    { group: 'Audit', items: ['ITGC', 'SOX', 'SDLC'] }
  ],

  contact: {
    headline: 'Get in touch.',
    body: 'Email is the fastest way to reach me.',
    cta: 'Email me'
  }
};
