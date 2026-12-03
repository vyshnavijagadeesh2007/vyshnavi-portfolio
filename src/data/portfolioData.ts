export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  location: string;
  coursework: string[];
  highlights: string[];
}

export type SkillCategory = 'all' | 'languages' | 'aiml' | 'web';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  focus: string;
  tools: string;
}

export type ProjectCategory = 'all' | 'ml' | 'nlp' | 'analytics';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  domain: string;
  stack: string[];
  image: string;
  imageAlt: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  architecturePoints: string[];
  repositoryPlaceholder: string;
}

export const PROFILE_DATA = {
  name: 'Vyshnavi J',
  headline: 'Artificial Intelligence and Machine Learning Engineering Student',
  tagline: 'Building intelligent systems from data and code with clarity and precision.',
  introduction:
    'I am a passionate engineering student interested in Artificial Intelligence, Machine Learning, Python programming and web development. I enjoy learning new technologies and building practical projects.',
  profileImage: '/src/assets/images/profile_portrait_placeholder_1796299743863.jpg',
  locationPlaceholder: 'Bengaluru, India',
  availability: 'REVA University, Bengaluru',
  email: 'your.email@example.com',
  githubUrl: 'https://github.com/your-username',
  githubHandle: 'github.com/your-username',
  linkedinUrl: 'https://linkedin.com/in/your-profile',
  linkedinHandle: 'linkedin.com/in/your-profile',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Specialization', value: 'AI & Machine Learning' },
  { label: 'University', value: 'REVA University, Bengaluru' },
  { label: 'Core Stack', value: 'Python · C · Java · SQL · JS' },
  { label: 'Featured Builds', value: '03 Applied ML Projects' },
];

export const ABOUT_DATA = {
  lead: 'Curious problem solver bridging Artificial Intelligence, Machine Learning, and practical web engineering.',
  paragraphs: [
    'I am a passionate engineering student interested in Artificial Intelligence, Machine Learning, Python programming and web development. I enjoy learning new technologies and building practical projects.',
    'Pursuing Engineering in Artificial Intelligence and Machine Learning at REVA University, Bengaluru, I focus on understanding algorithms from first principles—combining statistical modeling, Python data pipelines, SQL querying, and foundational programming in C and Java with clean web interfaces.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Data-Centric Modeling',
      description:
        'Prioritizing clean exploratory analysis, leak-free feature engineering, and meaningful validation splits before tuning complex architectures.',
    },
    {
      index: '02',
      title: 'Systems & Algorithmic Rigor',
      description:
        'Combining strong fundamentals in C Programming, Java, and SQL with high-velocity prototyping in Python and Scikit-learn.',
    },
    {
      index: '03',
      title: 'End-to-End Execution',
      description:
        'Packaging models into accessible workflows and clear visual outputs using HTML, CSS, JavaScript, and modern web interfaces.',
    },
  ],
};

