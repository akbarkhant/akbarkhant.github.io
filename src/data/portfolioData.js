export const services = [
  {
    number: '01',
    title: 'Full-Stack Web Apps & SaaS MVPs',
    description:
      'From a validated product idea to a dependable web application, with thoughtful UX, secure APIs, and a production-ready foundation.',
    icon: 'Layers3',
  },
  {
    number: '02',
    title: 'Offline LAN & Enterprise Software',
    description:
      'Purpose-built internal systems for organizations that need privacy, local availability, and reliable workflows without internet access.',
    icon: 'Network',
  },
  {
    number: '03',
    title: 'Linux VPS Deployment & DevOps',
    description:
      'A secure route to production: server provisioning, reverse proxy, SSL, process management, monitoring, and handover.',
    icon: 'Server',
  },
  {
    number: '04',
    title: 'Custom APIs & Automation',
    description:
      'Well-structured APIs and integrations that connect your tools, reduce repetitive work, and keep data moving safely.',
    icon: 'Workflow',
  },
];

export const heroRoles = [
  'Full-Stack Software Engineer',
  'Enterprise Systems Architect',
  'Production Deployment Partner',
];

export const about = {
  eyebrow: 'About me',
  title: 'Thoughtful engineering, from idea to production.',
  description:
    'I’m Akbar Khan, a full-stack software engineer focused on useful products and resilient enterprise systems. I work across frontend, backend, and deployment—with hands-on experience running self-hosted VPS applications and offline LAN software.',
  focusAreas: [
    'Full-stack product development',
    'Self-hosted VPS deployments',
    'Offline LAN & enterprise systems',
  ],
};

