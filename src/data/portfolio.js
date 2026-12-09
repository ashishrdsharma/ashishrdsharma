export const profile = {
  name: 'Ashish Sharma',
  designation: 'SEO Specialist | Technical SEO | Frontend Development',
  location: 'New Delhi',
  email: 'ashishrdsharma@gmail.com',
  phone: '+91 9151600297',
  phoneLink: 'tel:+919151600297',
  linkedin: 'https://www.linkedin.com/in/ashishrdsharma',
  resume: '/Ashish_Resume.pdf',
  summary: 'SEO Specialist focused on search strategy, technical and on-page optimization, off-page link building, keyword research, competitor analysis, website audits, and organic performance tracking. Proficient with Google Analytics 4, Search Console, Tag Manager, Keyword Planner, Ahrefs, SEMrush, and Screaming Frog SEO Spider, alongside frontend development in Angular, React.js, Next.js, JavaScript, and TypeScript, and Oracle D2K database applications using Forms, Reports, SQL, and PL/SQL.',
};

export const metrics = [
  { value: '11', label: 'SEO project references supplied' },
  { value: '08', label: 'Frontend and web project references supplied' },
  { value: '07', label: 'ERP and Oracle D2K project references supplied' },
  { value: '14', label: 'Industry sectors listed in the supplied brief' },
];

export const capabilities = [
  {
    number: 'P-01',
    title: 'SEO Strategy & Technical SEO',
    description: 'SEO strategy, technical and on-page SEO, off-page SEO, keyword research, competitor analysis, website audits, and search performance analysis.',
    tags: ['Technical SEO', 'On-Page SEO', 'Off-Page SEO', 'Website Audits'],
    sourceNote: 'Capabilities are drawn from the resume and the supplied project information. No client outcomes or performance figures are implied.',
  },
  {
    number: 'P-02',
    title: 'Organic Growth & Search Optimization',
    description: 'Search optimization supported by keyword research, competitor analysis, performance measurement, and analytics and reporting.',
    tags: ['Keyword Research', 'Competitor Analysis', 'GA4', 'Search Console'],
    sourceNote: 'Search optimization and measurement areas reflect the resume and supplied project information; specific client outcomes and performance figures were not supplied.',
  },
  {
    number: 'P-03',
    title: 'Frontend Development',
    description: 'Responsive websites, user interfaces, single-page applications, and eCommerce experiences using the frontend technologies listed in the resume.',
    tags: ['Angular', 'React.js', 'Next.js', 'JavaScript'],
    sourceNote: 'Frontend technologies and work areas are drawn from the resume and documented project responsibilities; no project outcome metrics are implied.',
  },
  {
    number: 'P-04',
    title: 'Project & Client Management',
    description: 'Requirements gathering, client and project coordination, collaboration with backend and frontend teams, testing, reporting, and delivery.',
    tags: ['Requirements', 'Team Collaboration', 'Testing', 'Delivery'],
    sourceNote: 'Delivery and coordination details reflect the supplied resume and project information; no client outcomes or performance figures are implied.',
  },
];

