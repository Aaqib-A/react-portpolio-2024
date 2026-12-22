// Single source of truth for every piece of content on the site.
// Used by the React UI, the interactive terminal, the build-time
// llms.txt / sitemap generator in vite.config.ts, and resume.json (src/lib/resume.ts).

export type SectionId =
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'personal-projects'
  | 'research'
  | 'education'
  | 'certifications'
  | 'contact'

/** Sections that are built but kept off the site for now: the page, nav, terminal and llms.txt all skip them.
    Remove an id here to bring its section back. */
// export const hiddenSections: readonly SectionId[] = ['projects']
export const hiddenSections: readonly SectionId[] = []
export const isShown = (id: SectionId) => !hiddenSections.includes(id)

export interface Link {
  label: string
  url: string
}

export interface Experience {
  role: string
  tag?: string
  company: string
  /** One-line description of the company, set in italics under its name as on the resume. */
  about?: string
  companyUrl?: string
  location?: string
  period: string
  /** Research supervisor, for research roles. */
  supervisor?: string
  points: string[]
  tech: string[]
}

export interface Education {
  degree: string
  /** The degree-awarding body, shown with the most emphasis. */
  institution: string
  /** Affiliated college, when the institution is a university. */
  college?: string
  location: string
  period: string
  grade: string
  /** Class or distinction awarded, shown after the grade. */
  honours?: string
  thesis?: string
  supervisor?: string
  /** Coursework, in the order it should read. */
  coursework: string[]
}

export interface Publication {
  title: string
  /** Author list in byline order, as printed in the paper. */
  authors: string[]
  /** One or two sentences on what the paper does. Used by llms.txt. */
  description: string
  venue: string
  publisher?: string
  date: string
  url: string
  doi?: string
  /** Code that accompanies the paper. */
  codeUrl?: string
}

export interface Certification {
  name: string
  issuer: string
  date: string
  credentialId?: string
  /** Public page that verifies the credential. */
  url: string
}

/** Client work from the resume. There is no repo; some have a public product page. */
export interface Project {
  name: string
  period: string
  tagline: string
  points: string[]
  tech: string[]
  /** The product's public page, when it has one. Cards with a url become links. */
  url?: string
}

/** Something I built on my own, published on GitHub. */
export interface PersonalProject {
  name: string
  /** GitHub repository name, used to merge in live stats and as a terminal `open` target. */
  repo: string
  tagline: string
  points: string[]
  tech: string[]
  url: string
}

export const personal = {
  firstName: 'Aaqib',
  lastName: 'Ansari',
  title: 'Senior Software Engineer',
  location: 'Mumbai, India',
  /** ISO 3166-1 alpha-2 country code, for resume.json. */
  countryCode: 'IN',
  /** The live site; resume.json links here wherever it is generated (build, terminal or CLI). */
  website: 'https://aaqib-ansari.dev',
  email: 'aaqib.ansari022@gmail.com',
  githubUser: 'Aaqib-A',
  resumeUrl: 'https://drive.google.com/file/d/1WK_HHL-oEFYW5sEQEzTmL_cHcaRg0VEU/view?usp=sharing',
  status: 'Open to research opportunities, collaborations & freelance work',
  /** Part of the bio that the hero sets in bold. */
  bioHighlight: 'reliable AI and data systems',
  bio: "Software Engineer with 6+ years across industry and research. I'm interested in reliable AI and data systems: models that turn natural language into working code, and software that scientists can trust with their data. I've explored these ideas through my paper NLI-GSC (IJACSA, 2022), natural-language-to-SQL tools in industry, and analysis software built with scientists at the Indian Institute of Geomagnetism. I care about research that others can rerun and extend.",
  currentWork: {
    text: 'Currently a Software Engineer at',
    company: 'The Ninja Studio',
  },
} as const

export const fullName = `${personal.firstName} ${personal.lastName}`

