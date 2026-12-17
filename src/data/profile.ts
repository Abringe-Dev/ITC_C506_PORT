export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
  handle: string;
}

export interface AcademicHighlight {
  label: string;
  value: string;
  detail: string;
}

export const profile = {
  fullName: 'John Mark Abringe',
  shortName: 'John Mark',
  headline: '3rd Year BSIT Student · President, JPCS – JRU Chapter',
  university: 'Jose Rizal University',
  program: 'Bachelor of Science in Information Technology (BSIT)',
  yearLevel: '3rd Year',
  leadershipRole: 'President, Junior Philippine Computer Society – Jose Rizal University Chapter',
  email: 'johnmark.abringe@my.jru.edu',
  location: 'Mandaluyong City, Metro Manila, Philippines',
  profileImage: '/images/profile.jpg',
  profileImageAlt:
    'Portrait photograph of John Mark Abringe wearing the Junior Philippine Computer Society – Jose Rizal University Chapter polo shirt',
  heroBio: [
    "I'm a 3rd Year BSIT student at Jose Rizal University and currently serving as the President of the Junior Philippine Computer Society – Jose Rizal University Chapter.",
    'Passionate about software engineering, relational data systems, and AI engineering, I use this ePortfolio to document my coursework, certifications, and ITC-C506: Predictive Modeling learning records.',
  ],
  socials: [
    {
      label: 'github',
      href: 'https://github.com/Abringe-Dev',
      external: true,
      handle: 'github.com/Abringe-Dev',
    },
    {
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/john-mark-abringe-9b79713a1',
      external: true,
      handle: 'linkedin.com/in/john-mark-abringe-9b79713a1',
    },
    {
      label: 'email',
      href: 'mailto:johnmark.abringe@my.jru.edu',
      external: false,
      handle: 'johnmark.abringe@my.jru.edu',
    },
  ] satisfies SocialLink[],
  highlights: [
    {
      label: 'PROGRAM',
      value: 'BSIT · 3rd Year',
      detail: 'Jose Rizal University',
    },
    {
      label: 'LEADERSHIP',
      value: 'President',
      detail: 'JPCS – JRU Chapter',
    },
    {
      label: 'RECOGNITION',
      value: "Dean's List",
      detail: 'SY 2025–2026',
    },
    {
      label: 'ACTIVE COURSE',
      value: 'ITC-C506',
      detail: 'Predictive Modeling',
    },
  ] satisfies AcademicHighlight[],
};
