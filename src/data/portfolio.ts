import projectAlzheimerImg from '../assets/project-alzheimer.jpg';
import projectWeatherImg from '../assets/project-weather.jpg';
import projectBankImg from '../assets/project-bank.jpg';

export interface ProjectItem {
  id: string;
  index: string;
  code: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  accent: string;
  year: string;
  architectureNote: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  summary: string;
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  kind: 'technical' | 'soft';
  items: string[];
}

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  scoreLabel: string;
  location: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  date: string;
  tag: string;
}

export const IDENTITY = {
  name: 'Pavan Krishna V',
  shortMark: 'PAVAN©2026',
  monogram: 'PKV',
  roles: [
    'Java Full Stack Developer',
    'Software Engineer',
    'Creative Technologist',
  ],
  roleLine: 'Java Full Stack Developer | Software Engineer | Creative Technologist',
  location: 'Kolar, Karnataka, India',
  coordinates: '13.1367° N · 78.1292° E',
  email: 'pavankrishnav2564@gmail.com',
  githubHandle: 'github.com/PavanKrishnaV',
  github: 'https://github.com/PavanKrishnaV',
  linkedin: 'https://www.linkedin.com/in/pavan-krishna-v',
  heroGreeting: "Hello, I'm Pavan Krishna V.",
  heroStatement: 'I build technology-driven solutions that simplify real-world problems.',
  aboutParagraphs: [
    "I'm a Computer Science Engineering graduate interested in building technology-driven solutions that simplify real-world problems.",
    'My interests include Java development, backend engineering, databases, cloud computing and building practical software applications.',
    'I enjoy exploring how technology can solve everyday challenges while continuously improving my engineering skills.',
  ],
  contactHeadline: "Let's build something meaningful.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'alzheimer-assistance-ai',
    index: '01',
    code: 'SYS-EDGE-01',
    title: 'Alzheimer Assistance Using AI',
    shortTitle: 'Alzheimer Assistance',
    category: 'Edge AI · Embedded Systems',
    summary:
      'An AI-powered Alzheimer Assistance System using ESP32, Python and OpenCV.',
    description:
      'Designed to support patient safety and day-to-day autonomy, this assistive system combines embedded ESP32 hardware with Python and OpenCV computer vision pipelines to recognize familiar faces, track GPS location, monitor health parameters, and deliver timely medication reminders.',
    features: [
      'Face recognition',
      'GPS tracking',
      'Health monitoring',
      'Medication reminders',
      'Patient safety and autonomy',
    ],
    technologies: ['ESP32', 'Python', 'OpenCV'],
    image: projectAlzheimerImg,
    imageAlt:
      'Translucent frosted glass edge AI wearable prism with optical camera module, RF shield, and technical crosshair overlay.',
    accent: '#2B3FFF',
    year: 'EDGE / CV',
    architectureNote:
      'Embedded sensor & vision loop pairing ESP32 hardware telemetry with Python + OpenCV recognition routines for real-time patient support.',
  },
  {
    id: 'weather-forecasting',
    index: '02',
    code: 'SYS-MET-02',
    title: 'Weather Forecasting',
    shortTitle: 'Weather Forecasting',
    category: 'API Integration · Data Analysis',
    summary:
      'A weather forecasting application that analyses real-time and historical weather data using APIs to predict temperature and atmospheric conditions.',
    description:
      'Built to turn live and historical meteorological API feeds into clear forecasts, this application processes atmospheric signals to estimate temperature trends and changing weather conditions through a structured, readable interface.',
    features: [
      'Real-time weather data retrieval',
      'Historical weather data analysis',
      'API-driven data processing',
      'Temperature and atmospheric condition prediction',
    ],
    technologies: ['APIs', 'Real-time Data', 'Historical Analysis'],
    image: projectWeatherImg,
    imageAlt:
      'Royal cobalt and icy platinum glass spheres refracting delicate cyan-white isobar contour lines against a slate-indigo backdrop.',
    accent: '#3E7BFF',
    year: 'API / DATA',
    architectureNote:
      'Ingestion pipeline uniting live API streams with historical reference observations to derive temperature and atmospheric condition forecasts.',
  },
  {
    id: 'bank-management-system',
    index: '03',
    code: 'SYS-FIN-03',
    title: 'Bank Management System',
    shortTitle: 'Bank Management',
    category: 'Java · Relational Database',
    summary:
      'A secure banking application developed using Java and MySQL.',
    description:
      'A structured Java and MySQL banking application engineered around reliable relational data operations, strict input validation, and role-based authentication across account lifecycle, transactions, and loan processing workflows.',
    features: [
      'Customer account management',
      'Deposits and withdrawals',
      'Transaction management',
      'Loan processing',
      'CRUD operations',
      'Role-based authentication',
      'Input validation',
    ],
    technologies: ['Java', 'MySQL'],
    image: projectBankImg,
    imageAlt:
      'Isometric obsidian monoliths and frosted cobalt glass vault slabs aligned on a crisp silver laser grid.',
    accent: '#1E22C0',
    year: 'JAVA / SQL',
    architectureNote:
      'Core Java business logic backed by MySQL CRUD persistence, fortified with role-based access control and defensive input validation.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'glowlogics',
    index: '01',
    role: 'Java Full Stack Intern',
    organization: 'Glowlogics Solutions',
    location: 'Bengaluru, Karnataka, India',
    type: 'Internship / Training',
    summary:
      'Hands-on training and internship across full stack web development, spanning frontend interfaces, Core Java and Spring Boot services, REST APIs, and relational/document databases.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Core Java',
      'Spring Boot',
      'REST APIs',
      'MySQL',
      'MongoDB',
    ],
  },
  {
    id: 'cloud-institution',
    index: '02',
    role: 'Cloud Computing Intern',
    organization: 'Cloud Institution',
    location: 'Bengaluru, Karnataka, India',
    type: 'Internship / Training',
    summary:
      'Hands-on training and internship covering core Amazon Web Services infrastructure, networking, identity management, serverless compute, monitoring, and DevOps tooling.',
    technologies: [
      'AWS EC2',
      'S3',
      'IAM',
      'VPC',
      'RDS',
      'Lambda',
      'CloudWatch',
      'Route 53',
      'DevOps tools',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    index: '01',
    category: 'Programming',
    kind: 'technical',
    items: ['Java'],
  },
  {
    id: 'frontend',
    index: '02',
    category: 'Frontend',
    kind: 'technical',
    items: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'backend',
    index: '03',
    category: 'Backend',
    kind: 'technical',
    items: ['Core Java', 'Spring Boot'],
  },
  {
    id: 'database',
    index: '04',
    category: 'Database',
    kind: 'technical',
    items: ['MySQL'],
  },
  {
    id: 'cloud-devops',
    index: '05',
    category: 'Cloud & DevOps',
    kind: 'technical',
    items: ['AWS EC2', 'S3', 'IAM', 'VPC', 'RDS', 'Git', 'GitHub'],
  },
  {
    id: 'concepts',
    index: '06',
    category: 'Concepts',
    kind: 'technical',
    items: ['OOPS', 'Data Structures and Algorithms'],
  },
  {
    id: 'soft-skills',
    index: '07',
    category: 'Soft Skills',
    kind: 'soft',
    items: [
      'Communication',
      'Problem solving',
      'Analytical thinking',
      'Adaptability',
      'Time management',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    index: '01',
    institution: 'C. Byregowda Institute of Technology, Kolar',
    degree: 'Bachelor of Engineering — Computer Science',
    period: '2022–2026',
    score: '8.01',
    scoreLabel: 'CGPA',
    location: 'Kolar, Karnataka',
  },
  {
    index: '02',
    institution: 'Vidya Jyothi College, Kolar',
    degree: '12th Grade',
    period: '2021–2022',
    score: '80.33%',
    scoreLabel: 'Score',
    location: 'Kolar, Karnataka',
  },
  {
    index: '03',
    institution: 'Chinmaya Vidyalaya, Kolar',
    degree: '10th Grade',
    period: '2019–2020',
    score: '90.72%',
    scoreLabel: 'Score',
    location: 'Kolar, Karnataka',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'Hands-on Session on Computer Networks using CISCO Packet Tracer',
    issuer: 'CBIT, Kolar',
    date: '03/08/2025',
    tag: 'NETWORKING',
  },
  {
    index: '02',
    title: 'Introduction to Generative AI',
    issuer: 'Coursera',
    date: '28/04/2025',
    tag: 'AI / GEN-AI',
  },
  {
    index: '03',
    title: 'AI & Data Science Hackfest',
    issuer: 'CBIT, Kolar',
    date: '08/01/2025',
    tag: 'HACKFEST',
  },
  {
    index: '04',
    title: 'Journey to Cloud: Hands-on with Google Cloud Platform',
    issuer: 'CBIT, Kolar',
    date: '07/01/2025',
    tag: 'CLOUD',
  },
];
