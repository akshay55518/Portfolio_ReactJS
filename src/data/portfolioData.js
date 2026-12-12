export const profile = {
  name: "Akshay E",
  role: "Backend Developer",
  email: "akshay.e.elayadath@gmail.com",
  phone: "+91 80759 51964",
  phoneHref: "+918075951964",
  location: "Kozhikode, Kerala, India",
  github: "https://github.com/akshay55518",
  linkedin: "https://linkedin.com/in/akshay55518",
  image: "/profile.jpg",
  resume: "/resume.pdf",
};

export const aboutCopy = [
  "I started my development journey with Python and Django and gradually expanded into full-stack and backend engineering. My professional experience has exposed me to real-world SaaS platforms, business automation, payment integrations, messaging systems, databases and cloud infrastructure.",
  "Currently, I primarily work with Node.js, building backend functionality for business applications and multi-module platforms. I enjoy understanding how complete systems work, from database structures and APIs to external integrations and production deployment.",
];

export const expertiseGroups = [
  {
    name: "Backend development",
    emphasis: true,
    skills: [
      { name: "Node.js", featured: true },
      { name: "JavaScript", featured: true },
      { name: "Python" },
      { name: "Django" },
      { name: "Django REST Framework" },
      { name: "REST APIs" },
      { name: "API Maker", note: "custom Node.js backend platform" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "SQLite" },
    ],
  },
  {
    name: "Frontend development",
    skills: [
      { name: "React.js" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
  },
  {
    name: "Cloud & infrastructure",
    skills: [
      { name: "AWS EC2" },
      { name: "AWS RDS" },
      { name: "AWS S3" },
      { name: "Linux" },
      { name: "Nginx" },
      { name: "Docker" },
      { name: "Server management" },
    ],
  },
  {
    name: "Integrations & automation",
    skills: [
      { name: "Stripe" },
      { name: "WhatsApp Business API" },
      { name: "SMTP" },
      { name: "Celery" },
      { name: "Redis" },
      { name: "Third-party API integrations" },
      { name: "Workflow automation" },
    ],
  },
];

export const currentExperience = {
  company: "Brand Magics",
  role: "Backend Developer",
  location: "Kochi / Nanjangud, India",
  period: "Start date - Present",
  responsibilities: [
    "Build backend functionality for a multi-module SaaS business platform.",
    "Develop features with a custom Node.js architecture through API Maker.",
    "Contribute across workforce management, CRM, marketing automation and sales workflows.",
    "Implement REST APIs and business logic for operational workflows.",
    "Integrate third-party payment and messaging services.",
    "Handle database operations, production troubleshooting and AWS deployment-related work.",
  ],
};

export const caseStudies = [
  {
    id: "enterprise-saas",
    number: "01",
    category: "Business software / SaaS",
    title: "Enterprise SaaS Management Platform",
    summary:
      "A centralized platform for coordinating workforce, customer engagement and sales operations across connected business workflows.",
    problem:
      "Teams need a consistent way to manage operational work, customer communication and sales activity without separating each workflow into disconnected tools.",
    solution:
      "A multi-module SaaS platform brings workforce management, CRM and marketing automation, and sales operations together.",
    contribution:
      "Contributed module-level backend features, API implementation, business logic and integrations. This description is scoped to my contributions, not sole platform ownership.",
    implementation:
      "Backend development in Node.js and JavaScript through API Maker's custom architecture, connecting business workflows with databases and external services.",
    stack: ["Node.js", "JavaScript", "API Maker", "Databases", "External APIs"],
    flow: ["Business teams", "Node.js APIs", "Connected workflows", "Data & services"],
    workstreams: [
      {
        title: "Workforce management",
        items: [
          "Task assignment and employee management",
          "Organizational units within a company",
          "Location-aware work and mobile task start/stop",
          "Project progress, timelines and working-hour calculations",
        ],
      },
      {
        title: "CRM & marketing automation",
        items: [
          "Contact and lead management",
          "Email and WhatsApp campaigns",
          "Public lead forms and landing pages",
          "Workflow automation",
        ],
      },
      {
        title: "Sales & commerce",
        items: [
          "Customer, partner and product management",
          "E-commerce sites, sales funnels and checkout pages",
          "Upsell and downsell workflows",
          "Invoices, quotations, estimates, RFPs and RFQs",
        ],
      },
    ],
  },
  {
    id: "hospitality-platform",
    number: "02",
    category: "Hospitality / Guest experience",
    title: "Hospitality Management & Guest Experience Platform",
    summary:
      "A hospitality platform connecting hotel operations with guest-facing, QR-led and mobile workflows.",
    problem:
      "Guest access, mobile ordering and payment workflows need to work together while supporting hotel operations.",
    solution:
      "QR-based guest access and mobile application workflows connect guests to ordering and payment experiences.",
    contribution:
      "Developed backend functionality and integration-related features for platform workflows.",
    implementation:
      "Connected guest actions, geofencing and payment services through backend APIs and database operations.",
    stack: [
      "Node.js",
      "JavaScript",
      "API integrations",
      "Payment services",
      "Database systems",
    ],
    flow: ["Guest access", "QR & geofencing", "Mobile orders", "Payment"],
    features: [
      "QR-based guest access",
      "Geofencing",
      "Payment integration",
      "User management",
      "Mobile order placement",
      "Guest-facing application workflows",
    ],
  },
  {
    id: "document-to-qr",
    number: "03",
    category: "Document workflow",
    title: "Document-to-QR Publishing Workflow",
    summary:
      "A website workflow for uploading documents and generating QR codes that point back to those documents.",
    problem:
      "Users need a straightforward way to share uploaded documents through a scannable code.",
    solution:
      "A document upload flow associates each uploaded file with a generated QR code.",
    contribution:
      "Built website and QR-generation functionality for the upload-to-share workflow.",
    implementation:
      "Document upload, QR creation and a link between the uploaded document and its generated code.",
    stack: [],
    flow: ["Upload document", "Process file", "Generate QR", "Open document"],
    features: [
      "Document upload workflow",
      "QR generation",
      "Document-to-code linking",
    ],
  },
  {
    id: "qr-workflow",
    number: "04",
    category: "Application workflow",
    title: "QR Generation System",
    summary:
      "A QR-generation solution built to support practical application workflows.",
    problem:
      "Application flows need a reliable way to turn an input or destination into a scannable QR code.",
    solution:
      "QR generation is integrated as a focused step within the application workflow.",
    contribution:
      "Implemented QR-generation functionality for application use cases.",
    implementation:
      "A concise generate-and-use flow without adding unverified capabilities.",
    stack: [],
    flow: ["Workflow input", "QR generation", "Scannable output"],
    features: ["QR generation", "Application workflow integration"],
  },
];

export const personalProjects = [
  {
    number: "P01",
    title: "Commerce Application",
    description:
      "An e-commerce application with product browsing, cart, checkout and payment flows.",
    stack: ["Django", "React", "PostgreSQL", "JWT"],
  },
  {
    number: "P02",
    title: "Movie Browser",
    description:
      "A React application for searching and filtering movie listings.",
    stack: ["React", "CSS", "Tailwind CSS", "TMDB API"],
  },
  {
    number: "P03",
    title: "Student Management Application",
    description:
      "A small application for maintaining student records, attendance and grades.",
    stack: ["Django", "CRUD workflows"],
  },
  {
    number: "P04",
    title: "Portfolio Content Manager",
    description:
      "A project-management interface for maintaining portfolio descriptions and categories.",
    stack: ["Django", "SQLite", "Bootstrap"],
  },
];

export const engineeringPrinciples = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Map the business workflow and technical requirements before choosing an implementation.",
  },
  {
    number: "02",
    title: "Design the backend",
    description:
      "Build structured APIs, database-driven functionality and maintainable business logic.",
  },
  {
    number: "03",
    title: "Integrate systems",
    description:
      "Connect external services, payment gateways, messaging providers and other platforms.",
  },
  {
    number: "04",
    title: "Deploy and maintain",
    description:
      "Work with cloud infrastructure, production environments, debugging and ongoing improvements.",
  },
];

export const education = {
  degree: "B.Tech in Mechanical Engineering",
  institution: "Calicut University, Institute of Engineering and Technology",
  graduation: "2021",
  training: [
    "Python Programming - Quest Innovative Solutions, Calicut",
    "QA/QC Intern (2020) - Techshore Inspection Services, Cochin",
    "MEP Training - Adi Institute of Quality Engineering, Calicut",
  ],
};