export const schematicCapabilities = [
  {
    id: 'seo-strategy',
    number: '01',
    circuitCode: 'CIRCUIT 01 // SEO-TECH',
    title: 'SEO Strategy & Technical SEO',
    defaultNode: 'tier1',
    nodes: {
      tier1: {
        detailCode: 'TIER 01 // TECHNICAL & ON-PAGE FOUNDATION',
        label: 'TIER 01 // TECHNICAL & ON-PAGE FOUNDATION',
        value: 'On-Page Optimization & Technical Site Audits',
        summary: 'Optimizes HTML title tags, meta descriptions, heading hierarchy, URL structures, and internal linking while auditing broken links, duplicate content, and crawl barriers.',
        bullets: ['Title & Meta Optimization', 'Heading & URL Structure', 'Internal Link Architecture', 'Technical Site Audits'],
        sourceNote: 'Technical and on-page foundation reflects documented audit and optimization workflows across ARD Web Solution and Clavis Technologies.',
        schematic: {
          tier1: {
            label: 'TIER 01 // TECHNICAL & ON-PAGE INPUT',
            value: 'On-Page Elements, URLs & Site Audits',
          },
          constraint: {
            label: 'AUDIT PARAMETERS',
            value: 'Crawlability, Metadata & Structure Rules',
          },
          tier2: {
            label: 'TIER 02 // SITE DIAGNOSTICS',
            value: 'Screaming Frog Spider · GSC Coverage Checks',
          },
          tier3: {
            label: 'TIER 03 // ARCHITECTURE READINESS',
            value: 'Clean Crawl Paths · Structured Page Signals',
          },
        },
      },
      constraint: {
        detailCode: 'SCOPE // AUDIT & INDEXATION PARAMETERS',
        label: 'AUDIT & INDEXATION SCOPE',
        value: 'Crawlability, Canonicalization & Index Coverage',
        summary: 'Evaluates XML sitemaps, robots directives, indexation status, HTTP status codes, and page structure so search engines discover and index priority URLs reliably.',
        bullets: ['Crawl Path Inspection', 'Index Coverage Verification', 'Canonical & Redirect Review', 'Sitemap & Robots Audit'],
        sourceNote: 'Audit and indexation parameters reflect documented Google Search Console and Screaming Frog technical evaluation practices.',
        schematic: {
          tier1: {
            label: 'TIER 01 // INDEXATION SIGNALS',
            value: 'Robots Directives, Sitemaps & Canonicals',
          },
          constraint: {
            label: 'AUDIT & INDEXATION SCOPE',
            value: 'Crawlability, Canonicalization & Index Coverage',
          },
          tier2: {
            label: 'TIER 02 // SEARCH CONSOLE DIAGNOSTICS',
            value: 'Index Coverage Reports · URL Inspection',
          },
          tier3: {
            label: 'TIER 03 // INDEX HYGIENE',
            value: 'Error-Free URLs · Validated Canonical Signals',
          },
        },
      },
      tier2: {
        detailCode: 'TIER 02 // DIAGNOSTIC & OFF-PAGE STACK',
        label: 'TIER 02 // DIAGNOSTIC & OFF-PAGE STACK',
        value: 'Screaming Frog · Ahrefs · SEMrush · Backlink Audits',
        summary: 'Executes site-wide technical crawls, backlink quality audits, directory submissions, and off-page link acquisition to strengthen authority and resolve structural SEO issues.',
        bullets: ['Screaming Frog Site Crawls', 'Ahrefs Backlink Auditing', 'SEMrush Technical Checks', 'Off-Page Link Acquisition'],
        sourceNote: 'Diagnostic tooling and off-page workflows reflect Screaming Frog, Ahrefs, SEMrush, and link-building work documented across ARD Web Solution, RNF Technologies, and iSearch Solution.',
        schematic: {
          tier1: {
            label: 'TIER 01 // CRAWL & LINK INPUTS',
            value: 'Site Exports, Crawl Logs & Referring Domains',
          },
          constraint: {
            label: 'DIAGNOSTIC & LINK SCOPE',
            value: 'Audit Accuracy, Authority & Link Hygiene',
          },
          tier2: {
            label: 'TIER 02 // TECHNICAL & OFF-PAGE STACK',
            value: 'Screaming Frog · Ahrefs · SEMrush · GSC',
          },
          tier3: {
            label: 'TIER 03 // RESOLVED SITE OUTPUT',
            value: 'Fixed Crawl Errors · Verified Backlink Profile',
          },
        },
      },
      tier3: {
        detailCode: 'TIER 03 // SEARCH HEALTH & MAINTENANCE',
        label: 'TIER 03 // SEARCH HEALTH & MAINTENANCE',
        value: 'Crawl-Ready Architecture & Ongoing Technical Health',
        summary: 'Maintains long-term search engine accessibility by re-auditing redirects, monitoring index changes, and validating technical updates after website releases.',
        bullets: ['Post-Fix Verification Crawls', 'Redirect & Metadata QA', 'Backlink Health Monitoring', 'Technical Release Support'],
        sourceNote: 'Technical search maintenance reflects documented SEO hygiene, QA verification, and release support across domestic and international client websites. No unverified client outcomes are implied.',
        schematic: {
          tier1: {
            label: 'TIER 01 // POST-AUDIT FIXES',
            value: 'Updated Metadata, Redirects & Templates',
          },
          constraint: {
            label: 'VERIFICATION CRITERIA',
            value: 'Crawl Stability, Index Hygiene & QA Checks',
          },
          tier2: {
            label: 'TIER 02 // MONITORING ROUTINE',
            value: 'Scheduled Site Crawls · Coverage Alerts',
          },
          tier3: {
            label: 'TIER 03 // SEARCH HEALTH & READINESS',
            value: 'Crawl-Ready Architecture · Ongoing Technical Health',
          },
        },
      },
    },
  },
  {
    id: 'organic-growth',
    number: '02',
    circuitCode: 'CIRCUIT 02 // ORGANIC',
    title: 'Organic Growth & Search Optimization',
    defaultNode: 'tier1',
    nodes: {
      tier1: {
        detailCode: 'TIER 01 // KEYWORD & INTENT DISCOVERY',
        label: 'TIER 01 // KEYWORD & INTENT DISCOVERY',
        value: 'Keyword Research, Search Intent & Competitor Gaps',
        summary: 'Researches high-relevance search queries by user intent, search volume, and competition while analyzing competing content strategies and ranking opportunities across markets.',
        bullets: ['Keyword Discovery & Clustering', 'Search Intent Classification', 'Competitor Content Analysis', 'Topic Opportunity Mapping'],
        sourceNote: 'Keyword research and competitor analysis reflect documented organic search planning across ARD Web Solution and Clavis Technologies.',
        schematic: {
          tier1: {
            label: 'TIER 01 // KEYWORD & INTENT INPUT',
            value: 'Query Discovery, Search Intent & Competitor Gaps',
          },
          constraint: {
            label: 'RESEARCH PARAMETERS',
            value: 'Search Volume, Intent & Market Competition',
          },
          tier2: {
            label: 'TIER 02 // KEYWORD & MARKET RESEARCH',
            value: 'Google Keyword Planner · Competitor Benchmarking',
          },
          tier3: {
            label: 'TIER 03 // EDITORIAL TARGETING',
            value: 'Prioritized Keyword Map · Content Briefs',
          },
        },
      },
      constraint: {
        detailCode: 'SCOPE // ORGANIC OPTIMIZATION FOCUS',
        label: 'ORGANIC OPTIMIZATION SCOPE',
        value: 'Content Strategy Alignment & Search Visibility',
        summary: 'Aligns service and landing page content with search intent, identifying content gaps and structuring copy for organic discovery across target regions.',
        bullets: ['Content Gap Identification', 'Search Intent Alignment', 'Landing Page Copy Strategy', 'Local & Directory Visibility'],
        sourceNote: 'Organic optimization scope reflects documented content strategy and search visibility practices without claiming unverified traffic gains.',
        schematic: {
          tier1: {
            label: 'TIER 01 // CONTENT DEMAND SIGNALS',
            value: 'User Queries, Topic Clusters & Page Intent',
          },
          constraint: {
            label: 'ORGANIC OPTIMIZATION SCOPE',
            value: 'Content Strategy Alignment & Search Visibility',
          },
          tier2: {
            label: 'TIER 02 // PERFORMANCE BENCHMARKING',
            value: 'Query Trends · Landing Page Engagement',
          },
          tier3: {
            label: 'TIER 03 // CONTENT READINESS',
            value: 'Intent-Matched Pages · Stronger Topic Coverage',
          },
        },
      },
      tier2: {
        detailCode: 'TIER 02 // ANALYTICS & MEASUREMENT STACK',
        label: 'TIER 02 // ANALYTICS & MEASUREMENT STACK',
        value: 'Google Analytics 4 · Tag Manager · Search Console',
        summary: 'Tracks organic traffic sessions, impressions, click-through behavior, and tag-triggered engagement events using GA4, Google Tag Manager, Keyword Planner, and Search Console.',
        bullets: ['Google Analytics 4 Tracking', 'Google Tag Manager Events', 'Search Console Query Trends', 'Organic Traffic Segmentation'],
        sourceNote: 'Analytics measurement reflects documented use of Google Analytics 4, Google Tag Manager, Google Keyword Planner, and Search Console.',
        schematic: {
          tier1: {
            label: 'TIER 01 // ANALYTICS TELEMETRY',
            value: 'Organic Sessions, Impressions & Click Events',
          },
          constraint: {
            label: 'MEASUREMENT STANDARDS',
            value: 'Tag Accuracy, Event Attribution & Query Trends',
          },
          tier2: {
            label: 'TIER 02 // ANALYTICS & MEASUREMENT STACK',
            value: 'GA4 · Google Tag Manager · Keyword Planner · GSC',
          },
          tier3: {
            label: 'TIER 03 // REPORTING INSIGHTS',
            value: 'Traffic Evaluation · Keyword Trend Dashboards',
          },
        },
      },
      tier3: {
        detailCode: 'TIER 03 // ORGANIC PERFORMANCE & REPORTING',
        label: 'TIER 03 // ORGANIC PERFORMANCE & REPORTING',
        value: 'SEO Performance Analysis & Data-Driven Content Strategy',
        summary: 'Evaluates multi-month search performance trends to refine editorial content priorities, business listings, and transparent organic progress reports for clients.',
        bullets: ['SEO Performance Evaluation', 'Editorial Content Refinement', 'Business Profile Optimization', 'Client Growth Reporting'],
        sourceNote: 'Organic performance reporting reflects documented client management and analytics review across domestic and international engagements. No unverified growth figures are implied.',
        schematic: {
          tier1: {
            label: 'TIER 01 // PERFORMANCE SIGNALS',
            value: 'Page Engagement, Impressions & Content Decay',
          },
          constraint: {
            label: 'GROWTH GOVERNANCE',
            value: 'Sustainable Discovery, Relevance & Client Clarity',
          },
          tier2: {
            label: 'TIER 02 // ITERATIVE OPTIMIZATION',
            value: 'Monthly GA4 Reviews · Content & Copy Refreshes',
          },
          tier3: {
            label: 'TIER 03 // ORGANIC PERFORMANCE',
            value: 'Data-Driven Content Strategy · Traffic Analysis',
          },
        },
      },
    },
  },
  {
    id: 'software-development',
    number: '03',
    circuitCode: 'CIRCUIT 03 // SW-DEV',
    title: 'Software Development',
    defaultNode: 'tier1',
    nodes: {
      tier1: {
        detailCode: 'TIER 01 // UI ENGINEERING & COMPONENTS',
        label: 'TIER 01 // UI ENGINEERING & COMPONENTS',
        value: 'Responsive Interfaces, SPAs & Admin Panels',
        summary: 'Builds responsive user interfaces, single-page applications, and admin dashboards with modular components, clean layouts, and cross-device usability.',
        bullets: ['Responsive UI Engineering', 'Single-Page Applications', 'Admin Panel Interfaces', 'eCommerce Storefront Views'],
        sourceNote: 'UI engineering scope reflects documented Angular, React.js, Next.js, and responsive web development across Clavis Technologies and ARD Web Solution.',
        schematic: {
          tier1: {
            label: 'TIER 01 // UI ENGINEERING INPUT',
            value: 'Responsive Interfaces, SPAs & Admin Panels',
          },
          constraint: {
            label: 'INTERFACE STANDARDS',
            value: 'Component Modularity, Usability & Layout',
          },
          tier2: {
            label: 'TIER 02 // FRONTEND UI BUILD',
            value: 'HTML5 · CSS3 · Bootstrap · JavaScript (ES6)',
          },
          tier3: {
            label: 'TIER 03 // INTERFACE OUTPUT',
            value: 'Cross-Device Views · Clean Component Structure',
          },
        },
      },
      constraint: {
        detailCode: 'SCOPE // ENGINEERING & API RELIABILITY',
        label: 'ENGINEERING & STABILITY SCOPE',
        value: 'REST API Integration, Debugging & Code Quality',
        summary: 'Integrates frontend views with backend REST APIs, debugs application state issues, optimizes rendering performance, and maintains MySQL-backed modules.',
        bullets: ['REST API Integration', 'Postman Endpoint Verification', 'Defect Debugging & Fixes', 'Frontend Code Optimization'],
        sourceNote: 'Engineering stability scope reflects documented API integration, debugging, and cross-team collaboration at Clavis Technologies Pvt. Ltd. and ARD Web Solution.',
        schematic: {
          tier1: {
            label: 'TIER 01 // APPLICATION DATA FLOW',
            value: 'API Contracts, User State & Form Payloads',
          },
          constraint: {
            label: 'ENGINEERING & STABILITY SCOPE',
            value: 'REST API Integration, Debugging & Code Quality',
          },
          tier2: {
            label: 'TIER 02 // INTEGRATION WORKFLOW',
            value: 'Postman Checks · Backend Sync · JIRA Tracking',
          },
          tier3: {
            label: 'TIER 03 // RELIABLE MODULES',
            value: 'Verified Data Flows · Resolved UI Defects',
          },
        },
      },
      tier2: {
        detailCode: 'TIER 02 // FRAMEWORKS, APIS & DATA STACK',
        label: 'TIER 02 // FRAMEWORKS, APIS & DATA STACK',
        value: 'Angular · React.js · Next.js · TypeScript · MySQL · Git',
        summary: 'Develops typed, maintainable web applications using Angular, React.js, Next.js, JavaScript, and TypeScript alongside MySQL databases and Git version control.',
        bullets: ['Angular & TypeScript Apps', 'React.js & Next.js Builds', 'MySQL Database Foundations', 'Git Branching & Code Reviews'],
        sourceNote: 'Technology stack reflects Angular, React.js, Next.js, JavaScript, TypeScript, MySQL, Git, Postman, and JIRA listed in the supplied resume.',
        schematic: {
          tier1: {
            label: 'TIER 01 // CODEBASE ARCHITECTURE',
            value: 'Typed Modules, Routing & Database Schemas',
          },
          constraint: {
            label: 'STACK CONVENTIONS',
            value: 'Maintainable Code, Type Safety & Version Control',
          },
          tier2: {
            label: 'TIER 02 // FRAMEWORKS & DATA STACK',
            value: 'Angular · React.js · Next.js · TypeScript · MySQL · Git',
          },
          tier3: {
            label: 'TIER 03 // ENGINEERING ARTIFACT',
            value: 'Structured Builds · Versioned Feature Branches',
          },
        },
      },
      tier3: {
        detailCode: 'TIER 03 // PRODUCTION WEB DELIVERY',
        label: 'TIER 03 // PRODUCTION WEB DELIVERY',
        value: 'Tested Releases Across Client & Internal Portals',
        summary: 'Ships tested web applications—including the Unlimits Admin Panel, Whiteboard Admin Panel, EllaXestate, Clavisign, HiringScout.ai, and Zevriko—in close coordination with backend teams.',
        bullets: ['Unlimits & Whiteboard Panels', 'HiringScout.ai & Zevriko', 'Cross-Browser QA Checks', 'Collaborative Team Delivery'],
        sourceNote: 'Production delivery examples reflect documented web projects at Clavis Technologies Pvt. Ltd. and ARD Web Solution without unverified deployment metrics.',
        schematic: {
          tier1: {
            label: 'TIER 01 // RELEASE CANDIDATES',
            value: 'Completed UI Flows, API Hookups & Test Cases',
          },
          constraint: {
            label: 'DELIVERY GATES',
            value: 'Cross-Browser Verification & Backend Sign-Off',
          },
          tier2: {
            label: 'TIER 02 // PRE-RELEASE QA',
            value: 'End-to-End Flow Checks · UI Polish · Bug Triage',
          },
          tier3: {
            label: 'TIER 03 // PRODUCTION WEB DELIVERY',
            value: 'Tested Releases Across Client & Internal Portals',
          },
        },
      },
    },
  },
  {
    id: 'erp-development',
    number: '04',
    circuitCode: 'CIRCUIT 04 // ERP-D2K',
    title: 'ERP & Business Process Development',
    defaultNode: 'tier1',
    nodes: {
      tier1: {
        detailCode: 'TIER 01 // ENTERPRISE & DATA INPUT',
        label: 'TIER 01 // ENTERPRISE & DATA INPUT',
        value: 'Business Forms, Change Requests & Data Rules',
        summary: 'Captures functional change requests and business workflow rules to build, customize, and maintain database-driven Oracle D2K enterprise entry forms.',
        bullets: ['Requirement & CR Analysis', 'Enterprise Form Design', 'Field Validation Logic', 'Operational Rule Mapping'],
        sourceNote: 'Enterprise form and change-request inputs reflect documented Oracle D2K responsibilities at SKS Ispat & Power Ltd. and Nippon Data System Pvt. Ltd.',
        schematic: {
          tier1: {
            label: 'TIER 01 // ENTERPRISE & DATA INPUT',
            value: 'Business Forms, Change Requests & Data Rules',
          },
          constraint: {
            label: 'REQUIREMENT SCOPE',
            value: 'Screen Logic, Validation & Process Alignment',
          },
          tier2: {
            label: 'TIER 02 // FORM CUSTOMIZATION',
            value: 'Form Triggers · SQL Lookups · Data Blocks',
          },
          tier3: {
            label: 'TIER 03 // FORM READY STATE',
            value: 'Consistent Data Entry · Validated Screen Flows',
          },
        },
      },
      constraint: {
        detailCode: 'SCOPE // OPERATIONAL WORKFLOWS & QA',
        label: 'OPERATIONAL QA SCOPE',
        value: 'Transaction Workflows, Data Integrity & Unit Testing',
        summary: 'Ensures ERP modules handle operational transactions accurately through constraint validation, PL/SQL business rules, and structured functional unit testing.',
        bullets: ['Workflow Transaction Integrity', 'Database Constraint Checks', 'Functional Unit Testing', 'Change-Request Verification'],
        sourceNote: 'Operational workflow and unit testing scope reflect documented Software Developer duties at SKS Ispat & Power Ltd. and Nippon Data System Pvt. Ltd.',
        schematic: {
          tier1: {
            label: 'TIER 01 // WORKFLOW SPECIFICATIONS',
            value: 'Approval Steps, Ledger Rules & Edge Cases',
          },
          constraint: {
            label: 'OPERATIONAL QA SCOPE',
            value: 'Transaction Workflows, Data Integrity & Unit Testing',
          },
          tier2: {
            label: 'TIER 02 // VALIDATION PIPELINE',
            value: 'PL/SQL Checks · Functional Test Execution',
          },
          tier3: {
            label: 'TIER 03 // VERIFIED MODULE',
            value: 'Accurate ERP State · Tested Functional Behavior',
          },
        },
      },
      tier2: {
        detailCode: 'TIER 02 // ORACLE D2K & DATABASE LAYER',
        label: 'TIER 02 // ORACLE D2K & DATABASE LAYER',
        value: 'Oracle D2K (10g/11g) · Forms · Reports · SQL · PL/SQL',
        summary: 'Implements enterprise forms, stored routines, and analytical report queries using Oracle D2K (10g/11g), Oracle Forms, Oracle Reports, SQL, and PL/SQL.',
        bullets: ['Oracle D2K (10g/11g) Suite', 'Oracle Forms Customization', 'Oracle Reports Layouts', 'SQL & PL/SQL Procedures'],
        sourceNote: 'ERP technology stack reflects documented work at SKS Ispat & Power Ltd. and Nippon Data System Pvt. Ltd., alongside Oracle Certification.',
        schematic: {
          tier1: {
            label: 'TIER 01 // DATABASE SCHEMA LAYER',
            value: 'Relational Tables, Views & Stored Logic',
          },
          constraint: {
            label: 'DATABASE ENGINEERING',
            value: 'Query Efficiency, Triggers & Form-Report Sync',
          },
          tier2: {
            label: 'TIER 02 // ORACLE D2K & DATABASE LAYER',
            value: 'Oracle D2K (10g/11g) · Forms · Reports · SQL · PL/SQL',
          },
          tier3: {
            label: 'TIER 03 // CUSTOM ERP MODULES',
            value: 'Maintainable Routines · Accurate Query Outputs',
          },
        },
      },
      tier3: {
        detailCode: 'TIER 03 // ENTERPRISE REPORTING',
        label: 'TIER 03 // ENTERPRISE REPORTING',
        value: 'Customized Business Reports & Newton-ERP Modules',
        summary: 'Delivers customized business analysis reports and module enhancements across Newton-ERP and client implementations including Action Tesa, FCML, and Lazer India.',
        bullets: ['Newton-ERP Customizations', 'Action Tesa & Lazer India ERP', 'Management Report Outputs', 'Stakeholder Handover'],
        sourceNote: 'Enterprise reporting scope reflects documented Newton-ERP and client ERP projects at Nippon Data System Pvt. Ltd. and SKS Ispat & Power Ltd.',
        schematic: {
          tier1: {
            label: 'TIER 01 // CLIENT ERP REQUIREMENTS',
            value: 'Newton-ERP & Client Management Report Specs',
          },
          constraint: {
            label: 'REPORTING ACCURACY',
            value: 'Reconciled Totals, Filters & Layout Clarity',
          },
          tier2: {
            label: 'TIER 02 // REPORT GENERATION',
            value: 'Oracle Reports · Aggregated SQL Datasets',
          },
          tier3: {
            label: 'TIER 03 // ENTERPRISE REPORTING',
            value: 'Customized Business Reports & Newton-ERP Modules',
          },
        },
      },
    },
  },
];

