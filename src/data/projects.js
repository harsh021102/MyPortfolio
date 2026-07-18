/**
 * Every featured project. `slug` drives the /projects/:slug case study route.
 * Add a new project by appending an object here — ProjectGrid, ProjectCard,
 * and the case study page all render from this data automatically.
 */

export const projects = [
  {
    id: 'document-signing-platform',
    slug: 'document-signing-platform',
    title: 'Digital Document Signing Platform',
    shortDescription:
      'Enterprise document signing platform integrating multiple e-sign providers with workflow automation and secure document management.',
    outcome:
      'Reduced manual document processing through automated approval and signing workflows.',
    tech: ['React', 'Power Apps', 'Power Automate', 'SharePoint', 'REST APIs'],
    category: 'enterprise',
    featured: true,
    image: '/images/projects/document-signing-platform.svg',
    links: {
      github: null,
      demo: null,
    },
    caseStudy: {
      overview: {
        goals: [
          'Provide a single platform to initiate, track, and complete document signing across multiple e-sign providers.',
          'Automate multi-stage internal approval workflows before documents reach signatories.',
        ],
        businessProblem:
          'Teams relied on manual, email-based document routing for approvals and signatures, causing delays, lost audit trails, and inconsistent process compliance across business units.',
        users: 'Internal business teams, legal reviewers, and external signatories.',
        challenges: [
          'Normalizing different e-sign provider APIs behind one workflow.',
          'Keeping SharePoint document metadata in sync with signing status in near real time.',
        ],
        technicalConstraints:
          'Had to work within existing SharePoint document libraries and Power Platform licensing, with no new infrastructure provisioning.',
        businessRequirements:
          'Full audit trail of every approval and signature event, configurable approval chains per document type.',
        tradeoffs:
          'Chose Power Automate for orchestration over a custom backend service to reduce infrastructure overhead and keep the solution maintainable by the internal Power Platform team.',
      },
      solution: {
        architecture:
          'React front-end for document submission and status tracking, Power Automate flows orchestrating approval routing and e-sign provider calls, SharePoint as the document and metadata store.',
        technologyDecisions:
          'React was used for a responsive submission and dashboard UI, while Power Automate handled the multi-step approval and signing orchestration to stay consistent with the existing Power Platform environment.',
        workflow:
          'Document upload triggers an approval flow, routes to configured approvers, then dispatches to the appropriate e-sign provider once approved, updating status back to the dashboard.',
      },
      systemDesign: {
        architectureDiagram: '/images/projects/document-signing-platform-architecture.svg',
        databaseOverview:
          'SharePoint lists store document metadata, approval chain configuration, and signing status; Dataverse used for structured workflow state.',
        apiFlow:
          'React app calls internal REST endpoints, which trigger Power Automate flows; e-sign provider webhooks update status back through the same endpoints.',
        stateManagement:
          'Redux Toolkit manages document list state, filters, and real-time status polling on the client.',
      },
      gallery: [
        '/images/projects/document-signing-platform-1.svg',
        '/images/projects/document-signing-platform-2.svg',
      ],
      results: {
        businessOutcomes: [
          'Reduced manual document processing time through automated approval and signing workflows.',
          'Established a consistent audit trail across all document types.',
        ],
        performanceImprovements: 'Cut average document turnaround time by consolidating multi-step manual routing into a single automated flow.',
        lessonsLearned:
          'Abstracting e-sign provider differences early made it far easier to add new providers later without touching the core workflow.',
      },
    },
  },
  {
    id: 'entity-management-system',
    slug: 'entity-management-system',
    title: 'Entity Management System',
    shortDescription:
      'Enterprise application for managing entities, ownership structures, and organizational relationships with interactive dashboards.',
    outcome: 'Improved visibility and management of enterprise entity data.',
    tech: ['React', 'Material UI', 'Node.js', 'SQL'],
    category: 'enterprise',
    featured: true,
    image: '/images/projects/entity-management-system.svg',
    links: {
      github: null,
      demo: null,
    },
    caseStudy: {
      overview: {
        goals: [
          'Centralize entity, ownership, and organizational relationship data in one system.',
          'Give stakeholders an interactive dashboard view of complex ownership structures.',
        ],
        businessProblem:
          'Entity data was scattered across spreadsheets, making it hard to track ownership changes or answer structural questions quickly.',
        users: 'Legal, compliance, and finance teams managing corporate entity structures.',
        challenges: [
          'Modeling recursive ownership relationships (entities owning entities) in a relational schema.',
          'Rendering large organizational hierarchies without overwhelming the UI.',
        ],
        technicalConstraints:
          'Needed to integrate with an existing SQL Server database already used by other internal tools.',
        businessRequirements:
          'Role-based access to sensitive ownership data and exportable reports for audits.',
        tradeoffs:
          'Used a normalized relational schema with recursive queries instead of a graph database, prioritizing consistency with existing infrastructure over query flexibility.',
      },
      solution: {
        architecture:
          'React + Material UI front-end, Node.js/Express REST API, SQL Server for relational storage of entities and relationships.',
        technologyDecisions:
          'Material UI accelerated building data-dense dashboards and tables with consistent enterprise styling.',
        workflow:
          'Users create or update entities, define relationships, and the dashboard recalculates ownership hierarchies for visualization.',
      },
      systemDesign: {
        architectureDiagram: '/images/projects/entity-management-system-architecture.svg',
        databaseOverview:
          'Normalized SQL schema with entities, relationships, and audit tables; recursive CTEs resolve multi-level ownership chains.',
        apiFlow:
          'React app communicates with an Express REST API exposing CRUD endpoints and hierarchy-resolution endpoints.',
        stateManagement:
          'Redux Toolkit slices manage entity filters, selected entity context, and dashboard view state.',
      },
      gallery: [
        '/images/projects/entity-management-system-1.svg',
        '/images/projects/entity-management-system-2.svg',
      ],
      results: {
        businessOutcomes: [
          'Improved visibility into ownership structures for legal and compliance teams.',
          'Reduced time spent manually reconciling spreadsheet-based entity records.',
        ],
        performanceImprovements:
          'Dashboard queries optimized with indexed recursive CTEs to keep hierarchy rendering responsive at scale.',
        lessonsLearned:
          'Investing early in a clean recursive data model paid off as the number of tracked entities grew significantly.',
      },
    },
  },
  {
    id: 'leave-management-system',
    slug: 'leave-management-system',
    title: 'Leave Management System',
    shortDescription:
      'HR application for leave requests, approvals, notifications, and reporting across multiple business entities.',
    outcome: 'Digitized leave approval workflows and reduced manual processing.',
    tech: ['Power Apps', 'SQL', 'Power Automate'],
    category: 'power-platform',
    featured: true,
    image: '/images/projects/leave-management-system.svg',
    links: {
      github: null,
      demo: null,
    },
    caseStudy: {
      overview: {
        goals: [
          'Replace manual, email-based leave requests with a self-service digital workflow.',
          'Support approval chains and reporting across multiple business entities.',
        ],
        businessProblem:
          'HR teams manually tracked leave requests across email and spreadsheets, leading to inconsistent approvals and delayed reporting.',
        users: 'Employees, managers, and HR administrators across multiple business units.',
        challenges: [
          'Supporting different leave policies and approval chains per entity within one app.',
          'Keeping notifications timely without overwhelming approvers.',
        ],
        technicalConstraints:
          'Built entirely on Power Platform to align with existing organizational tooling and licensing.',
        businessRequirements:
          'Accurate leave balance tracking and exportable reports for HR compliance.',
        tradeoffs:
          'Chose configuration-driven policy rules over hardcoded logic so HR could adjust approval chains without code changes.',
      },
      solution: {
        architecture:
          'Power Apps canvas app for the employee/manager interface, Power Automate for approval routing and notifications, SQL Server for leave records and balances.',
        technologyDecisions:
          'Power Apps was chosen for rapid delivery and tight integration with existing Microsoft 365 identity and notification systems.',
        workflow:
          'Employee submits a leave request, Power Automate routes it through the configured approval chain, updates SQL balances, and notifies all parties.',
      },
      systemDesign: {
        architectureDiagram: '/images/projects/leave-management-system-architecture.svg',
        databaseOverview:
          'SQL Server tables for leave requests, balances, entity-specific policies, and approval history.',
        apiFlow:
          'Power Apps calls SQL Server via a data gateway; Power Automate flows handle approval state transitions and email/Teams notifications.',
        stateManagement:
          'Power Apps local variables/collections manage in-app state; SQL is the source of truth for balances and history.',
      },
      gallery: [
        '/images/projects/leave-management-system-1.svg',
        '/images/projects/leave-management-system-2.svg',
      ],
      results: {
        businessOutcomes: [
          'Digitized leave approval workflows across multiple business entities.',
          'Reduced manual processing time for HR administrators.',
        ],
        performanceImprovements:
          'Cut average leave request turnaround from days to hours through automated routing and notifications.',
        lessonsLearned:
          'Making approval chains configuration-driven early prevented rework when new business entities were onboarded later.',
      },
    },
  },
  {
    id: 'helix-enterprise-portal',
    slug: 'helix-enterprise-portal',
    title: 'Helix Enterprise Portal',
    shortDescription:
      'Corporate portal for managing guarantees, legal documents, and enterprise records with responsive dashboards.',
    outcome: 'Improved operational efficiency through centralized information management.',
    tech: ['React', 'REST APIs', 'Material UI'],
    category: 'enterprise',
    featured: true,
    image: '/images/projects/helix-enterprise-portal.svg',
    links: {
      github: null,
      demo: null,
    },
    caseStudy: {
      overview: {
        goals: [
          'Centralize guarantees and legal document records into a single searchable portal.',
          'Provide responsive dashboards for quick operational insight.',
        ],
        businessProblem:
          'Legal and finance teams tracked guarantees and legal records across disconnected files, making retrieval and reporting slow and error-prone.',
        users: 'Legal, finance, and operations teams managing enterprise records.',
        challenges: [
          'Designing a data model flexible enough for varied legal document types.',
          'Building dashboards that stay responsive across desktop and tablet for field use.',
        ],
        technicalConstraints:
          'Needed to integrate with existing internal REST APIs exposing legacy record data.',
        businessRequirements:
          'Fast search across records and role-based access for sensitive legal documents.',
        tradeoffs:
          'Prioritized a flexible, semi-structured record schema over a fully normalized one to accommodate varied document types without frequent schema migrations.',
      },
      solution: {
        architecture:
          'React + Material UI single-page application consuming internal REST APIs for guarantees and legal document records.',
        technologyDecisions:
          'Material UI enabled quick delivery of consistent, accessible dashboard components across the portal.',
        workflow:
          'Users search, filter, and drill into records; dashboards aggregate record status and key metrics in real time.',
      },
      systemDesign: {
        architectureDiagram: '/images/projects/helix-enterprise-portal-architecture.svg',
        databaseOverview:
          'Backed by existing enterprise record stores exposed through internal REST services; no new database introduced.',
        apiFlow:
          'React app calls versioned internal REST APIs for record retrieval, search, and aggregation endpoints powering dashboards.',
        stateManagement:
          'Redux Toolkit manages dashboard filters, selected record state, and cached API responses.',
      },
      gallery: [
        '/images/projects/helix-enterprise-portal-1.svg',
        '/images/projects/helix-enterprise-portal-2.svg',
      ],
      results: {
        businessOutcomes: [
          'Improved operational efficiency through centralized information management.',
          'Reduced time to locate and cross-reference legal records.',
        ],
        performanceImprovements:
          'Responsive dashboard design kept load times consistent across desktop and tablet devices used in the field.',
        lessonsLearned:
          'A flexible record schema made onboarding new document types far faster than anticipated.',
      },
    },
  },
];

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'power-platform', label: 'Power Platform' },
];

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug);

export default projects;
