export const profile = {
  name: 'Tristan H. Ranera',
  firstName: 'Tristan',
  role: 'AI Automation Specialist',
  tagline: 'TechSpecialist · Web & SEO Project Manager · CRM & Automation Specialist',
  location: 'Sorsogon City, Philippines',
  phone: '+63 991 756 0145',
  email: 'tristanranera1928@gmail.com',
  about: 'Results-driven Tech Specialist and Project Manager with hands-on experience in web project management, SEO coordination, CRM systems, workflow automation, startup operations, and content creation. Experienced in coordinating clients, designers, and developers while ensuring project deliverables are completed on time. Skilled in automation systems, technical communication, operations support, and digital growth strategies.',
}

export const expertise = [
  'CRM Systems & Automation',
  'Web & SEO Project Management',
  'Workflow Automation (n8n, Zapier)',
  'GoHighLevel Funnels & CRM',
  'Content Strategy & YouTube',
  'Technical Communication',
]

export const skills = [
  { category: 'Automation & CRM', items: ['GoHighLevel','LeadConnector','ActiveCampaign','Zapier','n8n','ClickFunnels'] },
  { category: 'Web & SEO',        items: ['WordPress','Elementor','Google Analytics','Google Tag Manager','SEO Coordination'] },
  { category: 'Project Tools',    items: ['ClickUp','Trello','Slack','Roundcube','ZeroBounce','AddEvent'] },
  { category: 'AI & Content',     items: ['Claude AI','Gemini AI','Canva','Adobe Photoshop','PowerDirector','Restream'] },
  { category: 'Diagramming',      items: ['Lucidchart','Draw.io'] },
]

export const experience = [
  {
    title: 'Web & SEO Project Manager',
    company: 'GodoWeb',
    period: 'September 2025 – Present',
    type: 'work' as const,
    bullets: [
      'Managed website and SEO project timelines for startup clients',
      'Coordinated between clients, designers, and developers to ensure accurate project execution',
      'Presented website revisions and updates directly to clients',
      'Used Roundcube and internal CRM systems for communication and project tracking',
      'Ensured project deliverables were mapped and completed on time',
    ],
  },
  {
    title: 'Tech Specialist & Automation Specialist',
    company: 'Freelance',
    period: '2025 – Present',
    type: 'work' as const,
    bullets: [
      'Built and optimized workflows using GoHighLevel, Zapier, ActiveCampaign, and n8n',
      'Managed CRM automations, SMS/email systems, and operational workflows',
      'Developed websites and funnels using WordPress, Elementor, and GoHighLevel',
    ],
  },
  {
    title: 'Content Creator & Tech YouTuber',
    company: 'Self-employed',
    period: '2020 – 2024',
    type: 'work' as const,
    bullets: [
      'Produced and published technology-focused videos and reviews',
      'Built audience engagement through strategies and social media content',
      'Managed scripting, editing, branding, publishing, and audience interaction',
    ],
  },
  {
    title: 'Cold Caller & Sales Trainee',
    company: 'Sales Training',
    period: 'Prior experience',
    type: 'work' as const,
    bullets: [
      'Conducted outbound cold calls to real leads through practical sales training',
      'Successfully closed qualified prospects using relationship-building',
      'Demonstrated strong objection-handling and impromptu communication skills',
    ],
  },
]

export type Project = {
  title: string
  category: string
  description: string
  tools: string[]
  image?: string        // Drop your screenshot in public/projects/ and add the path here
  accentColor: string
  outcome?: string
}

export const projects: Project[] = [
  {
    title: 'CRM Automation for Startup Client',
    category: 'GoHighLevel / CRM',
    description: 'Built a complete GoHighLevel pipeline with automated follow-up sequences, SMS/email triggers, and lead scoring for a startup client.',
    tools: ['GoHighLevel','ActiveCampaign','Zapier'],
    accentColor: '#F4793A',
    outcome: 'Reduced manual follow-up time by ~80%',
    image: '/projects/project-crm.jpg',
  },
  {
    title: 'Multi-Platform Onboarding Workflow',
    category: 'n8n Automation',
    description: 'Designed an n8n workflow that triggers onboarding sequences across email, Slack, and CRM automatically when a new client signs up.',
    tools: ['n8n','Slack','Roundcube','ZeroBounce'],
    accentColor: '#F4793A',
    outcome: 'Zero manual onboarding steps required',
    image: '/projects/project-workflow.jpg',
  },
  {
    title: 'SEO Project Dashboard',
    category: 'Web & SEO',
    description: 'Coordinated a full WordPress SEO overhaul for multiple GodoWeb clients — tracking timelines, revisions, and deliverables across 10+ projects.',
    tools: ['WordPress','Google Analytics','Google Tag Manager','ClickUp'],
    accentColor: '#F4793A',
    outcome: 'All 10 sites delivered on schedule',
    image: '/projects/project-seo.jpg',
  },
  {
    title: 'Sales Funnel Build — GoHighLevel',
    category: 'Funnel & Web',
    description: 'Built a high-converting sales funnel using GoHighLevel and ClickFunnels, integrated with CRM automation and email sequences.',
    tools: ['GoHighLevel','ClickFunnels','ActiveCampaign'],
    accentColor: '#F4793A',
    outcome: 'Complete lead-to-close automation',
    image: '/projects/project-funnel.jpg',
  },
  {
    title: 'Tech YouTube Channel (2020–2024)',
    category: 'Content Creation',
    description: 'Produced and published technology-focused content for 4 years — scripting, editing, publishing, and audience engagement strategy.',
    tools: ['PowerDirector','Canva','Restream','Adobe Photoshop'],
    accentColor: '#F4793A',
    outcome: '4 years of consistent content output',
    image: '/projects/project-youtube.jpg',
  },
  {
    title: 'Capstone Project — BSIT',
    category: 'Academic',
    description: 'Outstanding Capstone Project recognized by The Lewis College — a full technical system built during BSIT program (2023–2024).',
    tools: ['Technical Systems','Project Management','Documentation'],
    accentColor: '#F4793A',
    outcome: 'Outstanding Capstone recognition',
    image: '/projects/project-capstone.jpg',
  },
]

export const certifications = [
  { title: 'Introduction to CyberSecurity', issuer: 'Cisco', year: '2024' },
  { title: 'Graphics Design & Social Media Development — Outstanding Trainee', issuer: 'digitalJobsPH', year: '2023' },
  { title: 'Create B2B Sales Cold Calling Scripts & Value Propositions', issuer: 'Udemy', year: '2026' },
  { title: 'Certificate of Completion of Internship', issuer: 'DICT', year: '2023' },
  { title: 'Outstanding Capstone Project', issuer: 'The Lewis College', year: '2023–2024' },
]

export const education = [
  { school: 'The Lewis College', degree: 'Bachelor of Science in Information Technology', year: '2024' },
]

export const extra = ['Civil Service Professional Eligibility Passer (Philippines)']
