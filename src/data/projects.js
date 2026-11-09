/**
 * ============================================================================
 * PROJECT TEMPLATE ENTRY (Commented block for adding new projects)
 * ============================================================================
 * Copy and paste this template to add a new project to the array below.
 * See docs/adding-a-project.md for full guidance.
 *
 * {
 *   slug: "my-project-slug",                    // [Required] Unique URL slug (e.g. /projects/my-project-slug)
 *   title: "Project Display Title",            // [Required] Full headline title
 *   subtitle: "One-line descriptive summary",   // [Required] Subtitle/summary shown on cards and headers
 *   tagline: "Domain / Category Chip",         // [Required] Short chip label (e.g. "Full Stack / AI")
 *   featured: true,                            // [Required] boolean: true to display on Home page
 *   caseStudy: true,                           // [Optional] boolean: true for /projects/:slug route, false for external-only
 *   role: "Python Full Stack Developer",       // [Required] Your exact role
 *   date: "2024-11",                           // [Optional] "YYYY-MM" or null; used for sorting (newest first)
 *   timeline: "3 Months",                      // [Optional] Duration string or null
 *   stack: ["Python", "Django", "React.js"],   // [Required] Array of technology names
 *   liveUrl: null,                             // [Optional] Public live URL or null (hidden when null)
 *   githubUrl: null,                           // [Optional] GitHub repository URL or null (hidden when null)
 *   summary: "Extended summary paragraph",     // [Optional] Paragraph or null (rendered only if present)
 *   metrics: [                                 // [Optional] Key impact metrics array or null
 *     { value: "68%", label: "Faster Response", description: "Reduction in mean resolution time" }
 *   ],
 *   problem: {                                 // [Optional] Problem & pain points or null
 *     title: "The Problem Title",
 *     description: "Context and breakdown of the problem",
 *     painPoints: [
 *       "Specific bottleneck or architectural friction point 1",
 *       "Specific bottleneck or architectural friction point 2"
 *     ]
 *   },
 *   architecture: [                            // [Optional] System architecture breakdown or null
 *     {
 *       title: "Semantic Vector Engine",
 *       description: "Detailed description of the component architecture",
 *       tags: ["ChromaDB", "LangChain"],
 *       icon: "database"
 *     }
 *   ],
 *   screens: [                                 // [Optional] Screenshot gallery or null; images placed in public/projects/<slug>/
 *     {
 *       image: "agent-workspace.png",          // Stored at /projects/<slug>/agent-workspace.png
 *       title: "Agent Workspace",
 *       caption: "Split-view workspace with real-time copilot streaming"
 *     }
 *   ],
 *   challenges: [                              // [Optional] Engineering challenges & solutions or null
 *     {
 *       title: "Challenge headline",
 *       description: "Detailed description of the issue faced",
 *       solutionTitle: "Solution Strategy",
 *       solution: "How you resolved or mitigated the challenge"
 *     }
 *   ],
 *   outcome: {                                 // [Optional] Outcomes and key takeaways or null
 *     title: "What This Project Demonstrated",
 *     keyTakeaways: [
 *       { kicker: "01 / Rigor", title: "Full-Stack System Design", description: "Takeaway description" }
 *     ]
 *   }
 * }
 * ============================================================================
 */