export const valueProposition = [
  {
    number: '01',
    title: 'Search Strategy and Optimization',
    description: 'SEO strategy, technical and on-page optimization, off-page SEO, keyword research, competitor analysis, and website audits.',
  },
  {
    number: '02',
    title: 'Measurement and Analysis',
    description: 'Google Analytics 4, Google Search Console, Google Tag Manager, Google Keyword Planner, SEO performance analysis, and reporting.',
  },
  {
    number: '03',
    title: 'Frontend Product Development',
    description: 'Angular, React.js, Next.js, JavaScript, TypeScript, responsive interfaces, single-page applications, API integration, and performance optimization.',
  },
  {
    number: '04',
    title: 'Database and Enterprise Application Development',
    description: 'Oracle D2K applications, Oracle Forms, Oracle Reports, SQL, and PL/SQL.',
  },
  {
    number: '05',
    title: 'Project Coordination and Delivery',
    description: 'Requirements gathering, project coordination, cross-functional collaboration, testing, and delivery.',
  },
];

export const competencies = [
  {
    number: 'C-01',
    title: 'SEO & Digital Marketing',
    description: 'Search strategy, optimization, research, and analysis.',
    skills: ['Technical SEO', 'On-Page SEO', 'Off-Page SEO', 'Keyword Research', 'Competitor Analysis', 'Website Audits', 'SEO Performance Analysis', 'SMO'],
  },
  {
    number: 'C-02',
    title: 'Analytics & SEO Tools',
    description: 'Analytics, reporting, and search research tools.',
    skills: ['Google Analytics 4', 'Google Search Console', 'Google Tag Manager', 'Ahrefs', 'SEMrush', 'Screaming Frog', 'Google Keyword Planner'],
  },
  {
    number: 'C-03',
    title: 'Frontend Development',
    description: 'Frameworks and languages named in the supplied sources.',
    skills: ['Angular', 'React.js', 'Next.js', 'JavaScript', 'TypeScript'],
  },
  {
    number: 'C-04',
    title: 'Web Technologies & CMS',
    description: 'Web technologies and content management systems.',
    skills: ['HTML', 'CSS', 'ES6', 'jQuery', 'Ajax', 'Bootstrap', 'WordPress'],
  },
  {
    number: 'C-05',
    title: 'Database Management',
    description: 'Database applications, forms, reports, and query languages.',
    skills: ['Oracle D2K (10g/11g)', 'Oracle Forms', 'Oracle Reports', 'MySQL', 'SQL', 'PL/SQL'],
  },
  {
    number: 'C-06',
    title: 'Development Tools',
    description: 'Development, API, and project coordination tools.',
    skills: ['Git', 'Postman', 'JIRA'],
  },
];

