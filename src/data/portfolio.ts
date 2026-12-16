export const profile = {
  name: 'Triumf Avdyli',
  title: 'Full Stack Developer',
  location: 'Kosovo',
  intro:
    'I build complete web applications — from the interface a user touches to the API and database behind it.',
  description:
    'Full stack development with React, TypeScript, Node.js and SQL. Functional features, clean data handling, software that holds up in real use.',
  socials: {
    github: 'https://github.com/triumfavdyli',
    linkedin: 'https://www.linkedin.com/in/triumf-avdyli-392b56298/',
  },
} as const;

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  stack: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    company: 'Learn to Start (LTS)',
    role: 'Full Stack Developer',
    period: 'Sep 2024 — Oct 2025',
    location: 'Remote · US-based',
    summary:
      'Developed and maintained features across a production web application for a US-based company.',
    points: [
      'Developed and maintained web application features.',
      'Worked with React, JavaScript, Node.js, Express.js and SQL.',
      'Implemented new functionality and improved existing applications.',
      'Investigated and fixed bugs across frontend, API and backend layers.',
      'Improved application functionality and data validation.',
      'Collaborated with the team to deliver features efficiently.',
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'SQL'],
    current: false,
  },
  {
    company: 'Telkos Gjilan',
    role: 'Technical Support / Customer Support',
    period: '2023-2024',
    location: 'Gjilan, Kosovo',
    summary:
      'First-line technical and customer support — diagnosing issues, communicating clearly, and solving problems under time pressure.',
    points: [
      'Assisted customers with technical issues and product questions.',
      'Diagnosed and escalated problems across systems and services.',
      'Built clear communication habits that still shape how I ship software.',
    ],
    stack: ['Technical Support', 'Customer Support'],
    current: false,
  },
];

export interface Project {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  features: string[];
  github: string;
  demo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Music Application',
    tagline: 'Full stack music streaming platform',
    description:
      'A full stack streaming platform where users can discover and play music. Built with a React + TypeScript frontend, a Node.js/Express API, and a MySQL database managed through Sequelize — with third-party music discovery via the Jamendo API.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Sequelize',
      'MySQL',
      'Jamendo API',
    ],
    features: [
      'Authentication — sign up, sign in, private session',
      'Browse and stream songs through the Jamendo API',
      'Like songs and manage a personal library',
      'Create and organize custom playlists',
    ],
    github: 'https://github.com/triumfavdyli/music-app-frontend',
    demo: 'https://soundwavex.netlify.app/',
    featured: true,
  },
];
