// Transcribed from the 18 December 2026 AICKU dossier.
export const profile = {
  name: 'Supreme Khatiwada',
  education: {
    degree: 'Bachelor of Data Science (BDSc)',
    institution: 'Kathmandu University',
    campus: 'Dhulikhel',
    period: '2024 - Present',
    classOf: 2028,
    cgpa: 9.25,
  },
  contact: {
    universityEmail: 'supreme0424@student.ku.edu.np',
    personalEmail: 'suprimkhatiwoda234@gmail.com',
    linkedin: 'https://np.linkedin.com/in/supreme-khatiwada-three',
    instagram: 'https://www.instagram.com/khatiwadasupreme67/',
    github: 'https://github.com/PheonixLione',
  },
  availability: 'Part-Time / Research Fellowship',
  mode: 'Flexible / Open to All',
  mobility: 'Open to Relocation Nationwide',
  competencies: [
    'Python', 'SQL', 'Excel & Data Analysis', 'Project Management',
    'Pandas', 'GitHub', 'Seaborn', 'Matplotlib', 'NumPy',
  ],
  languages: [
    { name: 'English', proficiency: 'Full Professional Working' },
    { name: 'Nepali', proficiency: 'Native / Bilingual' },
  ],
  awards: [
    {
      title: 'Winner of Data Visualization Competition',
      institution: 'Kathmandu University',
      year: 2026,
    },
  ],
}

export const projects = [
  {
    id: 'seir',
    title: 'Data-Driven SEIR Analysis of COVID-19 Spread and Control in Nepal',
    type: 'Semester Project',
    supervisor: 'Prof. Dr. Dil Bahadur Gurung',
    scope: 'Analyzed COVID-19 transmission in Nepal across the first and second waves (2020-2021) using reported case data. Developed a time-varying SEIR model in Python using fourth-order Runge-Kutta (RK4) to estimate transmission rates, effective reproduction numbers, and simulate the impact of non-pharmaceutical interventions.',
    technologies: ['Python', 'NumPy', 'Pandas', 'SciPy', 'Matplotlib', 'Jupyter Notebook', 'Seaborn'],
    outcomes: 'Achieved 0.143%-0.573% MAPE; simulated up to 69.34% reduction in cumulative cases; developed SEIR models and epidemic forecasting visualizations.',
    highlight: '0.143%–0.573% MAPE',
    link: {
      label: 'View Defense Report / Document (PDF)',
      url: import.meta.env?.VITE_SEIR_REPORT_URL,
    },
  },
  {
    id: 'wallet',
    title: 'Digital Wallet & Merchant Payment Flow SQL Analysis',
    type: 'Personal / Open Source Initiative',
    scope: 'Analyzed 5,000 digital wallet transactions across 3 PostgreSQL tables to study payment success, monthly revenue, top merchant categories, and customer retention. Used CTEs and window functions to find trends and built an interactive dashboard to present findings.',
    technologies: ['Python', 'PostgreSQL', 'HTML'],
    outcomes: 'Identified $1.23M (4.9%) in failed/pending revenue loss out of $24.79M gross volume and found that 23% repeat buyers drive 39.3% ($9.74M) of total volume at 2.17x higher spend per user; built an interactive dashboard with inspectable SQL queries.',
    highlight: '5,000 transactions',
    link: { label: 'Code / Demo URL', url: 'https://github.com/PheonixLione/sql-project' },
  },
  {
    id: 'ipo',
    title: 'Nepal IPO Alert System',
    type: 'Personal / Open Source Initiative',
    scope: 'Built a Python-based web scraper and desktop alert system to track Nepalese IPOs and avoid missed deadlines. Extracted issue dates from financial websites, converted Nepali dates, and automated desktop notifications.',
    technologies: ['Python', 'BeautifulSoup4', 'Regex', 'NepaliDatetime', 'Windows Task Scheduler'],
    outcomes: 'Automated 4 types of IPO reminders: pre-opening, opening day, alternate-day, and closing-day alerts. Implemented persistent JSON-based alert tracking and daily scheduled execution.',
    highlight: '4 reminder types',
    link: { label: 'Code / Demo URL', url: 'https://github.com/PheonixLione/simple-ipo-reminder-system-nepal' },
  },
  {
    id: 'hepatitis',
    title: 'Hepatitis Dataset - Exploratory Data Analysis (EDA)',
    type: 'Personal / Open Source Initiative',
    scope: 'Explored hepatitis patient data to identify patterns and relationships between clinical variables and patient outcomes. Performed data cleaning, statistical analysis, and exploratory visualizations using Python.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Seaborn', 'Matplotlib'],
    outcomes: 'Produced statistical summaries, distribution plots, and correlation visualizations to uncover patterns in patient data.',
    highlight: 'Correlation analysis',
    link: {
      label: 'Code / Demo URL',
      url: 'https://github.com/PheonixLione/My-EDAs/tree/main/Basic%20EDA%20of%20Hepatitis%20Dataset',
    },
  },
]