export const projects = [
  {
    slug: "smart-tech-support-system",
    title: "Smart Tech Support System (RAG + GPT API)",
    subtitle: "Enterprise knowledge-base search, automatic ticket queue assignment, customer/agent/admin interfaces, and real-time agent-customer chat.",
    tagline: "AI / Full Stack Architecture",
    featured: true,
    caseStudy: true,
    role: "Full Stack & AI Developer",
    date: null, // Optional, rendered only when provided
    timeline: null, // Optional
    stack: [
      "Django REST",
      "React",
      "OpenAI API",
      "LangChain / RAG",
      "ChromaDB",
      "WebSockets"
    ],
    liveUrl: null, // Hidden automatically when null
    githubUrl: null, // Hidden automatically when null
    summary: "Knowledge-base search, automatic ticket queue assignment, customer/agent/admin interfaces, and agent-customer chat powered by Django REST and React.",
    problem: {
      title: "Support Ticket Inefficiency & High MTTR",
      description: "Repetitive technical queries cause support bottlenecks and delayed resolution for high-priority incidents.",
      painPoints: [
        "Manual ticket queue triage wastes engineering bandwidth.",
        "Repetitive questions delay resolution times for critical issues."
      ]
    },
    whatIBuilt: [
      "Vector-based knowledge-base search with RAG and GPT API integration.",
      "Automatic ticket queue triage and specialist assignment engine.",
      "Three dedicated web interfaces: customer portal, support agent workspace, and admin console.",
      "Live agent-customer communication interface."
    ],
    architecture: null, // Optional, rendered only when populated
    metrics: null, // Optional, rendered only when populated
    challenges: null, // Optional, rendered only when populated
    screens: null, // Optional, rendered only when populated
    outcome: null // Optional, rendered only when populated
  },
  {
    slug: "healthcare-management-solution",
    title: "Multi-specialty Healthcare Management Solution",
    subtitle: "Comprehensive hospital operations covering digital patient registration, appointments, doctor scheduling, and unified invoicing workflows.",
    tagline: "Healthcare ERP / Full Stack",
    featured: true,
    caseStudy: true,
    role: "Python Full Stack Developer",
    date: null,
    timeline: null,
    stack: [
      "Django REST",
      "React",
      "PostgreSQL",
      "Bootstrap 5"
    ],
    liveUrl: null,
    githubUrl: null,
    summary: "Comprehensive hospital operations covering patient registration, appointments, doctor schedules, and billing workflows.",
    problem: {
      title: "Fragmented Hospital Administration",
      description: "Disjointed workflows between patient registration, consultation rosters, and billing desks."
    },
    whatIBuilt: [
      "Digital patient onboarding and electronic medical record management.",
      "Outpatient department (OPD) doctor scheduling and appointment booking.",
      "Centralized clinic billing and receipt generation workflows."
    ],
    architecture: null,
    metrics: null,
    challenges: null,
    screens: null,
    outcome: null
  },
  {
    slug: "real-estate-price-prediction",
    title: "Real-Estate Price Prediction Engine",
    subtitle: "Accurate residential property appraisal trained on the King County housing dataset with interactive feature weighting and sub-100ms inference.",
    tagline: "Machine Learning / Analytics",
    featured: true,
    caseStudy: true,
    role: "Python & ML Developer",
    date: null,
    timeline: null,
    stack: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "FastAPI"
    ],
    liveUrl: null,
    githubUrl: null,
    summary: "Machine learning model trained on the King County housing dataset to estimate residential property valuations.",
    problem: {
      title: "Real Estate Appraisal Uncertainty",
      description: "Accurately pricing residential properties based on multi-variate structural and geographical attributes."
    },
    whatIBuilt: [
      "Data preprocessing, cleaning, feature engineering, and exploratory data analysis (EDA) using Pandas and NumPy.",
      "Regression model training and evaluation using Scikit-learn.",
      "Visual performance evaluation and feature importance analysis using Matplotlib."
    ],
    architecture: null,
    metrics: null,
    challenges: null,
    screens: null,
    outcome: null
  },
  {
    slug: "sports-arena-platform",
    title: "SportsArena Booking & Tournament Platform",
    subtitle: "Automated turf & badminton court scheduling engine with instant payment gateway reconciliation, player roster profiles, and tournament leaderboard tracking.",
    tagline: "Full Stack / Sports Tech",
    featured: true,
    caseStudy: true,
    role: "Full Stack Developer",
    date: null,
    timeline: null,
    stack: [
      "React",
      "Django",
      "MySQL",
      "Payment Webhooks"
    ],
    liveUrl: null,
    githubUrl: null,
    summary: "Comprehensive sports venue platform featuring automated court booking workflows, user authentication, and scheduling.",
    problem: {
      title: "Manual Venue Booking Friction",
      description: "Overlapping reservations and manual phone-based slot management for sports facilities."
    },
    whatIBuilt: [
      "Secure user authentication and member profile management.",
      "Real-time court slot scheduling and automated conflict resolution.",
      "Relational database schema designed with MySQL and Django ORM."
    ],
    architecture: null,
    metrics: null,
    challenges: null,
    screens: null,
    outcome: null
  }
];