export const seoProjects = [
  {
    id: 'ninetofive',
    name: 'NineToFive',
    url: 'https://ninetofive.in',
    shortDescription: 'Corporate gifting, branded merchandise, and employee onboarding portal in India.',
    industry: 'Corporate Gifting & B2B E-commerce',
    scope: 'NineToFive (ninetofive.in) is an Indian corporate gifting, branded merchandise, and onboarding platform serving teams with orders ranging from 2 units to 2,000+ units. Its website features dedicated B2B workflows including an Employee Self-Order Portal, Company Merch Store, Rewards & Retention Portal, Festive Gift Selection Portal, and Branded Microsites, alongside curated Diwali and corporate hampers with pan-India warehousing and fulfillment. Referenced under ARD Web Solution (Freelancer) for SEO strategy, technical audits, and organic search optimization.',
    role: 'SEO Specialist & Frontend Developer (Freelancer) reference under ARD Web Solution.',
    responsibilities: [
      'Executed on-page, off-page, and technical SEO strategies including keyword research and competitor analysis.',
      'Audited website indexing, crawlability, metadata, and site structure using GA4, GSC, Google Keyword Planner, Ahrefs, SEMrush, and Screaming Frog.',
    ],
  },
  {
    id: 'giftalove',
    name: 'Giftalove',
    url: 'https://giftalove.com',
    shortDescription: 'Indian online gifting store for occasion gifts, cakes, flowers, and free shipping.',
    industry: 'E-commerce & Online Gifting',
    scope: 'Giftalove (giftalove.com) is an Indian online gifting storefront specializing in occasion-based and festival gifts across relationships, including flowers, cakes, personalized gifts, chocolates, plants, and hampers with free shipping across India. Listed in the supplied resume among RNF Technologies Pvt. Ltd. SEO engagements.',
    role: 'SEO Analyst project reference during tenure at RNF Technologies Pvt. Ltd.',
    responsibilities: [
      'Executed off-page SEO activities including backlink acquisition, business listings, directory submissions, and social bookmarking.',
      'Monitored backlink profiles to support domain authority and organic search visibility.',
    ],
  },
  {
    id: 'clavis-technologies',
    name: 'Clavis Technologies',
    url: 'https://clavistechnologies.com',
    shortDescription: 'AI engineering, LLM workflows, and custom software firm for global enterprises.',
    industry: 'IT, Software & AI Engineering',
    scope: 'Clavis Technologies (clavistechnologies.com) is an AI engineering and software development company delivering AI-first workflows, proprietary LLM fine-tuning, agentic AI orchestration, and content publishing ecosystems across SaaS & Product, Media & Publishing, Government & Public, Transportation & Logistics, Insurance & Financial Services, and Enterprise Services. Included in the SEO portfolio alongside documented full-time tenure at Clavis Technologies Pvt. Ltd.',
    role: 'SEO Executive & Frontend Developer tenure at Clavis Technologies Pvt. Ltd. (September 2021 – April 2025).',
    responsibilities: [
      'Executed on-page optimization across title tags, meta descriptions, headings, URLs, internal links, and page content.',
      'Conducted keyword research, competitor ranking and backlink analysis, and technical crawlability/indexing audits.',
    ],
  },
  {
    id: 'hustler',
    name: 'Hustler',
    url: 'https://hustler.com',
    shortDescription: 'Multi-channel media, digital publishing, streaming, and lifestyle retail brand.',
    industry: 'Digital Media, Publishing & E-commerce',
    scope: 'Hustler (hustler.com — Hustler World) is an international media and lifestyle retail brand spanning Hustler Unlimited video streaming, Hustler Hollywood apparel and lingerie e-commerce, print and digital magazine subscriptions, Newsstand back issues, and Hustler Casinos. Documented under RNF Technologies Pvt. Ltd. as an off-page SEO project.',
    role: 'SEO Analyst project reference at RNF Technologies Pvt. Ltd.',
    responsibilities: [
      'Executed off-page SEO campaigns covering backlink acquisition, directory submissions, business listings, and social bookmarking.',
      'Monitored backlink profiles to support search visibility and authority.',
    ],
  },
  {
    id: 'ccgrass',
    name: 'CCGrass',
    url: 'https://www.ccgrass.com',
    shortDescription: 'Global artificial grass manufacturer endorsed by FIFA, FIH, and World Rugby.',
    industry: 'Manufacturing & Sports Infrastructure',
    scope: 'CCGrass (ccgrass.com) is a global artificial grass manufacturer operating 6 integrated production bases across China, Vietnam, and Indonesia. Its multilingual B2B website showcases certified Sports Turf (Football, Hockey, Rugby, Tennis, Padel, Multi-sport—as a FIFA Preferred Provider, FIH Preferred Supplier, and World Rugby Preferred Turf Producer), Landscape Turf (Residential, Commercial, DIY, Playground, Pet, Putting Green), and Artificial Plants. Referenced in the supplied SEO project portfolio; site-specific tasks and metrics were not itemized in the resume.',
    role: 'SEO project reference included in the supplied portfolio brief.',
  },
  {
    id: 'delhi-physio',
    name: 'Delhi Physio',
    url: 'https://www.delhiphysio.com',
    shortDescription: 'Physiotherapy clinic and home-visit practitioner directory across Delhi NCR.',
    industry: 'Healthcare & Medical Directory',
    scope: 'Delhi Physio (delhiphysio.com) is a healthcare directory and appointment platform connecting patients across Delhi NCR (South/West/East Delhi, Mayur Vihar, Dwarka, Rohini, Lajpat Nagar, Noida, Gurgaon, Ghaziabad, Faridabad) with verified physiotherapists for Orthopedic, Sports Injury, Post-Surgical, Chiropractic, Posture Correction, Neuro, and Home Physiotherapy care, alongside paid practitioner listings. Referenced in the supplied SEO project portfolio; site-specific tasks and metrics were not itemized in the resume.',
    role: 'SEO project reference included in the supplied portfolio brief.',
  },
  {
    id: 'quickreviewer',
    name: 'QuickReviewer',
    url: 'https://quickreviewer.com',
    shortDescription: 'Online creative proofing and review collaboration platform (now edoro.ai).',
    industry: 'SaaS & Creative Collaboration',
    scope: 'QuickReviewer (quickreviewer.com, recently transitioned to edoro.ai) is an online creative proofing and workflow management SaaS platform supporting universal asset proofing—frame-accurate video reviews, side-by-side version comparisons, PDF markups, and live website proofing—alongside automated review routing and content orchestration. Explicitly referenced under Clavis Technologies Pvt. Ltd. SEO Executive tenure.',
    role: 'SEO Executive project reference during tenure at Clavis Technologies Pvt. Ltd.',
    responsibilities: [
      'Executed on-page SEO (title tags, meta descriptions, headings, URLs, internal linking) and off-page link-building campaigns.',
      'Performed keyword research, competitor analysis, technical site audits, and performance tracking using GA, GSC, Google Keyword Planner, Ahrefs, SEMrush, and Screaming Frog.',
    ],
  },
  {
    id: 'waytoindia',
    name: 'WayToIndia',
    url: 'https://waytoindia.com',
    shortDescription: 'Indian tour operator offering 350+ customized holiday and pilgrimage packages.',
    industry: 'Travel, Tourism & Hospitality',
    scope: 'WayToIndia (waytoindia.com) is an Indian tour operator operating since 2010 that offers 350+ curated journeys across Pilgrimage & Yatra circuits (Tirupati, Kukke Subramanya, Divya Desam temple tours), Golden Triangle, Rajasthan Heritage, Kerala & Backwaters, and Himalayas, along with hotel bookings, ground transport, travel guides, and permits. Referenced in the supplied SEO project portfolio; site-specific tasks and metrics were not itemized in the resume.',
    role: 'SEO project reference included in the supplied portfolio brief.',
  },
  {
    id: 'neo-essential-oils',
    name: 'Neo Essential Oils',
    url: 'https://www.neoessentialoils.com',
    shortDescription: 'Wholesale Indian supplier of pure essential oils, carrier oils, and attars.',
    industry: 'Manufacturing, Aromatherapy & B2B E-commerce',
    scope: 'Neo Essential Oils (neoessentialoils.com), established in 2016, is an Indian wholesale supplier and manufacturer of steam-distilled Natural Essential Oils, Traditional Indian Attars, Floral Absolute Oils, Carrier & Base Oils, Organic Oils, Spice Oils, and Hydrosols serving aromatherapy, cosmetics, spa, perfume, and food flavor buyers. Referenced in the supplied SEO project portfolio; site-specific tasks and metrics were not itemized in the resume.',
    role: 'SEO project reference included in the supplied portfolio brief.',
  },
  {
    id: 'ellax-estates',
    name: 'Ella X Estates',
    url: 'https://ellaxestates.com',
    shortDescription: 'Fractional real estate investing platform for rental properties from USD 100.',
    industry: 'Real Estate & FinTech Investment',
    scope: 'EllaXestate (ellaxestates.com) is a fractional real estate investing platform enabling users to discover, purchase shares in, and exit managed rental properties starting from USD 100 via web and mobile apps—covering property sourcing, tenant screening, management, monthly rental income, and educational resources (Learn, Blog, FAQs, Glossary). Documented under Clavis Technologies Pvt. Ltd. for both SEO Executive and collaborative Frontend Developer work.',
    role: 'SEO Executive & collaborative Frontend Developer reference under Clavis Technologies Pvt. Ltd.',
    responsibilities: [
      'Executed on-page, off-page, and technical SEO audits alongside keyword and competitor research during SEO Executive tenure.',
      'Contributed collaborative frontend development during Frontend Developer tenure at Clavis Technologies Pvt. Ltd.',
    ],
  },
  {
    id: 'sofiya-jain',
    name: 'Sofiya Jain',
    url: 'https://sofiyajain.com',
    shortDescription: 'Mumbai-based independent lifestyle and personal companionship service website.',
    industry: 'Lifestyle & Personal Services',
    scope: 'Sofiya Jain (sofiyajain.com) is a Mumbai-based independent companionship and lifestyle service portal featuring Home, About Us, Services, Price, Gallery, FAQs, and Contact pages across Mumbai suburbs including Juhu, Bandra, and Andheri. Referenced in the supplied SEO project portfolio; site-specific tasks and metrics were not itemized in the resume.',
    role: 'SEO project reference included in the supplied portfolio brief.',
  },
];

