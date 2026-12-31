export interface NavItem {
  id: string;
  label: string;
  hoverClass: string;
  responsiveClass?: string;
}

export interface ProfileMetric {
  id: string;
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  colorClass: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  headingClass: string;
  chipHoverClass: string;
  skills: string[];
}

export interface ProjectStep {
  label: string;
  labelClass: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  category: string;
  categoryClass: string;
  title: string;
  summary: string;
  detailTabLabel: string;
  detailColsClass: string;
  steps: ProjectStep[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
  period: string;
  scoreClass: string;
  titleClass: string;
  paddingClass: string;
  periodMuted?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  date: string;
  titleClass: string;
  dateClass: string;
}

export const PROFILE = {
  fullName: 'Irfan Ahemed S K',
  initials: 'IA',
  roleLine: 'AI & Data Science Developer · Chennai, India',
  summary:
    'Final-year B.Tech AI & Data Science student at Agni College of Technology (2023–2027 Batch · CGPA 8.47) building clinical computer vision models and multi-agent RAG systems.',
  about:
    'I design and engineer practical AI applications from dataset preprocessing and model benchmarking to local multi-agent orchestration. My work focuses on high-accuracy medical image classification with TensorFlow and OpenCV, as well as privacy-preserving retrieval-augmented generation using LangGraph, ChromaDB, and Ollama.',
  email: 'irfanahemed.sk@outlook.com',
  phoneDisplay: '+91 8148946766',
  phoneHref: '+918148946766',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9blOUxBToc9CnougkbQ44LXk9XNGRWhXmz_nNcr4X0uGyrFJIAJwJJj5YyBjwkGFgiCHtGHNA8c4EgNsLRwT3bcoFIZX0-uxi0cUY5G713ye4q-AaRQ5uLqJzPjY1xM6QYM9Aj7OVyArBvUHB-8Y3tqYUbg6tccGec7SqwU_9_4YTAPHEJxKwqay3oIedx5af4Sv0e3QaKD85n0q0NqI1rPu9PSetgwcLmNe7waoIwfAbn4yTjGAnLE8N',
  portraitAlt: 'Portrait of Irfan Ahemed S K',
  focusPhrases: [
    'Computer Vision & Clinical AI',
    'LangGraph Multi-Agent Systems',
    'ChromaDB RAG & Local LLMs',
  ],
  contactHeadline: 'Get in touch',
  contactNote:
    'Open to AI Developer internships, research collaborations, and 2027 graduate roles.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', hoverClass: 'hover:text-gp-blue' },
  { id: 'skills', label: 'Skills', hoverClass: 'hover:text-gp-green' },
  { id: 'projects', label: 'Projects', hoverClass: 'hover:text-gp-yellow' },
  {
    id: 'education',
    label: 'Education',
    hoverClass: 'hover:text-gp-blue',
    responsiveClass: 'hidden sm:inline',
  },
  {
    id: 'certifications',
    label: 'Certifications',
    hoverClass: 'hover:text-gp-red',
    responsiveClass: 'hidden md:inline',
  },
];

