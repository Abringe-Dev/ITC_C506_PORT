export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  dateAwarded: string;
  focus: string;
  credentialType: 'Certification' | 'Technical Training';
  image: string;
  imageAlt: string;
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Java', 'SQL', 'Python (ITC-C506)', 'TypeScript', 'JavaScript', 'HTML5 / CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'Tailwind CSS', 'Vite', 'pandas (Learning)', 'scikit-learn (Learning)'],
  },
  {
    category: 'Databases & Data Foundations',
    items: [
      'Relational Database Design',
      'ER Modeling & Normalization (3NF)',
      'SQL Queries & Aggregations',
      'Data Cleaning & Exploratory Analysis',
    ],
  },
  {
    category: 'AI, Tools & Workflow',
    items: [
      'Prompt Engineering',
      'Git & GitHub',
      'VS Code',
      'Jupyter Notebooks',
      'IT Fundamentals & Troubleshooting',
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'CompTIA IT Fundamentals (ITF+)',
    issuer: 'CompTIA',
    dateAwarded: 'December 2, 2024',
    focus:
      'Core IT concepts, infrastructure, software development basics, database fundamentals, and security.',
    credentialType: 'Certification',
    image: '/images/certs/comptia-itf.jpg',
    imageAlt:
      'CompTIA IT Fundamentals (ITF+) official certification awarded to John Mark Madrid Abringe on December 2, 2024',
  },
  {
    title: 'IT Specialist — Databases',
    issuer: 'Pearson (Certiport)',
    dateAwarded: 'May 6, 2026',
    focus:
      'Relational database design, data manipulation, SQL querying, normalization, and database administration concepts.',
    credentialType: 'Certification',
    image: '/images/certs/pearson-databases.jpg',
    imageAlt:
      'Information Technology Specialist — Databases certificate from Pearson and Certiport awarded to Abringe John Mark Madrid on May 6, 2026',
  },
  {
    title: 'IT Specialist — Java',
    issuer: 'Pearson (Certiport)',
    dateAwarded: 'November 12, 2025',
    focus:
      'Object-oriented programming principles, Java syntax, control structures, exception handling, and modular code design.',
    credentialType: 'Certification',
    image: '/images/certs/pearson-java.jpg',
    imageAlt:
      'Information Technology Specialist — Java certificate from Pearson and Certiport awarded to Abringe John Mark Madrid on November 12, 2025',
  },
  {
    title: 'AI for Impact: Prompt Engineering Workshop',
    issuer: 'Cognizant Outreach (in collaboration with WiSTEM2D)',
    dateAwarded: 'September 19, 2025',
    focus:
      'Structured prompt design, iterative refinement, reasoning patterns, and responsible application of generative AI tools for financial wellbeing.',
    credentialType: 'Technical Training',
    image: '/images/certs/cognizant-prompt-engineering.jpg',
    imageAlt:
      'Cognizant Certificate of Participation for John Mark Abringe in the AI for Impact: Prompt Engineering Workshop held at Jose Rizal University on September 19, 2025',
  },
];
