export type AcademicTerm = 'Prelim' | 'Midterm' | 'Final';

export interface TermMeta {
  id: AcademicTerm;
  label: string;
  focus: string;
}

export interface CourseModule {
  code: string;
  title: string;
  topics: string[];
  status: 'Completed' | 'In Progress' | 'Upcoming';
}

export interface LabActivity {
  id: string;
  term: AcademicTerm;
  code: string;
  title: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  summary: string;
  deliverable?: string;
  link?: string;
}

export const academicTerms: TermMeta[] = [
  {
    id: 'Prelim',
    label: 'Prelim Term',
    focus: 'Foundations of Predictive Modeling, ePortfolio Setup & Literature Synthesis',
  },
  {
    id: 'Midterm',
    label: 'Midterm',
    focus: 'Data Preprocessing, Exploratory Data Analysis & Supervised Learning Models',
  },
  {
    id: 'Final',
    label: 'Final Term',
    focus: 'Time-Series Forecasting, Model Evaluation & Final Predictive Modeling Output',
  },
];

export interface CourseReflection {
  id: string;
  date: string;
  title: string;
  content: string;
}

export interface CourseArtifact {
  id: string;
  title: string;
  type: 'Web Portfolio' | 'Research Article' | 'Dataset / Notebook' | 'Lab Report';
  date: string;
  description: string;
  href?: string;
  status: 'Available' | 'Pending Upload';
}

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface ArticleReference {
  citation: string;
  doiUrl: string;
}

