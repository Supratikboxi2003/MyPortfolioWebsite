// =============================================================================
//  ALL PORTFOLIO CONTENT LIVES HERE.
//  To update text, projects, or skills, just edit the objects below —
//  no component code needs to change.
// =============================================================================

import { Certification, Experience, Project, SkillGroup } from '../models/portfolio.model';

export const PROFILE = {
  name: 'Supratik Boxi',
  roles: ['Java Full Stack Developer', 'Angular Developer', 'Microservices', 'ML Enthusiast'],
  tagline:
    'B.Tech CSE student turning ideas into clean, scalable software — from distributed Java microservices to voice-driven AI.',
  email: 'tusharboxi2@gmail.com',
  github: 'https://github.com/SupratikBoxi',
  location: 'Kolkata, India',
  education: {
    degree: 'B.Tech in Computer Science & Technology',
    college: 'University of Engineering and Management, Kolkata',
    period: '2022 – 2026',
  },
  about: [
    "I'm a final-year Computer Science student who loves building things that actually work end-to-end — designing the backend, wiring up the services, and crafting the interface on top.",
    'My internship at Cognizant put me deep into the Java + Angular full-stack world, where I worked on a distributed energy-management platform built on Spring Boot microservices. Alongside that, I enjoy exploring AI and machine learning through personal projects.',
    'I care about clean code, thoughtful UX, and shipping software that solves real problems.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'SQL'],
  },
  {
    title: 'Backend & Frameworks',
    skills: ['Spring Boot', 'Spring Framework', 'Microservices', 'REST APIs'],
  },
  {
    title: 'Frontend',
    skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'AI & Machine Learning',
    skills: ['Machine Learning', 'NLP', 'GenAI', 'LLM'],
  },
  {
    title: 'Core CS',
    skills: ['OOPs', 'DBMS', 'Operating Systems'],
  },
  {
    title: 'Databases & Tools',
    skills: ['MySQL', 'Git', 'GitHub'],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'Cognizant',
    role: 'Intern — Java Full Stack (Angular & Microservices)',
    period: 'Feb 2026 – Jun 2026',
    location: 'India',
    points: [
      'Worked in the Java Full Stack domain building EnergyGrid, a distributed energy-management system for grid operations.',
      'Developed backend microservices with Spring Boot and built the user-facing interface with Angular.',
      'Gained hands-on experience with service discovery, centralized configuration, API gateways and secure, modular service design.',
    ],
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Angular', 'Microservices', 'MySQL'],
  },
  {
    company: 'Excelerate',
    role: 'Data Visualization Intern',
    period: 'Jul 2025 – Aug 2025',
    location: 'Virtual · 1 month',
    points: [
      'Completed a one-month virtual internship focused on data visualization.',
      'Worked on turning raw datasets into clear, insightful visual stories and dashboards.',
    ],
    tech: ['Data Visualization', 'Data Analysis'],
  },
  {
    company: 'Ardent Computech Pvt. Ltd.',
    role: 'Machine Learning Intern',
    period: 'Apr 2023 – Jun 2023',
    location: '3 months',
    points: [
      'Trained on how to build and train machine-learning models from the ground up.',
      'Covered core algorithms — Linear Regression, Logistic Regression, KNN and Clustering.',
      'Gained a solid overview of how ML models actually work and how to apply them.',
    ],
    tech: [
      'Machine Learning',
      'Linear Regression',
      'Logistic Regression',
      'KNN',
      'Clustering',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'scikit-learn',
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Generative AI',
    issuer: 'Coursera',
    icon: '🤖',
  },
  {
    name: 'Introduction to Large Language Models (LLMs)',
    issuer: 'Coursera',
    icon: '🧠',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'energygrid',
    name: 'EnergyGrid',
    tagline: 'A distributed energy-management system for grid operations.',
    period: 'Cognizant Internship · 2026',
    category: 'Java Full Stack · Microservices',
    accentEmoji: '⚡',
    role: 'Full Stack Developer (Intern)',
    overview: [
      'EnergyGrid is a distributed platform that manages the full lifecycle of energy-grid operations — from the physical assets in the field to billing, outages and scheduled maintenance.',
      'In practice, grid operators use it to keep track of every asset on the network (transformers, lines, meters), log and respond to outages, generate customer bills, and schedule maintenance work orders. Each of these jobs is handled by its own dedicated service, while a shared identity service controls who can do what through role-based access.',
      'When an outage is reported, for example, it flows through the system: the outage service records it, work orders are raised for the crew, scheduling assigns the job, and operators monitor the whole thing live from the Angular dashboard — with every action audited for accountability.',
      'It is built as a set of independent Spring Boot microservices that communicate through an API gateway, register with a service-discovery server, and pull their configuration from a central config server. This keeps each business domain isolated and independently deployable, making the system scalable and easy to maintain.',
    ],
    highlights: [
      'API Gateway as a single secure entry-point for all services',
      'Eureka service discovery + centralized Config Server',
      'Identity service for authentication & role-based access',
      'Dedicated services: Asset, Billing, Outage, Scheduling, Work-Order',
      'Reusable audit starter for cross-service activity logging',
      'Angular dashboard for operators to monitor and act on grid data',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Cloud',
      'Eureka',
      'API Gateway',
      'Config Server',
      'Microservices',
      'Angular',
      'MySQL',
      'REST APIs',
    ],
  },
  {
    id: 'echoedu',
    name: 'EchoEdu',
    tagline: 'A terminal-based voice assistant — speak to it, and it speaks back.',
    period: 'College Project',
    category: 'AI · Voice Assistant',
    accentEmoji: '🎙️',
    role: 'Developer',
    overview: [
      'EchoEdu is a voice-driven assistant that runs in the terminal. You give it a voice command, it understands what you said, processes the request, and responds back to you with a spoken answer.',
      'It combines speech-to-text for understanding the user, optional text recognition from images, and text-to-speech for replying — creating a natural, hands-free interaction loop.',
    ],
    highlights: [
      'Real-time voice input captured and transcribed to text',
      'Speech recognition powered by AssemblyAI and Whisper',
      'Optical character recognition with PyTesseract for reading text from images',
      'PyTorch used for the underlying ML processing',
      'Spoken voice output so the assistant talks back to the user',
      'Fully terminal-based, lightweight workflow',
    ],
    techStack: ['Python', 'NLP', 'AssemblyAI API', 'Whisper', 'PyTesseract', 'PyTorch'],
  },
  {
    id: 'ipl-predictor',
    name: 'IPL Match Winner Prediction',
    tagline: 'Predicts the winner of a live IPL match from historical data.',
    period: 'College Project',
    category: 'Machine Learning · Data Science',
    accentEmoji: '🏏',
    role: 'Developer',
    overview: [
      'A machine-learning application that predicts which team is likely to win an ongoing IPL match. It learns from a rich dataset of past IPL matches — capturing detailed information about each game and how teams performed.',
      'Based on those historical performances, the model estimates the outcome of the current match. The model and data analysis were developed in Jupyter notebooks, while a Streamlit web app provides an interactive interface for making predictions.',
    ],
    highlights: [
      'Trained on a detailed dataset of past IPL matches',
      'Predicts the likely winner of the current match',
      'Uses historical team performance as predictive features',
      'Interactive Streamlit frontend for live predictions',
      'Model development & analysis done in Jupyter notebooks',
    ],
    techStack: ['Python', 'Streamlit', 'Jupyter', 'Pandas', 'Machine Learning'],
  },
];