export const developmentProjects = [
  {
    id: 'hiringscout-ai',
    name: 'HiringScout AI',
    url: 'https://hiringscout.ai',
    shortDescription: 'AI recruiting platform sourcing 800M+ profiles with automated screening and outreach.',
    industry: 'HR Tech & AI Recruitment SaaS',
    scope: 'HiringScout.ai (hiringscout.ai) is an AI recruiting platform built around a unified hiring ecosystem for companies, recruiters, and vendors—combining plain-language AI sourcing across 800M+ profiles, Email and WhatsApp outreach flows with an AI reply agent, Slack integrations, AI resume and phone screening with structured reasoning, and proctored coding, system design, and competency AI interviews. Referenced under ARD Web Solution (Freelancer).',
    role: 'SEO Specialist & Frontend Developer (Freelancer) reference under ARD Web Solution.',
    responsibilities: [
      'Developed responsive web interfaces, integrated APIs, debugged application components, and optimized frontend code under ARD Web Solution.',
      'Coordinated SEO and web development deliverables across cross-functional teams.',
    ],
  },
  {
    id: 'zevriko',
    name: 'Zevriko',
    url: 'https://zevriko.com',
    shortDescription: 'Smart hiring platform with job listings, AI career suite, and employer matching.',
    industry: 'Recruitment, HR & Career Platform',
    scope: 'Zevriko (zevriko.com) is an Indian smart hiring platform connecting employers and job seekers across categories such as IT & Software, Sales, Marketing, HR, Finance, Engineering, Healthcare, Education, Logistics, Data Science, and Design. Its platform includes a Candidate AI Career Suite (AI Resume Builder, ATS Resume Checker, Resume Optimizer, ATS Templates, LinkedIn Guidance, Interview Prep) and Employer Tools (AI Job Post Generator, AI Candidate Screening, Smart Talent Matching). Referenced under ARD Web Solution (Freelancer).',
    role: 'SEO Specialist & Frontend Developer (Freelancer) reference under ARD Web Solution.',
    responsibilities: [
      'Developed responsive web interfaces, integrated APIs, debugged applications, and optimized frontend performance under ARD Web Solution.',
      'Supported technical SEO readiness and search visibility across platform pages.',
    ],
  },
  {
    id: 'mingokart',
    name: 'MingoKart',
    url: 'https://mingokart.com',
    shortDescription: 'B2B corporate gifting, branded merch, and custom print storefront in India.',
    industry: 'B2B E-commerce & Corporate Gifting',
    scope: 'MingoKart (mingokart.com) is a B2B corporate gifting and branded merchandise platform in India offering Employee Onboarding Kits, Client Hampers, WFH Essentials, and custom print stationery (Visiting Cards, Letterheads, Stamps, Employee ID Cards) with bulk pricing, digital proofs before production, GST invoicing, and pan-India delivery. Referenced under ARD Web Solution (Freelancer).',
    role: 'SEO Specialist & Frontend Developer (Freelancer) reference under ARD Web Solution.',
    responsibilities: [
      'Supported responsive frontend development, API integration, debugging, and UI performance optimization under ARD Web Solution.',
      'Supported technical and on-page SEO audits alongside analytics tracking.',
    ],
  },
  {
    id: 'free29',
    name: 'Free29',
    url: 'https://free29.com',
    shortDescription: 'Free online PDF and e-commerce shipping label cropping and merging utility suite.',
    industry: 'Web Utilities & E-commerce Seller Tools',
    scope: 'Free29 (free29.com) is a browser-based utility suite offering free PDF, file, media, calculator, and e-commerce seller tools—including drag-and-drop shipping label croppers and order-sheet summarizers for Amazon, Flipkart, Meesho, Snapdeal, Myntra, Jiomart, Glowroad, Limeroad, Shop101, SIMSIM, and Citymall, as well as Split, Compress, Merge, and Crop PDF utilities. Listed as a project reference under ARD Web Solution.',
    role: 'Project reference listed under ARD Web Solution (Freelancer); site-specific tasks were not itemized separately in the resume.',
  },
  {
    id: 'unlimits',
    name: 'Unlimits',
    url: null,
    shortDescription: 'Admin panel built independently with backend collaboration for Unlimits.',
    industry: 'SaaS & Web Administration',
    scope: 'Unlimits (staged under unlimitsdemo.clavis.digital) is an AI coaching and personal planning platform for which the Unlimits Admin Panel was completed independently as a frontend developer during full-time tenure at Clavis Technologies Pvt. Ltd.',
    role: 'Frontend Developer at Clavis Technologies Pvt. Ltd.',
    responsibilities: [
      'Completed the Unlimits Admin Panel project independently as a frontend developer in close collaboration with the backend team.',
    ],
    technologies: ['Angular', 'React', 'JavaScript', 'ES6', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'ellax-estates',
    name: 'Ella X Estates',
    url: 'https://ellaxestates.com',
    shortDescription: 'Collaborative frontend development of a fractional real estate investing platform.',
    industry: 'Real Estate & FinTech Investment',
    scope: 'EllaXestate (ellaxestates.com) is a fractional real estate investing platform enabling property investment from USD 100 across a 3-step workflow (Discover, Purchase, Exit) with managed rental operations, mobile/web portfolio tracking, and educational sections (Properties, Invest, Learn, Blog, FAQs, Glossary). Developed as part of a collaborative team at Clavis Technologies Pvt. Ltd.',
    role: 'Frontend Developer (collaborative team) at Clavis Technologies Pvt. Ltd.',
    responsibilities: [
      'Developed EllaXestate, a real estate investing platform, as part of a collaborative frontend team.',
    ],
    technologies: ['Angular', 'React', 'JavaScript', 'ES6', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'bookconnect',
    name: 'BookConnect',
    url: null,
    shortDescription: 'Digital book and web application project reference in development portfolio.',
    industry: 'Publishing & Digital Media',
    scope: 'BookConnect is included in the supplied frontend and web development project portfolio as a web application reference. No live project URL, employer assignment, or itemized task breakdown was provided in the supplied resume.',
    role: 'Frontend & Web Development project reference.',
  },
  {
    id: 'skillinventory',
    name: 'SkillInventory',
    url: 'https://skillinventory.clavis.digital',
    urlVerified: false,
    shortDescription: 'Clavis Digital workforce skill-inventory web app stabilized via critical bug fixes.',
    industry: 'Enterprise HR & Workforce Software',
    scope: 'SkillInventory (skillinventory.clavis.digital) is an enterprise skill-inventory web application under Clavis Technologies Pvt. Ltd. Documented work focused on resolving critical frontend defects and improving overall application stability.',
    role: 'Frontend Developer at Clavis Technologies Pvt. Ltd.',
    responsibilities: [
      'Fixed critical bugs and improved the overall stability of the Skill-Inventory project.',
    ],
    technologies: ['Angular', 'React', 'JavaScript', 'ES6', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
];

export const erpProjects = [
  {
    id: 'action-tesa',
    name: 'Action Tesa',
    url: 'https://www.actiontesa.com',
    shortDescription: 'Manufacturer of HDHMR, BOILO, MDF, particle boards, doors, and laminate flooring.',
    industry: 'Manufacturing & Building Materials',
    scope: 'Action TESA (actiontesa.com — Balaji Action Buildwell) is an Indian manufacturer of engineered wood panels and interior solutions, producing MDF Board, HDHMR Board, BOILO Board, Moist Master Board, Prelaminated Board, Acrylic Board, Ornamatte Board, UV Board, Laminated Wooden Flooring, and Moistro Doors, featuring UV-torch "TESA Inside" authenticity verification. Referenced under Nippon Data System Pvt. Ltd. (Bala-Ji Action Tesa) for Oracle D2K ERP work.',
    role: 'Software Developer project reference at Nippon Data System Pvt. Ltd.',
    responsibilities: [
      'Developed and customized Oracle D2K Forms and Reports for client projects.',
      'Worked on client-specific change requests, report modifications, SQL/PL/SQL queries, and database application enhancements.',
    ],
    technologies: ['Oracle D2K (10g/11g)', 'Oracle Forms', 'Oracle Reports', 'SQL', 'PL/SQL'],
  },
  {
    id: 'lazer-india',
    name: 'Lazer India',
    url: 'https://lazerindia.com',
    shortDescription: 'Indian manufacturer of ceiling fans, kitchen appliances, heaters, and air coolers.',
    industry: 'Consumer Durables & Home Appliances',
    scope: 'Lazer India (lazerindia.com) is an Indian home, kitchen, and bathroom appliance manufacturer whose product catalog spans Ceiling, Exhaust, Table, Wall, and Pedestal Fans (including 3-Star BLDC motor models), Gas Cooktops, Juicer Mixer Grinders, Induction Cooktops, Electric Kettles, Sandwich/Rice Makers, Room and Water Heaters, Air Coolers, and Immersion Rods. Referenced under Nippon Data System Pvt. Ltd. (Lazar India) for Oracle D2K ERP work.',
    role: 'Software Developer project reference at Nippon Data System Pvt. Ltd.',
    responsibilities: [
      'Developed and customized Oracle D2K Forms and Reports for client projects.',
      'Implemented change requests, report modifications, and SQL/PL/SQL database reporting enhancements.',
    ],
    technologies: ['Oracle D2K (10g/11g)', 'Oracle Forms', 'Oracle Reports', 'SQL', 'PL/SQL'],
  },
  {
    id: 'newton-erp',
    name: 'Newton-ERP',
    url: 'https://nippondata.com/',
    shortDescription: 'Enterprise ERP product by Nippon Data Systems used at SKS Ispat & Power Ltd.',
    industry: 'Manufacturing & Enterprise ERP',
    scope: 'Newton ERP is the flagship enterprise resource planning product of Nippon Data Systems (nippondata.com), part of the Newton Suite alongside Newton CRM, Newton HRMS, Newton DocAI, Newton POS, Newton ATS, and Newton SRM, serving Manufacturing, BFSI, Education & Skilling, Healthcare & Life Sciences, Public Sector, Software & Technology, Retail, EPC, and Utilities. Documented under SKS Ispat & Power Ltd. for Oracle D2K report development and customization.',
    role: 'Software Developer at SKS Ispat & Power Ltd. (February 2017 – May 2018).',
    responsibilities: [
      'Developed and customized Oracle D2K reports as required for Newton-ERP.',
      'Analyzed change requests and modified reports to meet business requirements.',
      'Worked with functional teams on requirements, unit testing, and delivery.',
    ],
    technologies: ['Oracle D2K', 'Oracle Forms', 'Oracle Reports', 'SQL', 'PL/SQL'],
  },
  {
    id: 'sks-ispat',
    name: 'SKS Ispat',
    url: 'https://www.sksispat.com',
    shortDescription: 'Chhattisgarh manufacturer of MS Beam, Angle, Channel, H Beam, Wire Rod, and Ferro Alloys.',
    industry: 'Integrated Steel & Power Manufacturing',
    scope: 'SKS Ispat & Power Limited (sksispat.com) is a steel and power manufacturer in Raipur, Chhattisgarh producing structural and rolled steel products including MS Beams, Angles, Channels, H Beams, Wire Rods, and Ferro Alloys. Served on-site as Software Developer working on Oracle D2K reporting for Newton-ERP.',
    role: 'Software Developer at SKS Ispat & Power Ltd. (February 2017 – May 2018).',
    responsibilities: [
      'Developed and customized Oracle D2K reports for Newton-ERP operations.',
      'Analyzed change requests and collaborated with functional teams on unit testing and delivery.',
    ],
    technologies: ['Oracle D2K', 'Oracle Forms', 'Oracle Reports', 'SQL', 'PL/SQL'],
  },
  { id: 'balaji-action-tesa', name: 'Bala-Ji Action Tesa', url: null, shortDescription: 'Nippon Data System Oracle D2K ERP client reference.', industry: 'Not verified in supplied project details', scope: 'Original resume project reference under Nippon Data System Pvt. Ltd.; individual task details were not itemized beyond Oracle D2K Forms and Reports work.' },
  { id: 'fcml', name: 'FCML', url: null, shortDescription: 'Nippon Data System Oracle D2K ERP client reference.', industry: 'Not verified in supplied project details', scope: 'Original resume project reference under Nippon Data System Pvt. Ltd.; individual task details were not itemized beyond Oracle D2K Forms and Reports work.' },
  { id: 'lazar-india', name: 'Lazar India', url: null, shortDescription: 'Original resume spelling retained alongside Lazer India.', industry: 'Not verified in supplied project details', scope: 'Original resume project reference under Nippon Data System Pvt. Ltd. Retained separately from Lazer India as written in the supplied information.' },
];

export const industries = [
  {
    category: 'Travel & Commerce',
    sectors: [
      'Travel, Tourism & Hospitality',
      'E-commerce & Retail',
    ],
  },
  {
    category: 'Digital Platforms & Enterprise',
    sectors: [
      'IT, Software & Technology',
      'Digital Media & Entertainment',
      'Recruitment, HR & Workforce',
    ],
  },
  {
    category: 'Property & Finance',
    sectors: [
      'Real Estate & Construction',
      'Banking, Finance & Insurance',
    ],
  },
  {
    category: 'Health & Education',
    sectors: [
      'Healthcare & Medical',
      'Education & Learning',
    ],
  },
  {
    category: 'Industrial & Mobility',
    sectors: [
      'Manufacturing & Industrial',
      'Automotive & Transportation',
    ],
  },
  {
    category: 'Marketing & Creative Services',
    sectors: [
      'Marketing, Advertising & Creative',
    ],
  },
];

export const experience = [
  {
    company: 'ARD Web Solution',
    logo: '/ard-logo.jpeg',
    location: 'Remote',
    roles: [{
      role: 'SEO Specialist & Frontend Developer (Freelancer)',
      duration: 'May 2025 - Present',
      responsibilities: [
        'SEO Strategy: Execute on-page, off-page, and technical SEO strategies, including keyword research, competitor analysis, content optimization, and link-building activities.',
        'Technical SEO: Audit website indexing, crawlability, metadata, and structure.',
        'Analytics & Reporting: Track organic traffic and search performance using GA4, GSC, Google Keyword Planner, Ahrefs, SEMrush, and Screaming Frog.',
        'Client & Project Management: Manage SEO activities for domestic and international clients, coordinate with cross-functional teams, and ensure timely execution of SEO and web development projects.',
        'Frontend Development: Develop responsive web interfaces, debug applications, integrate APIs, and optimize frontend code for better performance and user experience.',
      ],
      tools: ['Google Analytics 4', 'Google Search Console', 'Google Keyword Planner', 'Ahrefs', 'SEMrush', 'Screaming Frog'],
      projectReferences: ['zevriko.com', 'hiringscout.ai', 'ninetofive.in', 'mingokart.com'],
    }],
  },
  {
    company: 'Clavis Technologies Pvt. Ltd.',
    logo: '/clavis-logo.png',
    location: 'Noida, Uttar Pradesh, India',
    linkedin: 'https://www.linkedin.com/company/2940696/',
    duration: 'September 2021 - April 2025',
    employmentType: 'Full-time · 3 yrs 8 mos',
    roles: [
      {
        role: 'Frontend Developer',
        duration: 'September 2022 - April 2025',
        durationLabel: '2 yrs 8 mos',
        workMode: 'Hybrid',
        description: 'Frontend Developer experienced in building responsive, optimized, and user-friendly web applications using modern frontend technologies and development best practices.',
        responsibilities: [
          'Completed the Unlimits Admin Panel project independently as a frontend developer, collaborating closely with the backend team.',
          'Set up the Whiteboard Admin Panel project by integrating key APIs and modules such as Monitor and Student.',
          'Fixed critical bugs and improved the overall stability of the Skill-Inventory project.',
          'Developed EllaXestate, a real estate investing platform, as part of a collaborative team.',
          'Contributed to 2by2, an online game platform, by identifying and fixing bugs, improving performance, and supporting user experience.',
          'Led UI design and integrated key APIs for Clavisign.',
        ],
        technologies: ['Angular', 'React', 'JavaScript', 'ES6', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
        tools: ['Git', 'GitHub', 'Postman', 'Windows', 'VS Code', 'Canva'],
        skills: ['Angular', 'React.js'],
        projectReferences: ['unlimitsdemo.clavis.digital', 'skillinventory.clavis.digital', 'ellaxestates.com', 'clavisign.clavis.digital'],
      },
      {
        role: 'SEO Executive',
        duration: 'September 2021 - September 2022',
        durationLabel: '1 yr 1 mo',
        workMode: 'On-site',
        responsibilities: [
          'On-Page SEO: Optimized title tags, meta descriptions, headings, URLs, internal links, and website content.',
          'Off-Page SEO: Executed link-building campaigns, backlink acquisition, directory submissions, and business listings.',
          'Keyword Research: Identified relevant keywords based on search intent, search volume, competition, and business goals.',
          'Competitor Analysis: Analyzed competitor rankings, backlink profiles, and content strategies.',
          'Technical SEO: Audited website structure, crawlability, indexing, and technical issues.',
          'SEO Reporting: Monitored organic traffic, keyword rankings, backlinks, and website performance.',
        ],
        tools: ['Google Analytics', 'Google Search Console', 'Google Keyword Planner', 'Ahrefs', 'SEMrush', 'Screaming Frog SEO Spider'],
        projectReferences: ['QuickReviewer', 'EllaXestate'],
      },
    ],
  },
  {
    company: 'Nippon Data System Pvt. Ltd.',
    logo: '/nippon-logo.png',
    location: 'Noida',
    roles: [{
      role: 'Software Developer',
      duration: 'May 2018 - March 2019',
      responsibilities: [
        'Developed and customized Oracle D2K Forms and Reports for client projects.',
        'Worked on client-specific change requests, report modifications, and database application enhancements.',
        'Developed SQL and PL/SQL queries and supported database reporting requirements.',
      ],
      technologies: ['Oracle D2K (10g/11g)', 'Oracle Forms', 'Oracle Reports', 'SQL', 'PL/SQL'],
      projects: ['Bala-Ji Action Tesa', 'FCML', 'Lazar India'],
    }],
  },
  {
    company: 'SKS Ispat & Power Ltd.',
    logo: '/sks-logo.jpg',
    location: 'Raipur',
    roles: [{
      role: 'Software Developer',
      duration: 'February 2017 - May 2018',
      responsibilities: [
        'Developed and customized Oracle D2K reports as required.',
        'Analyzed change requests and modified reports to meet business requirements.',
        'Worked with functional teams on requirements, unit testing, and delivery.',
      ],
      projects: ['Newton-ERP'],
      technologies: ['Oracle D2K', 'Oracle Forms', 'Oracle Reports', 'SQL', 'PL/SQL'],
    }],
  },
  {
    company: 'Markup Designs Pvt. Ltd.',
    logo: '/markup-designs.jpg',
    location: 'Delhi',
    roles: [{ role: 'SEO Executive', duration: 'November 2016 - February 2017', responsibilities: ['SEO research and analysis.'] }],
  },
  {
    company: 'BlueNetVista Pvt. Ltd.',
    logo: '/BlueNetvista.jpg',
    category: 'internship',
    employmentType: 'Internship · December 2013 – February 2014',
    location: 'Delhi',
    roles: [{
      role: 'Intern',
      duration: 'December 2013 - February 2014',
      responsibilities: [
        'Completed an internship involving Facebook application development and website development using PHP and Oracle Database.',
        'Gained practical exposure to web technologies, application development, and database management.',
      ],
      technologies: ['PHP', 'Oracle Database'],
    }],
  },
  {
    company: 'RNF Technologies Pvt. Ltd.',
    logo: '/logo-rnf.png',
    location: 'Noida',
    roles: [{
      role: 'SEO Analyst',
      duration: 'October 2012 - April 2013',
      responsibilities: [
        'Executed off-page SEO activities for websites across travel, tourism, e-commerce, and SaaS industries.',
        'Worked on backlink acquisition, business listings, directory submissions, and social bookmarking.',
        'Monitored backlink profiles to support website authority and search visibility.',
      ],
      projects: ['Real Estate', 'Hustler', 'SaaS Platforms'],
    }],
  },
  {
    company: 'iSearch Solution Pvt. Ltd.',
    logo: '/iSearch-Solution.jpg',
    location: 'Delhi',
    roles: [{
      role: 'SEO Executive',
      duration: 'June 2011 - October 2012',
      responsibilities: [
        'Managed off-page SEO campaigns for websites across travel, finance, and e-commerce industries.',
        'Performed article submissions, directory submissions, and social bookmarking.',
        'Identified relevant external websites and link-building opportunities to improve backlink profiles and search engine rankings.',
      ],
    }],
  },
];

export const education = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Veer Bahadur Singh Purvanchal University (VBSPU), Jaunpur',
  duration: 'April 2011 - April 2014',
  logo: '/bca-vbspu-logo.jpg',
};

export const certifications = [
  {
    name: 'ORACLE CERTIFICATION',
    description: 'Oracle D2K (10g/11g), Oracle Forms, Oracle Reports, SQL, and PL/SQL. The resume describes database design, user-friendly forms, and business analysis reporting.',
  },
  {
    name: 'ADCA CERTIFICATION',
    description: 'Advanced Diploma in Computer Applications (ADCA), C.PRO Computer. The resume describes frontend technologies including HTML, CSS, and JavaScript.',
  },
];

export const projectManagement = [
  'Led end-to-end project execution from requirement gathering and scope alignment through testing and deployment.',
  'Collaborated closely with backend engineers to align API contracts, data structures, and integration milestones.',
  'Partnered with frontend teams on coding standards, responsive UI workflows, debugging, and stability improvements.',
  'Managed domestic and international client SEO activities, coordinating technical audits, on-page optimization, and reporting.',
  'Analyzed functional change requests and worked with business and functional teams on Oracle D2K report customization and unit testing.',
  'Tracked tasks, API verification, and source control across cross-functional teams using Git, Postman, and JIRA.',
];

export const faqs = [
  {
    question: 'What is your professional background and what are your key areas of expertise?',
    answer: 'With experience spanning SEO, frontend web development, and Oracle D2K enterprise software, core areas of expertise include SEO strategy, technical and on-page SEO, off-page optimization, keyword research, competitor analysis, website audits, responsive frontend development (Angular, React.js, Next.js, JavaScript, TypeScript), and database-driven Oracle Forms and Reports applications using SQL and PL/SQL.',
  },
  {
    question: 'What is your approach to technical SEO, website audits, and search engine optimization?',
    answer: 'Optimization begins with structured technical audits covering crawlability, indexing, metadata, URL structure, and site architecture using Screaming Frog SEO Spider and Google Search Console. This is paired with search-intent keyword research and competitor analysis via Google Keyword Planner, Ahrefs, and SEMrush, followed by on-page content/heading optimization, off-page link-building, and continuous organic tracking in Google Analytics 4 and Search Console.',
  },
  {
    question: 'Which frontend technologies and modern JavaScript frameworks do you work with?',
    answer: 'Primary frontend development work uses Angular, React.js, Next.js, JavaScript (ES6), and TypeScript alongside HTML5, CSS3, Bootstrap, jQuery, Ajax, and WordPress. These technologies have been applied across single-page applications, administrative dashboards, e-commerce storefronts, real estate investing platforms, and interactive web products.',
  },
  {
    question: 'How do you handle website architecture, responsive development, and UI/UX implementation?',
    answer: 'Interfaces are built with semantic HTML, clean CSS layout systems, and mobile-first responsiveness so applications perform reliably across desktop, tablet, and mobile viewports. Experience includes leading UI design and API integration for Clavisign, delivering the Unlimits Admin Panel independently, and supporting user experience and performance improvements on web platforms such as 2by2 and EllaXestate.',
  },
  {
    question: 'What backend integration, API, and database development experience do you have?',
    answer: 'Frontend engineering roles include integrating REST APIs and modules in close collaboration with backend teams—such as setting up Monitor and Student modules on the Whiteboard Admin Panel, integrating APIs for Clavisign, and validating endpoints with Postman. Database and server-side foundations include PHP and Oracle Database internship work (BlueNetVista), MySQL, and professional Oracle D2K (10g/11g), SQL, and PL/SQL application development.',
  },
  {
    question: 'What is your experience with ERP systems and Oracle D2K?',
    answer: 'Served as a Software Developer at SKS Ispat & Power Ltd. (Raipur) and Nippon Data System Pvt. Ltd. (Noida), working with Oracle D2K (10g/11g), Oracle Forms, Oracle Reports, SQL, and PL/SQL. Responsibilities covered developing and customizing Oracle D2K reports for Newton-ERP, analyzing functional change requests, collaborating with functional teams on unit testing and delivery, and supporting client ERP engagements including Bala-Ji Action Tesa, FCML, and Lazar India.',
  },
  {
    question: 'What was your involvement in platforms such as HiringScout.ai and Zevriko?',
    answer: 'Both HiringScout.ai (an AI recruiting platform for sourcing and automated screening) and Zevriko (an AI-powered smart hiring and career platform) are referenced under ARD Web Solution (Freelancer), where work spans developing responsive web interfaces, API integration, application debugging, frontend performance optimization, and technical SEO implementation.',
  },
  {
    question: 'How do you approach website performance, technical optimization, and troubleshooting?',
    answer: 'Troubleshooting combines frontend debugging, code optimization, and technical SEO diagnostics. Documented work includes resolving critical frontend defects and improving overall stability on SkillInventory, optimizing performance on 2by2, debugging API-driven interfaces at ARD Web Solution, and auditing crawl/indexing issues across client websites.',
  },
  {
    question: 'Are you available for freelance, contract, or full-time collaboration opportunities?',
    answer: 'Currently working as an independent SEO Specialist and Frontend Developer (Freelancer) at ARD Web Solution since May 2025, following full-time engineering and SEO roles at Clavis Technologies Pvt. Ltd. and prior software firms. Available to discuss freelance projects, contract engagements, and full-time roles aligned with technical SEO and frontend development.',
  },
  {
    question: 'How do you manage project delivery, development workflows, and technical consultation?',
    answer: 'Delivery follows end-to-end execution from requirement gathering and scope alignment with backend and frontend teams through testing and deployment, supported by Git, Postman, and JIRA. For domestic and international clients, consultation covers technical audits, reporting, change-request analysis, and direct communication via email (ashishrdsharma@gmail.com), phone/WhatsApp (+91 9151600297), or LinkedIn.',
  },
];

export const essayDraftTopics = [
  { category: 'UNPUBLISHED DRAFT', title: 'Technical SEO and website health', description: 'Draft topic based on the SEO skills listed in the supplied resume. No published article or draft text was supplied.' },
  { category: 'UNPUBLISHED DRAFT', title: 'Search analytics and performance review', description: 'Draft topic based on the analytics tools and SEO performance analysis listed in the supplied sources. No published article or draft text was supplied.' },
  { category: 'UNPUBLISHED DRAFT', title: 'Frontend development and responsive interfaces', description: 'Draft topic based on the frontend development experience listed in the supplied resume. No published article or draft text was supplied.' },
  { category: 'UNPUBLISHED DRAFT', title: 'Oracle D2K and database applications', description: 'Draft topic based on the Oracle Forms, Reports, SQL, and PL/SQL experience listed in the supplied sources. No published article or draft text was supplied.' },
];