export const itcC506Course = {
  code: 'ITC-C506',
  title: 'Predictive Modeling',
  institution: 'Jose Rizal University — BSIT (3rd Year)',
  exerciseRef: 'Exercise #WW-P1: Creating ePortfolio',
  introduction:
    'ITC-C506 (Predictive Modeling) introduces the principles, statistical foundations, and machine learning workflows used to transform historical and streaming data into actionable forecasts. This dedicated course page serves as my structured academic repository for tracking syllabus topics, laboratory exercises, practical modeling projects, reflections, and downloadable or linkable artifacts across the semester.',
  objectives: [
    'Understand the end-to-end predictive modeling lifecycle, from problem framing and data preparation to model validation and deployment.',
    'Apply data preprocessing, exploratory data analysis (EDA), and feature engineering techniques to structured datasets.',
    'Build, tune, and compare supervised learning models for regression, classification, and time-series forecasting tasks.',
    'Evaluate predictive performance rigorously using appropriate error and classification metrics (such as MAE, RMSE, R-squared, precision, recall, and cross-validation).',
    'Communicate model findings, limitations, and business implications clearly through reproducible documentation and ethical analytical judgment.',
  ],
  modules: [
    {
      code: 'MOD-01',
      title: 'Foundations of Predictive Modeling & Business Context',
      topics: [
        'Descriptive vs. predictive vs. prescriptive analytics',
        'Problem framing and target variable definition',
        'ePortfolio setup and research synthesis (Exercise #WW-P1)',
      ],
      status: 'In Progress',
    },
    {
      code: 'MOD-02',
      title: 'Data Acquisition, Cleaning & Feature Engineering',
      topics: [
        'Handling missing values, outliers, and data leakage',
        'Encoding categorical features and scaling numerical inputs',
        'Exploratory data analysis (EDA) and correlation diagnostics',
      ],
      status: 'Upcoming',
    },
    {
      code: 'MOD-03',
      title: 'Supervised Regression & Classification Models',
      topics: [
        'Linear and regularized regression (Ridge, Lasso)',
        'Logistic regression, decision trees, and ensemble methods',
        'Train/validation/test splits and k-fold cross-validation',
      ],
      status: 'Upcoming',
    },
    {
      code: 'MOD-04',
      title: 'Time-Series Forecasting, Evaluation & Deployment',
      topics: [
        'Trend, seasonality, and sequential forecasting baselines',
        'Error metrics (MAE, RMSE, MAPE) and residual diagnostics',
        'Model interpretability, drift monitoring, and operational integration',
      ],
      status: 'Upcoming',
    },
  ] satisfies CourseModule[],
  activities: [
    {
      id: 'ww-p1',
      term: 'Prelim',
      code: 'WW-P1',
      title: 'Exercise #WW-P1: Creating Personal Academic ePortfolio',
      date: 'Prelim Term · 2026',
      status: 'Completed',
      summary:
        'Designed and developed a responsive, accessible personal academic ePortfolio with a dedicated ITC-C506 learning hub and a research-backed article on predictive modeling in the 2026 business landscape.',
      deliverable: 'Live ePortfolio Web App & Research Article',
      link: '#article',
    },
    {
      id: 'midterm-placeholder',
      term: 'Midterm',
      code: 'MID-01',
      title: 'Midterm Laboratory Exercises & Activities',
      date: 'Midterm · Upcoming',
      status: 'Planned',
      summary:
        'Dedicated Midterm workspace for exploratory data analysis (EDA), data cleaning, feature engineering, and supervised modeling laboratory exercises.',
      deliverable: 'Jupyter Notebooks & Lab Reports (To be added during Midterm)',
    },
    {
      id: 'final-placeholder',
      term: 'Final',
      code: 'FIN-01',
      title: 'Final Term Modeling Activities & Capstone Output',
      date: 'Final Term · Upcoming',
      status: 'Planned',
      summary:
        'Dedicated Final Term workspace for time-series forecasting labs, model benchmarking, residual diagnostics, and final predictive modeling deliverables.',
      deliverable: 'Final Predictive Model & Evaluation Report (To be added during Final Term)',
    },
  ] satisfies LabActivity[],
  practicalApplications: [
    {
      title: 'Operational Demand & Inventory Forecasting',
      scope: 'Planned Semester Application',
      description:
        'Applying time-series and supervised regression models to historical transaction records to anticipate demand spikes and reduce stockouts or excess holding costs.',
    },
    {
      title: 'Risk & Anomaly Early-Warning Classification',
      scope: 'Planned Semester Application',
      description:
        'Building classification pipelines that flag irregular operational patterns early so decision-makers can intervene before minor anomalies cascade into service disruptions.',
    },
  ],
  reflections: [
    {
      id: 'ref-01',
      date: 'Week 1 · Exercise #WW-P1',
      title: 'Connecting Software Foundations to Predictive Modeling',
      content:
        'Starting ITC-C506 while building this ePortfolio reinforced an important insight from the 2023–2024 literature: predictive accuracy alone does not create business value unless models sit on clean data pipelines and clear interfaces. My background in relational databases (Pearson Database Specialist) and structured Java programming gives me a practical foundation for thinking about how data enters a model and how predictions reach end users reliably.',
    },
  ] satisfies CourseReflection[],
  artifacts: [
    {
      id: 'art-01',
      title: 'ITC-C506 Personal Academic ePortfolio (Source & Live Site)',
      type: 'Web Portfolio',
      date: '2026',
      description:
        'Complete responsive ePortfolio repository organized with modular TypeScript data files for semester-long updates.',
      href: 'https://github.com/Abringe-Dev',
      status: 'Available',
    },
    {
      id: 'art-02',
      title: 'The Critical Importance of Predictive Modeling in the 2026 Business Landscape',
      type: 'Research Article',
      date: '2026',
      description:
        'Peer-reviewed literature synthesis (2023–2024) connecting real-time operational decision-making and resilience to ITC-C506.',
      href: '#article',
      status: 'Available',
    },
    {
      id: 'art-03',
      title: 'Semester Laboratory Notebooks & Datasets',
      type: 'Dataset / Notebook',
      date: 'Ongoing',
      description:
        'Dedicated archive slot for Jupyter notebooks, cleaned CSV datasets, and evaluation reports as laboratory exercises are completed.',
      status: 'Pending Upload',
    },
  ] satisfies CourseArtifact[],
  article: {
    title: 'The Critical Importance of Predictive Modeling in the 2026 Business Landscape',
    author: 'John Mark Abringe',
    course: 'ITC-C506: Predictive Modeling · Jose Rizal University',
    date: '2026',
    readingTime: '5 min read',
    sections: [
      {
        paragraphs: [
          'In the 2026 business landscape, organizations operate amid persistent market volatility, compressed product cycles, and tightly coupled global supply networks. Traditional reporting workflows that explain what happened last quarter are no longer sufficient when operational disruptions unfold within hours rather than weeks. Consequently, predictive modeling—the disciplined use of statistical methods, machine learning, and historical plus real-time data to forecast future outcomes—has moved from an experimental analytics function to a core operational capability. By embedding predictive models directly into daily enterprise workflows, businesses can make faster, evidence-based decisions while strengthening their capacity to absorb and recover from unexpected shocks.',
        ],
      },
      {
        heading: 'From Reactive Reporting to Real-Time Operational Decision-Making',
        paragraphs: [
          'Historically, enterprise business intelligence focused on descriptive dashboards and post-incident reviews. While retrospective analysis clarifies past performance, it leaves managers reacting after inventory shortages, supplier delays, or customer churn have already eroded margins. Modern predictive architectures close this gap by ingesting continuous operational telemetry—such as point-of-sale transactions, logistics tracking feeds, and external market signals—and updating risk or demand probabilities in real time.',
          'Aljohani (2023) demonstrates this transition in the context of supply chain risk management. Reviewing multi-sector applications, the study shows that integrating machine learning with predictive analytics enables organizations to identify bottlenecks and operational threats before disruptions materialize. Specifically, combining time-series forecasting, automated anomaly detection, and natural language processing (NLP) over unstructured external feeds—such as news reports and logistics alerts—gives decision-makers early visibility and faster response windows. Rather than waiting for a missed shipment to halt production, real-time scoring models trigger proactive rerouting, buffer adjustments, or supplier reallocation, measurably reducing operational costs and response latency (Aljohani, 2023).',
        ],
      },
      {
        heading: 'Strengthening Operational Resilience Through Empirical Foresight',
        paragraphs: [
          'Beyond day-to-day efficiency, predictive modeling plays a decisive role in operational resilience—an organization’s ability to anticipate disturbances, adapt under stress, and sustain performance during prolonged uncertainty. Empirical research confirms that technology-enabled resilience translates directly into measurable business outcomes. In a quantitative study of 372 supply chain managers across 71 manufacturing firms, Alkhatib and Momani (2023) examined how supply chain resilience—structured across agility, flexibility, and collaboration—affects operational performance. Their findings establish a significant positive relationship between resilience practices and operational performance, and crucially show that digital technologies play a significant moderating role that amplifies this effect (Alkhatib & Momani, 2023).',
          'For enterprises navigating 2026 conditions, this moderating effect carries an important architectural lesson: resilience is not achieved merely by holding costly safety stock or drafting static contingency plans. Instead, digital analytical capabilities multiply the value of organizational agility and collaboration by giving teams shared, forward-looking visibility. When forecasting models alert planners to an emerging demand swing or supplier bottleneck, flexible production schedules and collaborative partner networks can be mobilized deliberately rather than chaotically.',
        ],
      },
      {
        heading: 'Advances in Predictive Architectures: Evidence from 2022–2025 Research',
        paragraphs: [
          'The rapid maturation of predictive algorithms between 2022 and 2025 has further expanded what businesses can forecast accurately. In a critical bibliometric and technical review of 119 Scopus-indexed studies on demand forecasting, Douaioui, Oucheikh, Benmoussa, and Mabrouki (2024) report that roughly 73 percent of the reviewed literature was published between 2021 and 2024, reflecting an intense post-disruption shift toward AI-driven forecasting. Their micro-level synthesis highlights why classical linear statistical baselines—such as standalone autoregressive models or simple exponential smoothing—often underperform under volatile, non-linear consumer behavior and multi-variable market dependencies.',
          'By contrast, machine learning and deep learning models, including tree-based ensembles, hybrid architectures, and Long Short-Term Memory (LSTM) recurrent networks, consistently achieve lower forecasting error rates across standard evaluation metrics such as Mean Absolute Error (MAE) and Root Mean Squared Error (RMSE) (Douaioui et al., 2024). Crucially, the authors note that more accurate demand forecasts cascade across the entire operational chain: they minimize both stockouts and excess inventory holding costs, align manufacturing schedules more closely with real consumption patterns, and streamline warehouse and distribution logistics. At the same time, Douaioui et al. (2024) emphasize that technical sophistication alone is insufficient; durable enterprise value requires bridging algorithmic performance with practical operational frameworks capable of handling multi-tier data and external disruptors.',
        ],
      },
      {
        heading: 'Connecting Research to ITC-C506: Expected Skills and Technologies',
        paragraphs: [
          'Synthesizing these studies clarifies why ITC-C506 (Predictive Modeling) is an essential course in my BSIT curriculum as an aspiring software and AI engineer. The literature shows that effective predictive systems depend on both rigorous modeling discipline and sound software and data engineering. Building on my existing foundations in relational databases and Java, I expect ITC-C506 to develop my practical proficiency across the full predictive modeling workflow.',
          'Specifically, I aim to master data preparation and exploratory data analysis using Python, pandas, and NumPy—learning how to diagnose missing values, engineer meaningful domain features, and prevent data leakage before training any model. On the modeling side, I expect to gain hands-on experience with scikit-learn and statistical forecasting libraries to implement supervised regression, classification, ensemble methods, and time-series baselines inside reproducible Jupyter Notebook workflows. Equally important, I want to build rigor in model validation—applying cross-validation, interpreting MAE, RMSE, and classification trade-offs, and recognizing when a simpler, more interpretable model is preferable to a complex black-box architecture.',
          'Ultimately, the findings of Aljohani (2023), Alkhatib and Momani (2023), and Douaioui et al. (2024) demonstrate that predictive modeling in 2026 is not an isolated mathematical exercise. It is an operational backbone that connects clean data, disciplined algorithms, and human decision-making. Through ITC-C506, I intend to build the analytical skills and engineering habits needed to design transparent, reliable predictive models that help real organizations respond intelligently to uncertainty.',
        ],
      },
    ] satisfies ArticleSection[],
    references: [
      {
        citation:
          'Aljohani, A. (2023). Predictive analytics and machine learning for real-time supply chain risk mitigation and agility. Sustainability, 15(20), 15088.',
        doiUrl: 'https://doi.org/10.3390/su152015088',
      },
      {
        citation:
          'Alkhatib, S. F., & Momani, R. A. (2023). Supply chain resilience and operational performance: The role of digital technologies in Jordanian manufacturing firms. Administrative Sciences, 13(2), 40.',
        doiUrl: 'https://doi.org/10.3390/admsci13020040',
      },
      {
        citation:
          'Douaioui, K., Oucheikh, R., Benmoussa, O., & Mabrouki, C. (2024). Machine learning and deep learning models for demand forecasting in supply chain management: A critical review. Applied System Innovation, 7(5), 93.',
        doiUrl: 'https://doi.org/10.3390/asi7050093',
      },
    ] satisfies ArticleReference[],
  },
};
