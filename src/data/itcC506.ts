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
  article: {
    title: 'The Critical Importance of Predictive Modeling in the 2026 Business Landscape',
    author: 'John Mark Abringe',
    course: 'ITC-C506: Predictive Modeling · Jose Rizal University',
    date: '2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'Predictive Modeling',
        paragraphs: [
          'Imagine a growing local online clothing shop getting ready for a major payday sale weekend. To avoid spending too much upfront, the owner plays it safe and orders only a small batch of their bestselling jackets. Once the sale goes live, orders pour in faster than expected. By Saturday afternoon, the most popular sizes are already sold out, restocks from the supplier will take a week to arrive, and eager buyers end up checking out from a rival store instead. Potential sales slip away simply because the business was guessing instead of looking ahead. That gap between what a business expects and what actually happens is where predictive modeling proves its worth.',
          'So what is predictive modeling in simple terms? It is a data-driven way of using past records to make smart estimates about what is likely to happen next. Instead of relying on gut feeling alone, statistical methods or machine learning models study historical data—like past sales, customer habits, or delivery times—to find patterns and connections. Once the model learns from those patterns, it can look at fresh data and give a clear picture of likely future outcomes.',
          'In 2026, where business moves fast and AI tools are everywhere, predictive modeling matters more than ever. Companies can no longer afford to wait for end-of-month reports just to find out that something went wrong weeks ago. Businesses today deal with sudden shifts in customer demand, tight delivery schedules, and unexpected supply delays. Predictive models help teams make real-time decisions while there is still time to act, rather than reacting after money and customer trust are already lost.',
          'One of the clearest everyday uses of predictive modeling is demand forecasting—which directly solves the problem of the online clothing shop from earlier. In a large review of 119 studies on supply chain demand forecasting, Douaioui, Oucheikh, Benmoussa, and Mabrouki (2024) found that interest in AI-based forecasting grew rapidly in recent years, with about 73 percent of the studies published between 2021 and 2024. Their review shows that older, simpler formulas often struggle when buyer behavior changes quickly. By contrast, machine learning and deep learning models—such as neural networks built for time-based data—produce more accurate forecasts with smaller errors. When a business can forecast demand more reliably, it avoids running out of popular products, cuts down on wasted overstock, and plans its deliveries much more smoothly (Douaioui et al., 2024).',
          'Predictive modeling is also used to spot operational risks before they turn into major disruptions. Aljohani (2023) studied how combining predictive analytics with machine learning helps companies manage supply chain risks in real time. By using time-based forecasting, unusual-activity detection, and even text analysis on outside updates like news or shipping alerts, businesses can see early warning signs of delays or bottlenecks. Instead of getting blindsided by a late shipment, managers can adjust routes, prepare backup suppliers, or update inventory plans right away—saving both time and money (Aljohani, 2023).',
          'At the bigger picture level, this kind of foresight builds operational resilience—the ability of a business to stay steady and recover quickly when surprises hit. Alkhatib and Momani (2023) surveyed 372 managers across 71 manufacturing companies and confirmed that resilient practices like flexibility, fast response, and strong teamwork directly improve business performance. Just as important, their study showed that digital technologies make those resilient practices even stronger (Alkhatib & Momani, 2023).',
          'Of course, predictive models are not magic. They cannot remove every bit of uncertainty, and their predictions are only as good as the data fed into them. Still, they give businesses a much stronger foundation than guessing or playing it too safe. For that local online clothing shop, a simple forecasting model could have meant having the right sizes in stock before the payday rush—and keeping those sales instead of losing them to competitors.',
        ],
      },
      {
        heading: 'Expectations',
        paragraphs: [
          'Reading about predictive modeling changed the way I look at everyday business problems. A lot of issues that look like plain bad luck—like empty shelves, sudden delays, or losing loyal customers—are often problems that existing data could have warned a company about early on. As a 3rd Year BSIT student at Jose Rizal University, I want to go beyond just understanding how these models work on paper and learn how to actually build them.',
          'So far, most of my hands-on technical foundation has been in Java programming, relational databases and SQL, and prompt engineering. Because of my background in databases, I already know how important clean, well-organized records are. In ITC-C506, I am excited to take that foundation a step further by learning how to turn raw historical data into working predictive models. I am especially interested in practicing time-series demand forecasting and classification models, since both solve real problems that local and growing businesses face every day.',
          'On the tools side, I expect to build my skills in Python—using libraries like pandas for cleaning and preparing data, and scikit-learn for training and testing models. Since a model is only useful if we can trust its numbers, I also want to practice checking model accuracy properly and understanding when a prediction might be off. In the future, I also want to learn how to connect model outputs to simple web interfaces or dashboards so non-technical users can easily read the results as new data comes in.',
          'Overall, I hope ITC-C506 helps me bridge the gap between software development and applied AI. By the end of the course, I want to be confident in preparing datasets, building and testing reliable predictive models, and explaining the results in plain language—so I can help future teams and clients make smarter decisions based on real evidence instead of guesswork.',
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