export const PROFILE_METRICS: ProfileMetric[] = [
  {
    id: 'cnn-accuracy',
    target: 95.48,
    decimals: 2,
    suffix: '%',
    label: 'Peak CNN Accuracy (Malaria Detection)',
    colorClass: 'text-gp-blue',
  },
  {
    id: 'agents',
    target: 4,
    decimals: 0,
    suffix: ' Agents',
    label: 'LangGraph Clinical Workflow (VenoScan)',
    colorClass: 'text-gp-green',
  },
  {
    id: 'cgpa',
    target: 8.47,
    decimals: 2,
    suffix: '',
    label: 'B.Tech AI & DS CGPA (2027 Batch)',
    colorClass: 'text-gp-yellow',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages-core',
    title: 'Languages & Core CS',
    headingClass: 'text-gl-blue',
    chipHoverClass: 'hover:border-gl-blue hover:text-gl-blue',
    skills: [
      'Python',
      'Java',
      'SQL',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'ml-cv',
    title: 'Machine Learning & Computer Vision',
    headingClass: 'text-gl-green',
    chipHoverClass: 'hover:border-gl-green hover:text-gl-green',
    skills: [
      'TensorFlow',
      'OpenCV',
      'scikit-learn',
      'Pandas',
      'NumPy',
      'CNN & MobileNetV2',
    ],
  },
  {
    id: 'genai-tools',
    title: 'GenAI, Agents & Tools',
    headingClass: 'text-gl-yellow',
    chipHoverClass: 'hover:border-gl-yellow hover:text-gl-yellow',
    skills: [
      'LangChain',
      'LangGraph',
      'ChromaDB RAG',
      'Ollama (LLaVA + Llama3)',
      'Streamlit',
      'MySQL',
      'Git',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'malaria',
    category: 'Computer Vision · Healthcare',
    categoryClass: 'text-gl-blue',
    title: 'Malaria Disease Detection Using Deep Learning',
    summary:
      'Built a dual-backbone blood smear diagnostic web app comparing a custom Convolutional Neural Network (95.48% accuracy) and MobileNetV2 (94.58% accuracy) inside a Streamlit interface, preceded by a gatekeeper model to filter invalid inputs.',
    detailTabLabel: 'Pipeline',
    detailColsClass: 'grid-cols-1 sm:grid-cols-3 gap-6',
    steps: [
      {
        label: '1. Gatekeeper',
        labelClass: 'text-gl-blue',
        description:
          'Validates blood smear cell imagery before running inference.',
      },
      {
        label: '2. Dual Models',
        labelClass: 'text-gl-green',
        description:
          'Custom CNN (95.48%) and MobileNetV2 (94.58%) comparison.',
      },
      {
        label: '3. Streamlit UI',
        labelClass: 'text-gl-yellow',
        description: 'Real-time classification readout with confidence scores.',
      },
    ],
  },
  {
    id: 'venoscan',
    category: 'Multi-Agent RAG · Local LLMs',
    categoryClass: 'text-gl-green',
    title: 'VenoScan Multi-Model Agent System',
    summary:
      'Orchestrated four specialized LangGraph agents for CEAP venous disease assessment, grounded by ChromaDB clinical guideline retrieval and powered locally by LLaVA and Llama3 via Ollama.',
    detailTabLabel: '4 Agents',
    detailColsClass: 'grid-cols-1 sm:grid-cols-4 gap-5',
    steps: [
      {
        label: 'Agent 01',
        labelClass: 'text-gl-blue',
        description: 'LLaVA visual triage of clinical leg imagery.',
      },
      {
        label: 'Agent 02',
        labelClass: 'text-gl-green',
        description: 'ChromaDB RAG retrieval of CEAP guidelines.',
      },
      {
        label: 'Agent 03',
        labelClass: 'text-gl-yellow',
        description: 'Llama3 diagnostic reasoning & staging.',
      },
      {
        label: 'Agent 04',
        labelClass: 'text-gl-red',
        description: 'Structured clinician summary output.',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech. in Artificial Intelligence and Data Science',
    institution: 'Agni College of Technology · Chennai, India',
    score: 'CGPA 8.47',
    period: 'Expected June 2027',
    scoreClass: 'text-gl-blue',
    titleClass: 'text-base sm:text-lg font-medium text-gl-text',
    paddingClass: 'py-5',
    periodMuted: true,
  },
  {
    id: 'class-12',
    degree: 'Class XII (Computer Science)',
    institution: 'Don Bosco Mat. Hr. Sec. School',
    score: '85.83%',
    period: 'March 2023',
    scoreClass: 'text-gl-green',
    titleClass: 'text-base font-medium text-gl-text',
    paddingClass: 'py-4',
    periodMuted: true,
  },
  {
    id: 'class-10',
    degree: 'Class X (General)',
    institution: 'St. Joseph of Annecy Matriculation School',
    score: 'Passed (COVID-19 Batch)',
    period: 'March 2021',
    scoreClass: 'text-gl-muted',
    titleClass: 'text-base font-medium text-gl-text',
    paddingClass: 'py-4',
    periodMuted: false,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gcp-genai',
    title: 'Google Cloud GenAI APAC Cohort 3',
    date: '2026',
    titleClass: 'text-gl-text',
    dateClass: 'text-gl-green',
  },
  {
    id: 'cii-hp',
    title: 'CII & HP Centre for AI Certification',
    date: '2026',
    titleClass: 'text-gl-text',
    dateClass: 'text-gl-blue',
  },
  {
    id: 'gcp-rai',
    title: 'Google Cloud Responsible AI',
    date: 'Feb 2024',
    titleClass: 'text-gl-muted',
    dateClass: 'text-gl-muted',
  },
  {
    id: 'skillrack',
    title: 'Python & SQL — SkillRack',
    date: 'Sep 2024',
    titleClass: 'text-gl-muted',
    dateClass: 'text-gl-muted',
  },
];