export const projects = [
  {
    id: 'wealthflux',
    name: 'WealthFlux',
    category: 'Full-Stack Web',
    type: 'Personal finance platform',
    summary:
      'A real-time finance experience with a self-hosted production deployment and a full-stack data foundation.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'VPS'],
    liveUrl: 'https://wealth-flux.vercel.app',
    repoUrl: 'https://github.com/akbarkhant/WealthFlux.git',
    screenshots: [
      {
        src: '/assets/projects/wealthflux-login.png',
        title: 'Sign-in',
        alt: 'WealthFlux sign-in screen',
      },
      {
        src: '/assets/projects/wealthflux-dashboard.png',
        title: 'Dashboard',
        alt: 'WealthFlux financial dashboard overview',
      },
      {
        src: '/assets/projects/wealthflux-ai-assistant.png',
        title: 'AI Assistant',
        alt: 'WealthFlux AI financial advisor',
      },
      {
        src: '/assets/projects/wealthflux-settings.png',
        title: 'Settings',
        alt: 'WealthFlux profile and workspace settings',
      },
    ],
    problem:
      'Personal finance tools need to make day-to-day insight feel immediate while keeping account data organized and dependable.',
    architecture:
      'React client communicates with a Node.js API backed by PostgreSQL. Socket.io supports real-time updates; the application is deployed on a self-hosted VPS.',
    security:
      'Production hosting uses an Nginx reverse proxy, PM2 process management, and HTTPS on a self-hosted VPS. Authentication is designed around HttpOnly, Secure cookies and protected session handling.',
    outcomes: [
      'Live, self-hosted application architecture',
      'Real-time application updates with Socket.io',
      'Relational persistence on PostgreSQL',
    ],
  },
  {
    id: 'psys-portal',
    name: 'Psys_Portal',
    category: 'Enterprise & LAN',
    type: 'Private enterprise system',
    summary:
      'An internal portal for fast, private access to a large document collection across an isolated local network.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'Windows IIS', 'LAN'],
    screenshots: [
      {
        src: '/assets/projects/psys-portal-login.png',
        title: 'Sign-in',
        alt: 'Psys_Portal sign-in screen',
      },
      {
        src: '/assets/projects/psys-portal-search.png',
        title: 'Advanced Search',
        alt: 'Psys_Portal advanced document search screen',
      },
      {
        src: '/assets/projects/psys-portal-import.png',
        title: 'Import & Upload',
        alt: 'Psys_Portal document import and upload screen',
      },
      {
        src: '/assets/projects/psys-portal-users.png',
        title: 'User Management',
        alt: 'Psys_Portal user management screen',
      },
    ],
    problem:
      'Teams needed dependable access to more than 50GB of PDFs in a private environment, without relying on an external internet connection.',
    architecture:
      'An Angular client and ASP.NET Core services run within a Windows IIS environment, with SQL Server supporting structured data and indexing workflows for local document discovery.',
    security:
      'The deployment is isolated to the organization’s LAN. Data and search stay on-premises, reducing external exposure and keeping access within the trusted network boundary.',
    outcomes: [
      '50GB+ of offline documents indexed',
      'Available within an isolated LAN',
      'Deployed on Windows IIS with SQL Server',
    ],
  },
  {
    id: 'pharmasuite',
    name: 'PharmaSuite',
    category: 'Enterprise & LAN',
    type: 'Commercial product',
    summary:
      'A commercial operations system designed to bring pharmacy inventory and day-to-day workflows into one place.',
    tech: ['C#', '.NET', 'SQL Server', 'Inventory'],
    screenshots: [
      {
        src: '/assets/projects/pharmasuite-home.png',
        title: 'Home',
        alt: 'PharmaSuite landing page with pharmacy inventory and dispensing information',
      },
      {
        src: '/assets/projects/pharmasuite-dashboard.png',
        title: 'Dashboard',
        alt: 'PharmaSuite pharmacy dashboard with inventory and expiry summaries',
      },
      {
        src: '/assets/projects/pharmasuite-counter-pos.png',
        title: 'Counter POS',
        alt: 'PharmaSuite counter point-of-sale and prescription checkout',
      },
      {
        src: '/assets/projects/pharmasuite-reports.png',
        title: 'Reports & Exports',
        alt: 'PharmaSuite reports and sales export dashboard',
      },
      {
        src: '/assets/projects/pharmasuite-staff.png',
        title: 'Staff & Roles',
        alt: 'PharmaSuite staff and role management screen',
      },
    ],
    problem:
      'Pharmacy operations depend on accurate inventory visibility and clear, repeatable workflows across daily tasks.',
    architecture:
      'A .NET application organizes operational workflows and persists business records in SQL Server, with product boundaries suited to a commercial desktop environment.',
    security:
      'The application keeps operational data in its configured SQL Server environment and follows role-aware access patterns for business workflows.',
    outcomes: [
      'Unified inventory and pharmacy operations',
      'Structured business data in SQL Server',
      'Commercial product foundation',
    ],
  },
  {
    id: 'bee',
    name: 'BEE',
    category: 'APIs & Backend',
    type: 'Full-stack product',
    summary:
      'A web product combining a typed front end with a Python API and relational data storage.',
    tech: ['TypeScript', 'Python', 'FastAPI', 'PostgreSQL'],
    liveUrl: 'https://bee-7.vercel.app',
    repoUrl: 'https://github.com/akbarkhant/BEE.git',
    screenshots: [
      {
        src: '/assets/projects/bee-home.png',
        title: 'Home',
        alt: 'BEE backend engineering encyclopedia home page',
      },
      {
        src: '/assets/projects/bee-search-results.png',
        title: 'Search Results',
        alt: 'BEE search results showing engineering articles',
      },
      {
        src: '/assets/projects/bee-article-detail.png',
        title: 'Article Detail',
        alt: 'BEE engineering article with related topics and complexity panel',
      },
      {
        src: '/assets/projects/bee-graph-explorer.png',
        title: 'Graph Explorer',
        alt: 'BEE graph explorer visualizing related engineering topics',
      },
    ],
    problem:
      'The product needed a maintainable interface and a fast, clearly defined backend API that can evolve independently.',
    architecture:
      'A TypeScript-powered web client integrates with a Python FastAPI service, with PostgreSQL providing persistent relational storage.',
    security:
      'The API boundary separates user-facing behavior from data access. Production configuration should keep secrets outside source control and enforce HTTPS at the hosting edge.',
    outcomes: [
      'Typed client and documented API boundary',
      'FastAPI services backed by PostgreSQL',
      'Live web deployment',
    ],
  },
  {
    id: 'nexora-bpo',
    name: 'Nexora BPO',
    category: 'Full-Stack Web',
    type: 'Business website',
    summary:
      'A public-facing website showcasing Nexora’s call center and customer experience, lead generation, and technology services.',
    tech: [],
    liveUrl: 'https://nexorabpo.vercel.app',
    screenshots: [
      {
        src: '/assets/projects/nexora-home.png',
        title: 'Home',
        alt: 'Nexora website homepage introducing its BPO services',
      },
      {
        src: '/assets/projects/nexora-services.png',
        title: 'Services',
        alt: 'Nexora call center, lead generation, and technology services',
      },
      {
        src: '/assets/projects/nexora-difference.png',
        title: 'The Nexora Difference',
        alt: 'Nexora approach and team partnership information',
      },
      {
        src: '/assets/projects/nexora-contact.png',
        title: 'Contact',
        alt: 'Nexora contact form for requesting a conversation',
      },
    ],
    problem:
      'Explain Nexora’s BPO services clearly and give potential clients a direct way to start a conversation.',
    architecture: 'Implementation details and technology stack were not provided.',
    security: 'Hosting and security implementation details were not provided.',
    outcomes: [
      'Showcases call center & CX, lead generation, and technology services',
      'Highlights Nexora’s flexible partnership approach',
      'Provides a contact form and live website',
    ],
  },
];

