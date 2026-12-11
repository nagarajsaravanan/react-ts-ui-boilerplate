export interface SkillCategory {
  title: string
  badge: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  start: string
  end: string
  points: string[]
  tech_used: string[]
}

export interface AwardItem {
  technical_excellence: string
  award_name: string
  company: string
  text: string
  tags: string[]
}

export interface ProjectItem {
  name: string
  company: string
  description: string
  key_engineering_contributions: string[]
  technology_used: string[]
}

export interface ContactInfo {
  title: string
  text: string
  tag: string
  email: string
  phone: string
  linkedin: string
  github: string
}

export interface PortfolioData {
  professional_summary: string
  skills: SkillCategory[]
  professional_experience: ExperienceItem[]
  awards_and_recognitions: AwardItem
  featured_enterprice_projects: ProjectItem[]
  get_in_touch_and_collaborate: ContactInfo
}

export interface SkillCategoryGroup {
  id: string
  label: string
  titles: readonly string[] | null
}

export const portfolioData: PortfolioData = {
  professional_summary:
    'Senior MERN/MEAN Stack Developer with 6+ years of experience building scalable web applications, OTT platforms, and enterprise solutions using Angular, React.js, Node.js, Next.js, Nest.js, Express.js, and MongoDB. Experienced in designing REST APIs, microservices, JWT/OAuth, Authentication, Authorization and real-time applications. Strong problem-solving skills with hands-on experience in debugging, troubleshooting, root cause analysis, production issue resolution, and hotfix implementation. Strong background in product development, performance optimization, and delivering reliable applications using modern engineering practices.',
  skills: [
    {
      title: 'Programming Languages',
      badge: ['JavaScript', 'TypeScript'],
    },
    {
      title: 'Frontend Development',
      badge: [
        'Angular',
        'React.js',
        'Redux',
        'HTML5',
        'CSS3',
        'CSS Modules',
        'SCSS',
        'Tailwind CSS',
      ],
    },
    {
      title: 'Backend Development',
      badge: [
        'Node.js',
        'Next.js',
        'Express.js',
        'REST APIs',
        'Microservices',
        'Redis',
        'Apache Kafka',
        'Elasticsearch',
      ],
    },
    {
      title: 'Databases',
      badge: ['MongoDB', 'MySQL', 'Cassandra', 'Vertica'],
    },
    {
      title: 'Cloud & DevOps',
      badge: ['AWS', 'Firebase', 'Docker', 'Kubernetes', 'Git', 'CI/CD'],
    },
    {
      title: 'Testing & Code Quality',
      badge: ['Jest', 'Mocha', 'Chai.js', 'SonarQube'],
    },
    {
      title: 'Architecture & Engineering',
      badge: ['Microservices Architecture', 'R&D', 'PoC Development'],
    },
    {
      title: 'Project Management',
      badge: [
        'Agile Methodology',
        'User Story Writing',
        'Sub-task Breakdown',
        'Sprint Planning & Execution',
      ],
    },
  ],
  professional_experience: [
    {
      role: 'Senior Software Development Engineer',
      company: 'Sutherland Global Solutions (Client: Philips)',
      start: 'June 2024',
      end: 'April 2025',
      points: [
        'Architected and delivered high-availability enterprise web modules using React.js, Angular, Next.js and Node.js for Philips.',
        'Optimized MongoDB aggregation queries and Express REST APIs to reduce data latency.',
        'Engineered a reusable React component library, boosting UI consistency and delivery speed across sprint teams.',
        'Maintained high code quality through active peer code reviews and clean architecture standards.',
      ],
      tech_used: [
        'Enterprise Web',
        'Angular',
        'React.js',
        'Next.js',
        'Node.js',
        'MongoDB',
        'REST APIs',
        'Agile',
      ],
    },
    {
      role: 'Software Development Engineer G II',
      company: 'Contus Tech',
      start: 'November 2019',
      end: 'May 2024',
      points: [
        'Developed core VPlayed OTT streaming features including custom video player controls, subtitles, audio track switching, and live broadcasting.',
        'Built event-driven microservices with Node.js, Next.js and Apache Kafka for user authentication, licensing, and automated subscriptions.',
        'Integrated Redis caching and Elasticsearch to handle high-traffic content discovery with sub-10ms response times.',
        'Configured cloud infrastructure on AWS and implemented multi-currency payment gateways (Stripe, PayPal, Razorpay).',
      ],
      tech_used: [
        'VPlayed OTT',
        'Streaming Media',
        'Microservices',
        'Apache Kafka',
        'Redis',
        'Elasticsearch',
        'AWS',
      ],
    },
    {
      role: 'Junior Software Developer',
      company: 'Askan Tech',
      start: 'December 2018',
      end: 'July 2019',
      points: [
        'Built dynamic web application modules and customized database schemas using PHP (Laravel, CodeIgniter) and Vue.js.',
        'Collaborated on production feature enhancements, bug resolution, and unit testing to ensure reliable deployment.',
      ],
      tech_used: ['PHP', 'Laravel', 'CodeIgniter', 'Vue.js', 'MySQL'],
    },
  ],
  awards_and_recognitions: {
    technical_excellence: '2021',
    award_name: 'Multi Tech Wizard Award',
    company: 'Contus Tech',
    text: 'Recognized for technical excellence, adaptability across multiple technologies, and consistent contribution to project delivery.',
    tags: ['Technical Excellence', 'Cross-Stack Adaptability', 'Consistent Delivery'],
  },
  featured_enterprice_projects: [
    {
      name: 'VPlayed – OTT Streaming Platform',
      company: 'Contus Tech',
      description:
        'Enterprise SaaS-based OTT platform enabling broadcasters and content owners to manage, stream, and monetize live and on-demand video content.',
      key_engineering_contributions: [
        'Developed scalable OTT modules including content management, video workflows, subscriptions, and user management.',
        'Built backend services and REST APIs using Node.js, Next.js, and Express.js with microservices architecture.',
        'Integrated AWS media services, payment gateways, caching, and search solutions to improve platform scalability.',
      ],
      technology_used: [
        'React.js',
        'Angular',
        'Node.js',
        'Next.js',
        'Express.js',
        'MongoDB',
        'AWS',
        'Redis',
        'Kafka',
        'Elasticsearch',
      ],
    },
    {
      name: 'Digital Twin Coil',
      company: 'Philips Healthcare',
      description:
        'Enterprise healthcare analytics platform for monitoring MRI coil performance and operational insights.',
      key_engineering_contributions: [
        'Developed interactive dashboards to visualize healthcare equipment performance and analytics data.',
        'Built REST APIs for data aggregation, filtering, and reporting workflows.',
        'Optimized database queries and application performance for faster data visualization.',
      ],
      technology_used: [
        'Angular',
        'React.js',
        'Redux',
        'Node.js',
        'Next.js',
        'Nest.js',
        'Express.js',
        'MongoDB',
        'Vertica',
      ],
    },
    {
      name: 'Daily Management Board – Philips Healthcare',
      company: 'Philips Healthcare',
      description:
        'Enterprise KPI management platform used for tracking operational metrics and business performance.',
      key_engineering_contributions: [
        'Developed KPI dashboards with data visualization and reporting capabilities.',
        'Implemented backend APIs for KPI management, user access, and configuration workflows.',
        'Improved application usability through reusable React components and optimized API integration.',
      ],
      technology_used: [
        'Angular',
        'React.js',
        'Redux',
        'Node.js',
        'Next.js',
        'Express.js',
        'MongoDB',
      ],
    },
    {
      name: 'Kripalunidhi (JKP) – Spiritual Content Platform',
      company: 'Contus Tech',
      description:
        'Subscription-based content streaming platform supporting digital content delivery.',
      key_engineering_contributions: [
        'Developed responsive web applications for users and administrators.',
        'Built APIs for content management, user management, and subscription workflows.',
        'Integrated cloud storage solutions for scalable content delivery.',
      ],
      technology_used: [
        'Angular',
        'React.js',
        'Redux',
        'Node.js',
        'Next.js',
        'Express.js',
        'MongoDB',
        'AWS S3',
      ],
    },
  ],
  get_in_touch_and_collaborate: {
    title: "LET'S CONNECT",
    text: "Whether you are architecting a high-throughput OTT streaming platform, modernizing distributed microservices, or assembling an elite full-stack engineering team — let's connect and build something extraordinary.",
    tag: 'Open for Opportunities',
    email: 'nagaraj.srvn@gmail.com',
    phone: '+916374983448',
    linkedin: 'https://www.linkedin.com/in/nagaraj-r-385049147/',
    github: 'https://github.com/nagarajsaravanan',
  },
}

export const SKILL_CATEGORY_GROUPS: readonly SkillCategoryGroup[] = [
  {
    id: 'all',
    label: 'All Skills',
    titles: null,
  },
  {
    id: 'frontend',
    label: 'Frontend & Core',
    titles: ['Programming Languages', 'Frontend Development'],
  },
  {
    id: 'backend',
    label: 'Backend & Architecture',
    titles: ['Backend Development', 'Databases', 'Architecture & Engineering'],
  },
  {
    id: 'cloud-delivery',
    label: 'Cloud, QA & Delivery',
    titles: ['Cloud & DevOps', 'Testing & Code Quality', 'Project Management'],
  },
]
