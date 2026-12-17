export interface TimelineEntry {
  period: string;
  title: string;
  institution: string;
  category: 'Education' | 'Academic Honor' | 'Leadership' | 'Milestone' | 'Involvement';
  description: string;
  tags?: string[];
}

export const aboutContent = {
  intro:
    'I am John Mark Abringe, a third-year Bachelor of Science in Information Technology (BSIT) student at Jose Rizal University, currently serving as the President of the Junior Philippine Computer Society – Jose Rizal University Chapter (JPCS – JRU Chapter). My academic focus sits at the intersection of software engineering, database systems, and artificial intelligence—building reliable applications while studying how data-driven models support real-world decision-making.',
  educationalBackground:
    'At Jose Rizal University, my BSIT curriculum has grounded me in core computing fundamentals, object-oriented programming in Java, relational database design, web development, and predictive modeling under ITC-C506. Alongside formal coursework and student leadership in JPCS – JRU Chapter, I validate my technical foundations through industry-recognized certifications from CompTIA, Pearson IT Specialist, and Cognizant.',
  interestsAndAspirations:
    'I aspire to work as a software engineer and AI engineer who bridges production application development with applied machine learning. Rather than treating models and software as separate disciplines, I am interested in how clean data pipelines, well-structured databases, and transparent predictive models come together inside dependable systems.',
  learningApproach: [
    {
      title: 'Fundamentals First',
      description:
        'Strong software and AI systems depend on solid computer science basics—clear data modeling, structured object-oriented design, and verifiable logic before adding complexity.',
    },
    {
      title: 'Documentation as Learning',
      description:
        'Writing structured notes, reflections, and reproducible academic artifacts helps turn lecture concepts into lasting engineering habits.',
    },
    {
      title: 'Collaborative Leadership',
      description:
        'Serving as President of JPCS – JRU Chapter reinforces that strong engineering is also about teamwork, mentoring peers, and sharing technical knowledge across the student community.',
    },
  ],
};

export const academicJourney: TimelineEntry[] = [
  {
    period: 'Present',
    title: 'President — Junior Philippine Computer Society (JPCS)',
    institution: 'Junior Philippine Computer Society – Jose Rizal University Chapter',
    category: 'Leadership',
    description:
      'Currently serving as Chapter President, leading student-focused computing initiatives, coordinating technical and academic activities, and fostering collaboration among BSIT and computing students at Jose Rizal University.',
    tags: ['Student Leadership', 'JPCS – JRU Chapter', 'Community Building'],
  },
  {
    period: 'SY 2025–2026',
    title: "Dean's List Recognition",
    institution: 'Jose Rizal University — College of Computer Studies and Engineering',
    category: 'Academic Honor',
    description:
      "Recognized on the Dean's List for School Year 2025–2026 in acknowledgment of consistent academic performance across BSIT coursework.",
    tags: ["Dean's List", 'Academic Excellence', 'BSIT'],
  },
  {
    period: 'Present (3rd Year)',
    title: 'Bachelor of Science in Information Technology (BSIT)',
    institution: 'Jose Rizal University',
    category: 'Education',
    description:
      'Currently completing third-year BSIT coursework with a focus on software engineering, database management, web technologies, and predictive modeling (ITC-C506).',
    tags: ['Software Engineering', 'Predictive Modeling', 'Databases'],
  },
  {
    period: '2025–2026',
    title: 'Industry Certification Milestones',
    institution: 'CompTIA · Pearson IT Specialist · Cognizant',
    category: 'Milestone',
    description:
      'Earned technical credentials spanning IT Fundamentals (CompTIA ITF+), Databases (Pearson), Java (Pearson), and Prompt Engineering (Cognizant) to reinforce classroom instruction with standardized benchmarks.',
    tags: ['CompTIA ITF+', 'Pearson Java', 'Pearson Databases', 'Prompt Engineering'],
  },
  {
    period: 'Ongoing',
    title: 'Technical Practice & Open-Source Portfolio Building',
    institution: 'Independent & Academic Coursework (GitHub)',
    category: 'Involvement',
    description:
      'Maintaining version-controlled coursework, web interfaces, and ITC-C506 learning records on GitHub to practice clean code organization, responsive accessibility, and reproducible documentation.',
    tags: ['Git & GitHub', 'Web Accessibility', 'Academic Documentation'],
  },
];
