import pioPhoto from './assets/img/testimonials/pio.jpg';
import incyproPhoto from './assets/img/testimonials/incypro.jpg';

export interface FlagshipProject {
  id: string;
  title: string;
  description: string;
  url: string;
  stack: string[];
}

export type AppCategory =
  | 'AI & Knowledge'
  | 'Business & Portals'
  | 'Language & Community'
  | 'FinTech & Tools'
  | 'Productivity & Systems'
  | 'Lifestyle & Commerce';

export interface DeployedApp {
  id: string;
  index: string;
  title: string;
  domain: string;
  url: string;
  category: AppCategory;
  context: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Kazi Nazmul Huda',
    alias: 'Piash',
    designation: 'Lead Backend Architect',
    location: 'Düsseldorf, Germany',
    bio: 'Engineering high-throughput distributed backend infrastructures and scalable cloud solutions with a focus on performance and reliability.'
  },
  ecosystem: [
    {
      category: 'Languages',
      skills: ['Go', 'Node.js', 'PHP 8.3', 'Python', 'TypeScript']
    },
    {
      category: 'Infrastructure',
      skills: ['AWS', 'GCP', 'Kubernetes', 'Docker', 'Terraform']
    },
    {
      category: 'Databases',
      skills: ['PostgreSQL', 'Redis', 'MongoDB', 'ElasticSearch']
    },
    {
      category: 'Architecture',
      skills: ['Microservices', 'Event-Driven', 'gRPC', 'CI/CD']
    }
  ],
  flagshipProjects: [
    {
      id: 'help-studio-ai',
      title: 'Help Studio AI',
      description:
        'A distributed agentic framework for LLM orchestration and multi-agent knowledge workspaces.',
      url: 'https://help-studio.netlify.app/',
      stack: ['Go', 'React', 'Redis']
    },
    {
      id: 'neural-iac',
      title: 'Neural IAC',
      description:
        'Self-healing infrastructure-as-code engine for zero-downtime cloud scaling.',
      url: 'https://iac02.netlify.app/',
      stack: ['PHP', 'Terraform', 'Docker']
    }
  ] as FlagshipProject[],
  deployedApps: [
    {
      id: 'ur-arag',
      index: '01',
      title: 'ARAG Advisor Portal',
      domain: 'ur-arag.netlify.app',
      url: 'https://ur-arag.netlify.app/',
      category: 'Business & Portals',
      context: 'Krefeld, Germany · Insurance',
      description:
        'Dedicated insurance advisor portal and client consultation interface built for ARAG partner operations in Krefeld.'
    },
    {
      id: 'ur-hub',
      index: '02',
      title: 'Ur-Hub',
      domain: 'ur-hub.netlify.app',
      url: 'https://ur-hub.netlify.app/',
      category: 'Language & Community',
      context: 'Germany · Relocation Info Hub',
      description:
        'Structured information hub guiding newcomers and international students through settling, documentation, and life in Germany.'
    },
    {
      id: 'deutschmaster',
      index: '03',
      title: 'DeutschMaster',
      domain: 'deutschmaster.netlify.app',
      url: 'https://deutschmaster.netlify.app/',
      category: 'Language & Community',
      context: 'German A1 / A2 · Preparation',
      description:
        'Interactive German language preparation workspace focused on A1 and A2 vocabulary, grammar drills, and exam readiness.'
    },
    {
      id: 'help-studio',
      index: '04',
      title: 'Help Studio',
      domain: 'help-studio.netlify.app',
      url: 'https://help-studio.netlify.app/',
      category: 'AI & Knowledge',
      context: 'Knowledge Studio AI · Web App',
      description:
        'Knowledge Studio AI workspace engineered for structured AI assistance, collaborative workflows, and prompt orchestration.'
    },
    {
      id: 'knowladgestudio',
      index: '05',
      title: 'Knowledge Studio AI',
      domain: 'knowladgestudio.netlify.app',
      url: 'https://knowladgestudio.netlify.app/',
      category: 'AI & Knowledge',
      context: 'AI Synthesis · Web App',
      description:
        'Interactive Knowledge Studio AI platform designed for organizing domain research, guided learning, and intelligent Q&A.'
    },
    {
      id: 'remity',
      index: '06',
      title: 'Remity',
      domain: 'remity.netlify.app',
      url: 'https://remity.netlify.app/',
      category: 'FinTech & Tools',
      context: 'BDT Conversion · Calculator',
      description:
        'Foreign remittance calculator that computes exact BDT payouts factoring live exchange rates and government remittance incentives.'
    },
    {
      id: 'redopro',
      index: '07',
      title: 'Redo Pro',
      domain: 'redopro.netlify.app',
      url: 'https://redopro.netlify.app/',
      category: 'Productivity & Systems',
      context: 'Workflow Suite · Web App',
      description:
        'Focused workflow execution and task management application crafted for iterative daily operations and speed.'
    },
    {
      id: 'redohub',
      index: '08',
      title: 'Redo Hub',
      domain: 'redohub.netlify.app',
      url: 'https://redohub.netlify.app/',
      category: 'Productivity & Systems',
      context: 'Workspace Directory · Web App',
      description:
        'Centralized companion hub connecting Redo workflows, project modules, and shared operational tools.'
    },
    {
      id: 'amtsabor',
      index: '09',
      title: 'Bar Tapas Sabor de la Casa',
      domain: 'amtsabor.netlify.app',
      url: 'https://amtsabor.netlify.app/',
      category: 'Lifestyle & Commerce',
      context: 'Barcelona, Spain · Hospitality',
      description:
        'Digital dining presence, tapas showcase, and interactive restaurant web experience for Sabor de la Casa in Barcelona.'
    },
    {
      id: 'kazigarden',
      index: '10',
      title: 'Kazi Garden',
      domain: 'kazigarden.netlify.app',
      url: 'https://kazigarden.netlify.app/',
      category: 'Lifestyle & Commerce',
      context: 'Botanical Care · Utility App',
      description:
        'Plant-care companion application helping enthusiasts manage watering cadences, care guides, and indoor plant health.'
    },
    {
      id: 'lota-pata',
      index: '11',
      title: 'Lota-Pata Plant Shop',
      domain: 'neon-crumble-190692.netlify.app',
      url: 'https://neon-crumble-190692.netlify.app/',
      category: 'Lifestyle & Commerce',
      context: 'E-Commerce · Plant Store',
      description:
        'Online botanical shop featuring curated plant catalogs, product previews, and responsive storefront ordering.'
    }
  ] as DeployedApp[],
  testimonials: [
    {
      name: 'Syed Khalid Rahman',
      role: 'Consultant, P.I.O Soft tech',
      content:
        'I worked with Huda in the same team, he is really a reliable developer with very clear objectives. He has also a very professional attitude and a calm personality that is really an add-value while working with him.',
      image: pioPhoto
    },
    {
      name: 'Dawinder Singh',
      role: 'Managing Director, Incypro GmbH',
      content:
        'Mr. Huda played an instrumental role in developing and maintaining our internal CRM software. His proficiency in PHP and understanding of web development best practices have enabled him to create efficient and effective solutions that have improved our business process and enhance our user experiences.',
      image: incyproPhoto
    }
  ],
  contact: {
    email: 'md.nazmulhudapiash@email.com',
    linkedin: 'https://www.linkedin.com/in/kazi-nazmul-huda-41b1a5127/',
    github: 'https://github.com/nazmul-piash'
  }
};