export const socials: Link[] = [
  { label: 'GitHub', url: 'https://github.com/Aaqib-A' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/aaqib-ansari-8021118a/' },
  { label: 'ORCID', url: 'https://orcid.org/0000-0002-2018-5132' },
  { label: 'Email', url: `mailto:${personal.email}` },
]

export const terminalIntro: { prompt: string; output: string }[] = [
  { prompt: 'echo $STATUS', output: personal.status },
  { prompt: 'echo $LOCATION', output: personal.location },
  { prompt: 'echo $STACK', output: 'Python · Django · Node.js · PostgreSQL · Redis · Docker · Kubernetes · AWS' },
]

/** `short` replaces `label` in the desktop bar, where space is tight; the mobile menu shows `label`. */
type NavLink = { id: SectionId; label: string; short?: string }

export const navLinks: NavLink[] = (
  [
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    // Shortened only while the client Projects link sits beside it.
    { id: 'personal-projects', label: 'Personal Projects', short: isShown('projects') ? 'Personal' : undefined },
    { id: 'research', label: 'Research' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavLink[]
).filter((l) => isShown(l.id))

export const sectionTitles: Record<Exclude<SectionId, 'about'>, string> = {
  skills: 'Skills',
  experience: 'Work Experience',
  projects: 'Projects',
  'personal-projects': 'Personal Projects',
  research: 'Research Papers',
  education: 'Education',
  certifications: 'Certifications',
  contact: 'Contact',
}

export const skills: Record<string, string[]> = {
  Languages: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  Backend: [
    'Django', 'Django REST Framework', 'Django ORM', 'FastAPI', 'Flask', 'Node.js', 'Express.js', 'Celery',
    'Django Channels', 'Microservices', 'REST APIs', 'GraphQL', 'Hasura', 'Jinja', 'Strapi', 'Nix', 'Nix Flakes',
    'Cron Jobs',
  ],
  Frontend: ['React', 'Streamlit', 'Tkinter'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Cassandra DB', 'Time series database (TSDB)', 'Redis', 'Elasticsearch', ],
  'Messaging & Realtime': ['Kafka', 'WebSockets', 'Socket.io', 'MQTT', 'UDP', 'Serialport (RS422)'],
  'AI / ML': [
    'LLMs', 'Generative AI', 'RAG (Retrieval-Augmented Generation)', 'LangChain', 'OpenAI API',
    'Hugging Face Transformers', 'NLP', 'spaCy', 'Whisper', 'Computer Vision', 'Text-to-SQL', 'Pandas', 'NumPy',
    'Matplotlib', 'scikit-learn', 'MCP (Model Context Protocol)', 'Ollama',
  ],
  'DevOps & Cloud': [
    'Docker', 'Kubernetes', 'AWS (EC2, S3, Lambda, RDS, EKS)', 'CI/CD', 'GitHub Actions', 'Nginx',
    'Prometheus', 'Grafana', 'Linux', 'Git', 'Netlify', 'Cloudflare', 'CloudFront', 'Gunicorn',
  ],
  'Testing & Practices': ['pytest', 'TDD', 'Unit Testing', 'Selenium', 'Agile/Scrum'],
  'Security & Compliance': [
    'OAuth2', 'JWT', 'Auth0', 'Clerk', 'SOC 2 Type 2', 'Penetration Test Remediation', 'Vulnerability Management',
  ],
  Tools: ['VS Code', 'Postman', 'Jira'],
}

export const skillsFootnote = '& whatever the software demands next.'

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    tag: 'Current',
    company: 'The Ninja Studio',
    about:
      'The Ninja Studio is a software development company specializing in delivering AI-powered, innovative, and flexible solutions to transform businesses.',
    location: 'Remote',
    period: 'Oct 2024 — Present',
    points: [
      "Led the client's SOC 2 Type 2 audit (Security, Availability and Confidentiality), from gathering control evidence in Sprinto to checking the auditor's draft report against the live AWS environment.",
      "Resolved all 20 findings from an external penetration test (4 Critical, 8 High) and remediated findings from an enterprise customer's supplier security assessment, shipping fixes across the GraphQL API, Kubernetes ingress and customer dashboard.",
      "Serve as the team's DevOps engineer on Kubernetes (AWS EKS) and AWS, diagnosing and resolving production incidents.",
      'Engineered AI prototypes, including retrieval-augmented generation (RAG) chatbots and natural-language-to-SQL tools that turn plain-English questions into database queries, for rapid client-facing validation.',
      'Cut cron job runtime by 85% through performance tuning and automation scripting.',
      'Built lightweight internal tools that speed up AI proof-of-concept delivery.',
      'Maintain and improve software for IoT devices deployed on every continent except Antarctica.',
    ],
    tech: [
      'Python', 'Haskell', 'TypeScript', 'React', 'PostgreSQL', 'Redis', 'SQL', 'Kubernetes', 'Nix',
      'Nix Flakes', 'AWS (RDS, EC2, EKS, S3, CloudFront)', 'Auth0', 'Clerk', 'LLMs', 'RAG', 'NL-to-SQL', 'Cron Jobs', 'Linux', 
      'FastAPI', 'Cassandra DB', 'MySQL', 'Hugging Face Transformers', 'LangChain', 'OpenAI API', 
      'MCP (Model Context Protocol)', 'Git', 'JWT', 'Ollama', 'GitHub Actions',
    ],
  },
  {
    role: 'Python Developer',
    company: 'Rentokil PCI',
    location: 'Mumbai, Maharashtra, India · Hybrid',
    period: 'Jul 2024 — Oct 2024',
    points: [
      'Built and maintained the internal systems used across the company.',
      'Worked full stack in Django: server-rendered Jinja templates on the front end, Django services on the back end.',
      'Designed REST APIs and integrated third-party services.',
      'Wrote and ran scripts that safely modify production databases.',
    ],
    tech: [
      'Python', 'Django', 'Jinja', 'HTML', 'CSS', 'JavaScript', 'PostgreSQL', 'REST', 'Docker', 'Git',
      'pytest', 'TDD', 'Unit Testing', 'JWT', 'Lambda'
    ],
  },
  {
    role: 'Senior Backend Developer',
    company: 'Getafix Technologies',
    about:
      'Getafix is a service based startup company that actively build web and mobile apps for industries like Fintech, Logistics, Retail, and ECommerce.',
    location: 'Bangalore, Karnataka, India · Hybrid',
    period: 'Apr 2022 — Jun 2024',
    points: [
      'Developed and maintained web applications and REST APIs using Python, Django, Django REST Framework, PostgreSQL, and Docker.',
      'Containerized applications with Docker and deployed them to AWS EC2.',
      'Integrated third-party services and APIs, including payment gateways, SMS, maps.',
      'Led a team of backend developers owning task planning and technical guidance through delivery.',
      'Mentored developers and conducted code reviews to raise code quality across the team.',
    ],
    tech: [
      'Python', 'Django', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis',
      'Elasticsearch', 'REST', 'WebSockets', 'Socket.io', 'Docker', 'AWS', 'Linux', 'Cron Jobs', 
      'Celery', 'Strapi', 'Selenium', 'pytest', 'TDD', 'Unit Testing', 'Agile/Scrum', 'Jira', 'Git' , 
      'JWT', 'AWS EC2',
    ],
  },
  {
    role: 'Research Intern',
    tag: 'Research',
    company: 'Indian Institute of Geomagnetism',
    about:
        'An autonomous research institute of the Department of Science & Technology, Government of India, studying geomagnetism and upper-atmosphere physics, including the ionosphere.',
    location: 'Navi Mumbai, Maharashtra, India',
    period: 'Feb 2021 — Mar 2022',
    supervisor: 'Dr. S Sripathi',
points: [
    'Wrote a Python decoder for the binary data files of the institute\'s CADI ionosonde (Canadian Advanced Digital Ionosonde), porting the instrument\'s C reader so raw soundings could be analysed as tables.',
    'Built a Tkinter desktop application that lets scientists load soundings by date, station and time window and view them as ionograms, height–time and frequency–time plots, waterfall plots and iso-electron density contours.',
    'Implemented a histogram-based noise-filtering method from a published paper and added DBSCAN clustering to remove outlier echoes.',
    'Added semi-automatic scaling: the software estimates the E- and F2-layer critical frequencies (fxE, fxF2) and the scientist can correct them by clicking on the plot before saving.',
    'Worked with institute scientists in regular reviews, turning their feedback into features, and drafted an abstract describing the method.',
    ],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Tkinter', 'NumPy', 'scikit-learn', 'C', 'Git'],
  },
  {
    role: 'Associate Analyst',
    company: 'Ugam Solutions',
    location: 'Mumbai, Maharashtra, India',
    period: 'Jul 2018 — Jun 2019',
    points: [
      'Built online surveys with Python, CSS, jQuery, XML and C# on the Decipher and ConfirmIt platforms.',
      'Coordinated with clients to understand their requirements and suggest new ones.',
    ],
    tech: ['Python', 'JavaScript', 'jQuery', 'HTML', 'CSS', 'C#', '.NET', 'Decipher', 'ConfirmIt'],
  },
]

export const projects: Project[] = [
  {
    name: 'Analytiks-AI',
    period: 'Oct 2025 — Present',
    url: 'https://leapvision.ai/',
    tagline:
      'Multi-tenant retail analytics SaaS that turns in-store camera and WiFi data into real-time footfall insights',
    points: [
      'Built real-time people counting and live occupancy for retail stores, ingesting Meraki, Verkada and Unicross camera data streamed over MQTT and Kafka.',
      'Implemented queue management with automated email alerts.',
      'Designed the infrastructure for a multi-tenant management console covering brands, locations, cameras, access points, zones, business hours and users, with audit logs.',
      'Integrated Hasura GraphQL and Go REST APIs, plus a bulk Export API for client integrations, documented in Swagger.',
      'Built camera calibration tooling, Prometheus and Grafana monitoring, and Slack and email alerts for device health.',
      'Learned Haskell and its web framework from scratch for the project.',
    ],
    tech: [
      'Haskell', 'Go', 'React', 'TypeScript', 'Hasura', 'GraphQL', 'PostgreSQL', 'Cassandra DB', 'Kafka', 'MQTT',
      'Kubernetes (AWS EKS)', 'Prometheus', 'Grafana', 'Cloudflare', 'CloudFront', 'Computer Vision',
      'Nix', 'Nix Flakes', 'CI/CD', 'Time series database (TSDB)',
    ],
  },
  {
  name: 'Counter-Drone System - Defense Client',
  period: 'Feb 2023 — Sep 2023',
  tagline: 'Operator software for a real-time drone detection and tracking system',
  points: [
    'Built the operator HMI used to detect and track unauthorized drones in real time.',
    'Integrated multiple sensor subsystems into a single operator interface over serial and network links.',
    'Built a track simulator for system testing and operator training.',
  ],
  tech: ['Node.js', 'Express.js', 'Socket.io', 'Redis', 'WebSockets', 'Kafka', 'UDP', 'Serialport (RS422)'],
},
  {
    name: 'Poonji',
    period: 'Nov 2023 — Jun 2024',
    tagline: 'Loan management system for Warpfy, a fintech that lends small business owners the capital to grow',
    points: [
      'Integrated third-party fintech and data services, including Precisa (bank statement analysis), Digitap (KYC and credit data) and Dataddo (data integration).',
      'Generated downloadable PDF versions of in-app reports with ReportLab.',
    ],
    tech: ['Python', 'Django', 'Django REST Framework', 'Django ORM', 'PostgreSQL', 'ReportLab', 'REST APIs'],
  },
  {
    name: 'Happy Miles',
    period: 'Jun 2023 — Jan 2024',
    tagline: 'Travel management platform for a company that runs educational tours for schools and colleges',
    points: [
      'Built a platform that handles the full tour lifecycle, from creating itineraries and managing tours to showing students how each tour is progressing.',
      'Led a team of backend developers, planning and assigning their tasks and guiding them through delivery.',
    ],
    tech: ['Python', 'Django', 'Django REST Framework', 'REST APIs', 'Django ORM', 'PostgreSQL', 'AWS', 'Nginx', 'Docker'],
  },
  {
    name: 'QuantumArc',
    period: 'Nov 2022 — Jul 2023',
    tagline: 'Event-driven trading platform for high-net-worth individuals (HNIs)',
    points: [
      'Architected event-driven microservices for real-time trading workflows, position protections, stock screening and portfolio management.',
      'Automated stop-loss, target and trailing protections, reducing the need for manual position monitoring.',
      'Built stock screening and backtesting workflows for analysis across the NIFTY 500 and major technology stocks.',
      'Developed F&O (futures and options) workflows with option chains, automated strike selection, and staggered entries and exits.',
    ],
    tech: [
      'Python', 'Django', 'Django REST Framework', 'REST APIs', 'Microservices', 'API Gateway', 'Kafka', 'Redis', 'Elasticsearch',
      'WebSockets', 'Nginx', 'Docker',
    ],
  },
  {
    name: 'Bot360',
    period: 'Apr 2022 — Nov 2022',
    url: 'https://bot360.ai/',
    tagline:
      'AI-powered recruitment platform automating resume screening, candidate assessment, live interviews, coding tests and hiring analytics',
    points: [
      'Automated candidate shortlisting by matching skills from job descriptions against parsed resumes.',
      "Implemented real-time sentiment analysis of candidates' facial expressions during interviews.",
      'Built a virtual interview room with WebRTC video calls, screen sharing and recording, plus a live code editor, whiteboard and chat for technical assessments.',
      'Generated AI reports rating candidates on skills, code quality, interview sentiment and other parameters.',
      'Added interview scheduling that sends candidates their virtual lab links automatically, and collected post-interview feedback from interviewers and candidates.',
    ],
    tech: [
      'Python', 'Django', 'Express.js', 'WebRTC', 'Socket.io', 'Elasticsearch', 'AWS S3', 'Microservices',
      'Nginx', 'Docker', 'Optical Character Recognition (OCR)'
    ],
  },
  {
    name: "Alchemy's Vendor Management System",
    period: 'Sep 2022 — Dec 2023',
    tagline:
      'Upgrade to an HR management system that matches applicants to the jobs they fit best and tracks where each one is placed and who placed them',
    points: [
      "Built a role-based access framework that filters data according to each user's role.",
      'Generated Excel exports for a range of business reports.',
      'Powered the dashboards with complex, efficient Django ORM queries.',
    ],
    tech: ['Python', 'Django',  'Django REST Framework', 'REST APIs', 'Django ORM', 'Nginx', 'Celery', 'Docker', 'Excel'],
  },
  
]

export const personalProjects: PersonalProject[] = [
  {
    name: 'Shop Titans Planner',
    repo: 'shop-titans-planner',
    tagline: 'Isometric shop-layout planner for the game Shop Titans',
    points: [
      'Catalog of ~900 furniture stages with real footprints, prestige and sprites, kept current by a TypeScript sync pipeline over official data, the wiki and community sheets.',
      'Validates layouts: furniture limits, overlaps, zone rules, and door-to-display reachability via path-finding.',
      'Canvas renderer with isometric and top-down views, PNG export and compressed shareable layouts.',
    ],
    tech: ['TypeScript', 'React', 'Zustand', 'Canvas', 'Vitest', 'Docker', 'nginx', 'Netlify'],
    url: 'https://github.com/Aaqib-A/shop-titans-planner',
  },
  {
    name: 'AI Subtitle Generator',
    repo: 'subtitle-generator',
    tagline: 'Whisper-powered subtitles, from any language to any language',
    points: [
      'Streamlit front end that streams videos of up to 20 GB from disk to a transcription backend, then polls for results.',
      'Configurable Whisper model size, automatic source-language detection and optional translation to a target language.',
      'Exports timed .srt subtitles, with optional .vtt output.',
    ],
    tech: ['Python', 'OpenAI Whisper', 'Streamlit', 'MoviePy', 'deep-translator'],
    url: 'https://github.com/Aaqib-A/subtitle-generator',
  },
  {
    name: 'Elasticsearch Book Search',
    repo: 'django-elasticsearch',
    tagline: 'Fast full-text search for a Django app, backed by Elasticsearch',
    points: [
      'Book model indexed into Elasticsearch with django-elasticsearch-dsl; one management command rebuilds the index.',
      'Django REST Framework search endpoint that runs match queries and returns serialized results; a Postman collection is included.',
      'Search page with typo-tolerant (fuzzy) multi-field matching.',
      'Single-node Elasticsearch 8 runs in Docker Compose; a seed script loads 100 classic books.',
    ],
    tech: ['Python', 'Django', 'DRF', 'Elasticsearch', 'Docker'],
    url: 'https://github.com/Aaqib-A/django-elasticsearch',
  },
  {
    name: 'Realtime Chat',
    repo: 'django-chatapp',
    tagline: 'Group chat with live presence on Django Channels',
    points: [
      'WebSocket consumers broadcast messages and online counts through a Redis channel layer.',
      'HTMX-driven UI with allauth sign-in, profiles and group-chat management.',
      'App and Redis containerised with Docker Compose for deployment.',
    ],
    tech: ['Django', 'Channels', 'Redis', 'WebSockets', 'HTMX', 'Docker'],
    url: 'https://github.com/Aaqib-A/django-chatapp',
  },
  {
    name: 'Mini Blockchain',
    repo: 'mini-blockchain',
    tagline: 'Proof-of-work blockchain with multi-node consensus',
    points: [
      'Flask REST API to mine blocks, submit transactions and inspect the chain.',
      'Nodes register peers and resolve conflicts with a longest-valid-chain consensus algorithm.',
      'Run several nodes as Docker containers; a Postman collection is included.',
    ],
    tech: ['Python', 'Flask', 'REST', 'Docker'],
    url: 'https://github.com/Aaqib-A/mini-blockchain',
  },
  {
    name: 'Budget Management API',
    repo: 'budget-management-backend',
    tagline: 'Role-based budgeting REST API',
    points: [
      'Django REST Framework API for users, categories and transactions, with django-filter querying.',
      'OAuth2 authentication, role-based permission classes and request-logging middleware.',
      'Containerised with Docker and served by Gunicorn; PostgreSQL-ready.',
    ],
    tech: ['Django', 'DRF', 'OAuth2', 'PostgreSQL', 'Docker'],
    url: 'https://github.com/Aaqib-A/budget-management-backend',
  },
]

export const publications: Publication[] = [
  {
    title: 'NLI-GSC: A Natural Language Interface for Generating SourceCode',
    authors: ['Aaqib Ahmed R.H. Ansari', 'Deepali R. Vora'],
    description:
      'Proposes a programming-language-independent system that turns natural-language instructions into pseudocode using custom named entity recognition, stores it as XML, then converts that pseudocode into source code in languages such as Python and C. Also introduces a method for building a training dataset from scratch by filling predefined sentence structures with keywords.',
    venue: 'International Journal of Advanced Computer Science and Applications (IJACSA), Vol. 13, No. 1',
    publisher: 'The Science and Information (SAI) Organization',
    date: 'Feb 2022',
    url: 'https://thesai.org/Downloads/Volume13No1/Paper_98-NLI_GSC_A_Natural_Language_Interface_for_Generating_SourceCode.pdf',
    doi: '10.14569/IJACSA.2022.0130198',
    codeUrl: 'https://github.com/Aaqib-A/Creating-PseudoCode-using-NLP',
  },
  {
    title: 'A Review on Generative Adversarial Nets and Its Types',
    authors: ['Aaqib Ahmed R.H. Ansari', 'Siddhant Wade', 'Deepali R. Vora'],
    description:
      'Reviews four GAN variants (the original GAN, Conditional Coordinate GAN (COCO-GAN), StyleGAN2 and Logic-Guided GAN) from the perspectives of theory, algorithms and the mathematics behind them.',
    venue: 'Vidyabharati International Interdisciplinary Research Journal (VIIRJ)',
    date: 'Oct 2021',
    url: 'https://www.viirj.org/specialissues/SP11/Part%2027.pdf#page=170',
  },
  {
    title: 'A Space Shooter Game',
    authors: ['Aaqib Ansari', 'Madhavi Jadhav', 'Megha Sudke', 'Vipul Gawad', 'Vijaya Sagvekar', 'Vinod Sapkal'],
    description:
      'Describes a top-down space shooter built in Unity3D, with mission stages and an open-world mode, and enemy ships, asteroids and bosses driven by basic AI that change course while firing at the player.',
    venue: 'International Journal of Engineering Research in Computer Science and Engineering (IJERCSE)',
    date: 'Mar 2018',
    url: 'https://ijercse.com/specissue/march-2018/30.pdf',
  },
]

export const education: Education[] = [
  {
    degree: 'Master of Engineering in Information Technology',
    institution: 'University of Mumbai',
    college: 'Vidyalankar Institute of Technology',
    location: 'Wadala, Mumbai',
    period: 'Jul 2019 — Jan 2022',
    grade: 'CGPI: 9.18',
    thesis: 'NLI-GSC: A Natural Language Interface for Generating Source Code',
    supervisor: 'Dr. Deepali R. Vora',
    coursework: [
      'High Performance Computing',
      'Data Science',
      'Cloud Computing',
      'Advanced Web Technology',
      'Security & Risk Management',
      'IT Infrastructure Design',
      'Advances in Software Engineering',
      'E-Business & Social Network Analysis',
    ],
  },
  {
    degree: 'Bachelor of Engineering in Information Technology',
    institution: 'University of Mumbai',
    college: "Padmabhushan Vasantdada Patil Pratishthan's College of Engineering",
    location: 'Sion, Mumbai',
    period: 'Aug 2015 — Jul 2018',
    grade: 'CGPI: 7.40',
    coursework: [
      'Data Structures & Algorithm Analysis',
      'Database Management Systems',
      'Advanced Database Management Systems',
      'Object Oriented Programming',
      'Operating Systems',
      'Computer Networks',
      'Distributed Systems',
      'Intelligent Systems',
      'Big Data Analytics',
      'Data Mining & Business Intelligence',
      'Software Engineering',
      'Software Testing & Quality Assurance',
      'System & Web Security',
    ],
  },
  {
    degree: 'Diploma in Information Technology',
    institution: 'Autonomous institute affiliated with the Maharashtra State Board of Technical Education (MSBTE)',
    college: 'Shri Bhagubhai Mafatlal Polytechnic',
    location: 'Vile Parle, Mumbai',
    period: 'Jul 2012 — Jun 2015',
    grade: 'GPA: 7.35 (72.6%)',
    honours: 'First Class with Distinction',
    coursework: [
      'Programming in C, C++ and Java',
      'Data Structures',
      'Database Management Systems',
      'Operating Systems',
      'Data Communication & Networking',
      'TCP/IP Internet',
      'Web Programming',
      'Web Technology',
      'Software Engineering',
      'Object Oriented Modelling and Design',
      'Internet Security',
      'Open Source Technology',
    ],
  },
]

export const certifications: Certification[] = [
  {
    name: 'CKAD Exam Preparation Course (Kubernetes Certified Application Developer)',
    issuer: 'Udemy',
    date: 'Aug 2026',
    credentialId: 'UC-af9b43f7-cc27-42e8-8c21-861be12ef832',
    url: 'https://www.udemy.com/certificate/UC-af9b43f7-cc27-42e8-8c21-861be12ef832/',
  },
  {
    name: 'MongoDB: A Complete Database Administration Course',
    issuer: 'Udemy',
    date: 'Mar 2024',
    credentialId: 'UC-9f08b1cb-42d4-4caf-b5ae-2fbbb63e833e',
    url: 'https://www.udemy.com/certificate/UC-9f08b1cb-42d4-4caf-b5ae-2fbbb63e833e/',
  },
  {
    name: 'MATLAB Onramp',
    issuer: 'MathWorks',
    date: 'Apr 2021',
    credentialId: 'f3800828-c2f1-40db-9268-60b0eba837ef',
    url: 'https://matlabacademy.mathworks.com/progress/share/certificate.html?id=f3800828-c2f1-40db-9268-60b0eba837ef',
  },
  {
    name: 'Natural Language Processing with Classification and Vector Spaces',
    issuer: 'Coursera',
    date: 'Aug 2020',
    credentialId: 'BPGWGAD77NCF',
    url: 'https://www.coursera.org/account/accomplishments/verify/BPGWGAD77NCF',
  },
  {
    name: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'Coursera',
    date: 'Jul 2020',
    credentialId: '4BW2AM27B9ZC',
    url: 'https://www.coursera.org/account/accomplishments/verify/4BW2AM27B9ZC',
  },
  {
    name: 'TensorFlow in Practice',
    issuer: 'Coursera',
    date: 'Jul 2020',
    credentialId: '8R4DZQSD4ABW',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/8R4DZQSD4ABW',
  },
  {
    name: 'AI For Everyone',
    issuer: 'Coursera',
    date: 'Jun 2020',
    credentialId: 'WTXDYLVYRJEG',
    url: 'https://www.coursera.org/account/accomplishments/verify/WTXDYLVYRJEG',
  },
  {
    name: 'Using Python to Interact with the Operating System',
    issuer: 'Coursera',
    date: 'Jun 2020',
    credentialId: '6ZST8RXHJGP4',
    url: 'https://www.coursera.org/account/accomplishments/verify/6ZST8RXHJGP4',
  },
  {
    name: 'Crash Course on Python',
    issuer: 'Coursera',
    date: 'May 2020',
    credentialId: 'SJBTYYJVZHPR',
    url: 'https://www.coursera.org/account/accomplishments/verify/SJBTYYJVZHPR',
  },
  {
    name: 'Introduction to Psychology',
    issuer: 'Coursera',
    date: 'Apr 2020',
    credentialId: 'J5NA8U3J2JFG',
    url: 'https://www.coursera.org/account/accomplishments/verify/J5NA8U3J2JFG',
  },
  {
    name: 'R-Programming A-Z: R For Data Science With Real Exercises',
    issuer: 'Udemy',
    date: 'Dec 2019',
    credentialId: 'UC-3SI26TJJ',
    url: 'https://www.udemy.com/certificate/UC-3SI26TJJ/',
  },
]

export const contact = {
  message:
    "I'm open to research opportunities, collaborations and freelance work, especially in reliable AI and data systems. Send a message below or email me directly.",
}