export const EDUCATION_DATA: EducationEntry[] = [
  {
    id: 'btech-aiml',
    degree: 'Engineering – Artificial Intelligence and Machine Learning',
    institution: 'REVA University, Bengaluru',
    period: 'Undergraduate Program (Placeholder)',
    scoreLabel: 'CGPA: Placeholder',
    location: 'Bengaluru, Karnataka',
    coursework: [
      'Artificial Intelligence',
      'Machine Learning',
      'Python Programming',
      'Data Structures & Algorithms',
      'SQL & Database Management',
      'Probability & Linear Algebra',
      'Web Development',
    ],
    highlights: [
      'Focused academic specialization in statistical learning, intelligent systems, and applied data analysis.',
      'Built practical academic projects across financial anomaly detection, Twitter sentiment analysis, and student performance analytics.',
    ],
  },
  {
    id: 'higher-secondary',
    degree: 'Pre-University / Higher Secondary Education (Placeholder)',
    institution: 'Your Pre-University College / School Name (Placeholder)',
    period: 'Academic Years (Placeholder)',
    scoreLabel: 'Score: Placeholder',
    location: 'Bengaluru (Placeholder)',
    coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
    highlights: [
      'Strong analytical foundation in mathematics, logical reasoning, and introductory programming.',
    ],
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Programming Language',
    focus: 'Primary language for data analysis, ML pipelines, and rapid model experimentation.',
    tools: 'NumPy · Pandas · Scikit-learn · Matplotlib',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'languages',
    categoryLabel: 'Systems Language',
    focus: 'Low-level memory management, pointers, and core algorithmic problem solving.',
    tools: 'Data Structures · File I/O · Complexity Analysis',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    categoryLabel: 'Object-Oriented Language',
    focus: 'Object-oriented architecture, collections framework, and structured backend logic.',
    tools: 'OOP · Collections · Exception Handling · Algorithms',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    categoryLabel: 'Query Language',
    focus: 'Relational schema design, structured querying, joins, and analytical data extraction.',
    tools: 'SELECT · JOINs · Aggregations · Relational Modeling',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'aiml',
    categoryLabel: 'Core Specialization',
    focus: 'Search algorithms, NLP text representation, heuristic reasoning, and intelligent systems.',
    tools: 'NLP · TF-IDF · Sentiment Modeling · Problem Solving',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'aiml',
    categoryLabel: 'Core Specialization',
    focus: 'Supervised classification, regression, clustering, and outlier detection workflows.',
    tools: 'Isolation Forest · Random Forest · Cross-Validation · Feature Scaling',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web',
    categoryLabel: 'Web Structure',
    focus: 'Semantic document markup, accessible landmarks, and structured form interfaces.',
    tools: 'HTML5 · Semantic Elements · Web Accessibility',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web',
    categoryLabel: 'Interface Styling',
    focus: 'Responsive grid layouts, fluid typography, subtle transitions, and dark-theme craft.',
    tools: 'Flexbox · CSS Grid · Tailwind CSS · Responsive Design',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web',
    categoryLabel: 'Web Engineering',
    focus: 'Interactive client-side logic, asynchronous data handling, and dynamic UI state.',
    tools: 'ES6+ · DOM Manipulation · React · JSON APIs',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'financial-anomaly-detection',
    number: '01',
    title: 'Real-Time Anomaly Detection in Financial Transactions',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    domain: 'Fraud & Risk Analytics',
    stack: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas'],
    image: '/src/assets/images/project_anomaly_detection_1796299744108.jpg',
    imageAlt:
      'Isometric dark navy and violet visualization representing real-time financial transaction streams and anomaly detection nodes',
    summary:
      'Unsupervised and ensemble outlier detection pipeline engineered to flag irregular financial transactions in streaming payment windows with minimal false positives.',
    problem:
      'Financial transaction feeds exhibit extreme class imbalance and evolving fraud patterns, making static rule-based thresholds brittle and slow to adapt.',
    approach:
      'Engineered sliding-window velocity features (transaction frequency, amount deviation, merchant entropy) and trained an Isolation Forest pipeline paired with robust scaling to score incoming events in real time.',
    outcome:
      'Delivered a modular detection prototype capable of surfacing high-risk anomalies with explainable deviation drivers and tunable precision-recall thresholds.',
    architecturePoints: [
      'Real-time feature extraction across rolling temporal transaction windows',
      'Unsupervised Isolation Forest scoring paired with Z-score sanity checks',
      'Precision-recall threshold tuning tailored for imbalanced fraud datasets',
    ],
    repositoryPlaceholder: 'https://github.com/your-username/financial-anomaly-detection',
  },
  {
    id: 'twitter-sentiment-analysis',
    number: '02',
    title: 'Sentiment Analysis on Twitter Data',
    category: 'nlp',
    categoryLabel: 'Natural Language Processing',
    domain: 'Text Classification & AI',
    stack: ['Python', 'AI', 'NLP', 'TF-IDF'],
    image: '/src/assets/images/project_sentiment_analysis_1796299744799.jpg',
    imageAlt:
      'Minimalist wave illustration showing positive, neutral, and negative NLP sentiment clusters on a dark navy canvas',
    summary:
      'End-to-end natural language processing pipeline classifying noisy short-form social posts into positive, neutral, and negative sentiment polarities.',
    problem:
      'Social media posts contain slang, abbreviations, hashtags, URLs, and irregular punctuation that degrade standard bag-of-words classifiers.',
    approach:
      'Built a structured text normalization pipeline (regex cleaning, stopword filtering, lemmatization) feeding n-gram TF-IDF vectors into comparative linear and Naive Bayes classifiers.',
    outcome:
      'Produced a repeatable evaluation benchmark comparing classifier F1-scores and surfacing top polarity-driving n-grams across topic slices.',
    architecturePoints: [
      'Custom preprocessing stage handling mentions, hashtags, emojis, and contractions',
      'Bigram TF-IDF vectorization balancing vocabulary size and signal density',
      'Comparative model evaluation across Logistic Regression, LinearSVC, and Multinomial NB',
    ],
    repositoryPlaceholder: 'https://github.com/your-username/twitter-sentiment-analysis',
  },
  {
    id: 'student-performance-analyzer',
    number: '03',
    title: 'Student Performance Analyzer',
    category: 'analytics',
    categoryLabel: 'Predictive Analytics',
    domain: 'Educational Data Mining',
    stack: ['Python', 'Machine Learning', 'HTML/CSS', 'JavaScript'],
    image: '/src/assets/images/project_student_analyzer_1796299745608.jpg',
    imageAlt:
      'Isometric analytical architecture showing educational performance metrics and predictive curves in dark navy and violet',
    summary:
      'Predictive analytics and dashboarding tool correlating attendance, study habits, and formative scores to surface academic trends and early intervention alerts.',
    problem:
      'Educators and students often discover declining subject performance only after final examinations, missing earlier signals across attendance and internal assessments.',
    approach:
      'Trained regression and decision-tree models on multi-factor academic records and built a clean interactive web interface to inspect subject-wise projections and risk drivers.',
    outcome:
      'Enabled clear early-warning categorization and interpretable factor weighting to support proactive academic mentoring.',
    architecturePoints: [
      'Exploratory correlation analysis linking attendance consistency with assessment outcomes',
      'Tree-based feature importance ranking for transparent student risk explanations',
      'Responsive web presentation layer built with HTML, CSS, and JavaScript',
    ],
    repositoryPlaceholder: 'https://github.com/your-username/student-performance-analyzer',
  },
];