export const techStack = [
  {
    category: 'Languages',
    description: 'Tools for product code and reliable services.',
    items: ['TypeScript', 'JavaScript', 'C#', 'Python', 'SQL'],
  },
  {
    category: 'Frontend & Frameworks',
    description: 'Interfaces and application frameworks for the right environment.',
    items: ['React', 'Angular', 'ASP.NET Core', '.NET', 'FastAPI', 'Node.js'],
  },
  {
    category: 'Data & Infrastructure',
    description: 'Production foundations for connected and offline systems.',
    items: ['PostgreSQL', 'SQL Server', 'Linux VPS', 'Nginx', 'PM2', 'Windows IIS', 'Socket.io'],
  },
];

export const experience = [
  {
    period: 'Product engineering',
    title: 'Full-Stack Software Engineer',
    description:
      'Design and build complete product experiences—from responsive user interfaces and APIs through data modeling and production operations.',
  },
  {
    period: 'Enterprise systems',
    title: 'Enterprise Systems Architect',
    description:
      'Deliver practical internal software for private networks, including offline document discovery, LAN deployment, and operational workflows.',
  },
  {
    period: 'Production ownership',
    title: 'Deployment & Infrastructure',
    description:
      'Take applications from development to production across Linux VPS, Nginx, PM2, Windows IIS, and managed web platforms.',
  },
];

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/akbarkhant', icon: 'Github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/akbarkhant', icon: 'Linkedin' },
  { label: 'Twitter / X', href: 'https://twitter.com/akbarkhant', icon: 'Twitter' },
  { label: 'Dev.to', href: 'https://dev.to/akbarkhant', icon: 'Code2' },
  { label: 'Email', href: 'mailto:akbarkhant101@gmail.com', icon: 'Mail' },
];

export const contactDetails = {
  email: 'akbarkhant101@gmail.com',
  projectTypes: [
    'Full-Stack Web App / SaaS',
    'Enterprise or Offline LAN System',
    'VPS Deployment & DevOps',
    'Custom API & Automation',
    'Other / Not sure yet',
  ],
};
