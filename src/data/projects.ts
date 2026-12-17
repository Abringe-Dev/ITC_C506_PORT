export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Application' | 'Academic Research' | 'Coursework Lab';
  year: string;
  summary: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  demoUrl?: string;
  internalRoute?: string;
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: 'itc-c506-eportfolio',
    title: 'Personal Academic ePortfolio (Exercise #WW-P1)',
    category: 'Web Application',
    year: '2026',
    summary:
      'A responsive, dark-minimalist academic ePortfolio built for ITC-C506: Predictive Modeling. Designed with modular TypeScript data files so new laboratory exercises, reflections, and course artifacts can be added cleanly throughout the semester.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router'],
    image: '/images/project-eportfolio.svg',
    imageAlt:
      'Dark minimalist wireframe diagram of the Personal Academic ePortfolio showing the fixed left sidebar and ITC-C506 course section',
    githubUrl: 'https://github.com/Abringe-Dev',
    internalRoute: '/itc-c506',
    featured: true,
  },
  {
    id: 'predictive-modeling-2026-article',
    title: 'Predictive Modeling in the 2026 Business Landscape',
    category: 'Academic Research',
    year: '2026',
    summary:
      'An academic synthesis examining how enterprises integrate predictive models into operations for real-time decision-making and operational resilience, drawing on peer-reviewed 2023–2024 literature and connecting findings to ITC-C506.',
    technologies: ['Predictive Analytics', 'Literature Synthesis', 'APA Citation', 'ITC-C506'],
    image: '/images/project-predictive.svg',
    imageAlt:
      'Time-series forecasting chart illustrating observed operational telemetry transitioning into a machine learning forecast with confidence intervals',
    internalRoute: '/itc-c506#article',
    featured: true,
  },
  {
    id: 'java-oop-academic-labs',
    title: 'Java Object-Oriented Programming Coursework',
    category: 'Coursework Lab',
    year: '2025',
    summary:
      'Structured Java programming exercises practicing encapsulation, interfaces, collections, exception handling, and modular console workflows aligned with the Pearson IT Specialist — Java curriculum.',
    technologies: ['Java', 'OOP', 'Collections Framework', 'Git'],
    image: '/images/project-java.svg',
    imageAlt:
      'Object-oriented architecture diagram illustrating a Java Serviceable interface implemented by RecordRepository and ValidationEngine classes',
    githubUrl: 'https://github.com/Abringe-Dev',
    featured: false,
  },
  {
    id: 'relational-database-sql-labs',
    title: 'Relational Database Design & SQL Querying Labs',
    category: 'Coursework Lab',
    year: '2025',
    summary:
      'Entity-relationship modeling, Third Normal Form (3NF) schema normalization, referential integrity constraints, and analytical JOIN/aggregation queries aligned with the Pearson IT Specialist — Databases track.',
    technologies: ['SQL', 'ER Modeling', '3NF Normalization', 'Relational Databases'],
    image: '/images/project-database.svg',
    imageAlt:
      'Entity-relationship diagram showing Students, Enrollments, and Courses tables connected with primary and foreign key relationships',
    githubUrl: 'https://github.com/Abringe-Dev',
    featured: false,
  },
];
