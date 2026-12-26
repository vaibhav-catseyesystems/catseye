// Site content. Practice, industry and approach wording comes from the "Catseye Consulting Website Content" document.
const PRACTICES = [
  {
    id: 'ai-governance', name: "AI Governance", mock: 'governance', color: '#d9cbf5', deep: '#3f1c78',
    line: "Intelligence you can trust. Autonomy you can control.",
    main: true, summary: "Establish accountable AI adoption with model and agent governance, risk management, security and continuous oversight.",
    intro: ["AI is changing how organisations make decisions, automate work and interact with their customers. As models and autonomous agents gain more access to systems and data, governance must extend beyond policy documents into the technology itself.", "Catseye helps organisations establish AI governance frameworks and engineer the controls needed to manage AI throughout its lifecycle. We support secure adoption, accountability, risk management and human oversight."],
    listTitle: "Consulting and engineering capabilities",
    does: [
      ["AI readiness and strategy", "Assess the current AI landscape, maturity, business objectives and implementation risks. Develop an adoption and governance roadmap."],
      ["AI discovery and inventory", "Identify authorised and unapproved AI tools, models, agents, data sources, owners and dependencies."],
      ["Risk management and responsible AI", "Define risk categories, approval processes, accountability, transparency and human oversight."],
      ["Model and agent governance", "Manage model lifecycle, agent identities, permissions, tool invocation and agent-to-agent interactions."],
      ["Rogue AI agent detection and containment", "Design controls for anomalous behaviour, unauthorised activities, excessive permissions and rapid access revocation."],
      ["AI data governance", "Define and enforce appropriate data access, processing, retention and transfer controls."],
      ["AI security assessments", "Evaluate exposure to prompt injection, sensitive data leakage, unsafe agent actions and insecure integrations."],
      ["AI observability and audit", "Monitor model behaviour, agent activity, costs, performance, policy violations and audit evidence."],
      ["Regulatory readiness", "Support alignment with relevant AI governance frameworks and applicable regulatory requirements."],
      ["Private and sovereign AI", "Design deployment architectures for sensitive workloads, with appropriate identity, isolation and data controls."],
      ["AI engineering and implementation", "Integrate AI capabilities with existing enterprise systems and implement governance controls as part of the architecture."],
    ],
    extra: ["Who we work with", ["Enterprises adopting AI at scale, banks and financial institutions, government departments, healthcare organisations and teams implementing autonomous AI agents."]],
    cta: "Discuss your AI governance strategy",
  },
  {
    id: 'drones', name: "Drone Software & Intelligence", mock: 'drone', color: '#b5e4ea', deep: '#06424c',
    line: "Beyond flight. Built for the mission.",
    main: true, summary: "Engineer customised drone drivers, onboard software, system integrations and mission-specific analytics.",
    intro: ["We help drone manufacturers, technology integrators and enterprises develop the software and intelligence that turn aerial platforms into mission-specific systems. Our focus is engineering: customised drivers, device interoperability, mission software, data processing and enterprise integration."],
    listTitle: "Consulting and engineering capabilities",
    does: [
      ["Technical feasibility and architecture", "Assess mission requirements, hardware interfaces, software architecture, sensor suitability and integration constraints."],
      ["Custom drone drivers", "Develop device-specific drivers, communication interfaces and hardware abstraction layers for supported platforms."],
      ["Firmware and SDK integration", "Integrate compatible firmware, flight controllers, device SDKs and onboard computing environments."],
      ["Payload and sensor integration", "Integrate compatible RGB, thermal, LiDAR, multispectral and specialised sensing equipment."],
      ["Mission planning and ground control", "Develop customised mission workflows, operational consoles, telemetry displays and mission management software within applicable safety and operating requirements."],
      ["Drone fleet management", "Track drone inventory, operational availability, maintenance, mission records and authorised users."],
      ["Edge intelligence and computer vision", "Process imagery and sensor data, detect and classify objects or anomalies, and support inspection workflows."],
      ["Geospatial analytics", "Process geographically referenced imagery and survey data for mapping, asset analysis and reporting."],
      ["Digital representation of assets", "Integrate spatial models, point clouds and digital twin workflows as appropriate to the application."],
      ["Enterprise integration", "Connect mission data and analytics with enterprise applications, workflows and reporting systems."],
      ["Drone cybersecurity", "Assess and strengthen device identities, communications, firmware integrity, access controls and mission data protection."],
    ],
    extra: ["Applications", ["Industrial asset inspection, energy and utility infrastructure, precision agriculture, environmental monitoring, surveying, mapping and enterprise operational analytics.", "Engagements are tailored to the platform, mission requirements and applicable regulatory and operational constraints."]],
    cta: "Discuss your drone engineering requirements",
  },
  {
    id: 'cybersecurity', name: "Cybersecurity & Data Protection", mock: 'security', color: '#f6df86', deep: '#4b3a00',
    line: "Security engineered into everything.",
    main: true, summary: "Protect digital assets, strengthen cyber resilience and prepare for data privacy obligations, including India's DPDP framework.",
    intro: ["We help organisations understand and reduce cyber risk across their applications, infrastructure, software supply chains and emerging AI ecosystems. Our work combines assessment and governance with practical engineering, helping teams implement controls that can be tested, monitored and maintained."],
    listTitle: "Consulting and engineering capabilities",
    does: [
      ["Cybersecurity maturity and risk assessments", "Identify gaps across people, processes, technology and security governance. Establish a prioritised remediation roadmap."],
      ["Vulnerability assessment and penetration testing", "Conduct authorised assessments of web, mobile, API and infrastructure security and support remediation verification."],
      ["Application and API security", "Strengthen authentication, authorisation, input validation, data protection and API access controls."],
      ["Cloud and infrastructure security", "Assess workload configurations, network controls, cloud identity, privileged access and infrastructure exposure."],
      ["DevSecOps and software supply chain security", "Embed security scanning, dependency validation, secrets management, build integrity and release approval into CI/CD."],
      ["Identity and access governance", "Implement least-privilege access, role governance, service account restrictions and access review processes."],
      ["AI and agentic cybersecurity", "Assess risks arising from AI integrations, autonomous agents, untrusted inputs, excessive permissions and sensitive data exposure."],
      ["IoT and drone security", "Assess connected devices, embedded software, communication channels and operational data protection."],
      ["Threat intelligence and monitoring", "Evaluate relevant threats and design monitoring, escalation and investigation processes."],
      ["Incident response and forensic readiness", "Prepare response procedures, evidence preservation, containment, recovery and remediation workflows."],
      ["Security governance", "Establish risk registers, security policies, technical controls, audit evidence and ongoing review processes."],
      ["DPDP and data privacy", "Assess privacy readiness, implement data protection controls, and help establish a sustainable privacy governance programme."],
    ],
    cta: "Request a cybersecurity consultation",
  },
  {
    id: 'dpdp', name: "DPDP & Data Privacy", mock: 'privacy', color: '#f3cdb9', deep: '#5b2413',
    line: "Data protection by design.",
    summary: "We help organisations prepare for India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 through privacy assessments, governance, technology implementation and ongoing monitoring.",
    intro: ["We help organisations prepare for India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 through privacy assessments, governance, technology implementation and ongoing monitoring. Engagements account for applicable obligations and phased commencement."],
    listTitle: "Consulting and implementation services",
    does: [
      ["DPDP readiness assessment", "Identify gaps in policies, personal data processing, applications and technical controls. Prioritise actions."],
      ["Personal data discovery and classification", "Identify personal data across systems, documents, backups and third-party services; map owners and purposes."],
      ["Data flow mapping", "Trace collection, processing, sharing, storage, archival and deletion."],
      ["Privacy notices and consent", "Support appropriate notices, consent collection, withdrawal and auditability where consent is the basis of processing."],
      ["Data Principal rights", "Implement workflows for access to information, correction, erasure, grievance redressal and nomination."],
      ["Retention and erasure", "Define retention schedules, deletion workflows and evidence, subject to applicable retention obligations."],
      ["Third-party risk", "Assess Data Processors, cloud providers and vendors; support appropriate contractual and technical controls with legal teams."],
      ["Privacy impact assessment", "Evaluate risks in applications, workflows, data transfers and AI implementations."],
      ["Children's data protection", "Design applicable safeguards and verifiable parental consent workflows."],
      ["Breach management", "Establish detection, incident escalation, reporting and notification processes."],
      ["Privacy engineering", "Implement suitable encryption, masking, pseudonymisation, data minimisation and access controls."],
      ["DPO and Significant Data Fiduciary readiness", "Support operational tooling, assessments, audits and governance where applicable."],
      ["Compliance monitoring and awareness", "Maintain risk registers, evidence, dashboards, control testing and role-based training."],
    ],
    extra: ["Working with your advisors", ["We work with your legal and compliance advisors to translate applicable privacy requirements into operational and technical controls. We do not provide legal certification or guarantee regulatory compliance."]],
    links: [['Digital Personal Data Protection Act, 2023', 'https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf'], ['DPDP Rules, 2025', 'https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf']],
    cta: "Request a DPDP readiness assessment",
  },
];

const INDUSTRIES = [
  { id: 'government', name: "Government and public sector", color: '#ccd8de', art: 'ripples', practices: ["ai-governance", "drones", "cybersecurity"], text: "Support responsible AI adoption, secure digital governance, data protection, infrastructure inspection and technology integration for public institutions." },
  { id: 'critical-infrastructure', name: "Critical infrastructure", color: '#b5e4ea', art: 'routes', practices: ["drones", "cybersecurity"], text: "Help infrastructure operators strengthen asset inspection, geospatial and sensor analytics, secure connectivity and cyber resilience across energy, utilities and transportation." },
  { id: 'manufacturing', name: "Manufacturing and industrial engineering", color: '#f6df86', art: 'blocks', practices: ["drones", "ai-governance", "cybersecurity"], text: "Enable intelligent inspection, custom device and sensor integration, industrial software engineering, secure automation and asset analytics." },
  { id: 'banking', name: "Banking and financial services", color: '#d9cbf5', art: 'bars', practices: ["ai-governance", "cybersecurity"], text: "Support AI risk management, secure applications, data protection, governance of agentic workflows and stronger software supply chain controls." },
  { id: 'healthcare', name: "Healthcare and life sciences", color: '#f3cdb9', art: 'strands', practices: ["ai-governance", "cybersecurity"], text: "Support responsible AI adoption, clinical and personal data protection, secure healthcare applications and privacy-aware data processing." },
  { id: 'agriculture', name: "Agriculture and environment", color: '#c9dfc2', art: 'fields', practices: ["drones", "ai-governance"], text: "Develop mission-specific data acquisition, precision monitoring, geospatial analysis and environmental intelligence workflows." },
];

const STEPS = [
  ["Discover", "Understand business objectives, existing systems, operational constraints, stakeholder needs and known risks.", "current-state understanding and problem definition."],
  ["Assess", "Evaluate maturity, technical feasibility, security, applicable regulatory obligations and capability gaps.", "assessment findings and priorities."],
  ["Architect", "Develop the proposed architecture, integration strategy, governance framework and phased roadmap.", "design and implementation plan."],
  ["Engineer", "Develop or integrate customised software, drivers, technical controls and workflows.", "agreed implementation components."],
  ["Validate", "Perform appropriate functional, performance, integration, security and operational testing.", "validation findings and remediation actions."],
  ["Govern", "Design monitoring, audit evidence, access review, periodic assessment and continuous improvement processes.", "operational governance framework."],
];

const ENGAGEMENTS = [
  ["Advisory and assessment", "Independent evaluation, gap analysis, feasibility study or technology roadmap."],
  ["Architecture and design", "Solution architecture, technical specifications, integration and control design."],
  ["Custom engineering", "Development of specialised drivers, software, analytics and technical controls."],
  ["Implementation and governance", "Integration, testing, deployment support and ongoing governance engagements."],
];

const ABOUT = ["Founded in 2010, Catseye Systems & Solutions is a technology consulting and engineering company focused on AI governance, autonomous systems, cybersecurity and data protection.", "Our foundation lies in designing, developing and managing complex enterprise platforms across financial services, healthcare, logistics, education, commerce and government. We bring that practical engineering experience to the adoption of emerging technologies.", "We work with organisations from assessing readiness and defining strategy to designing architectures, engineering customised solutions and establishing sustainable governance frameworks. Our expertise spans software architecture, artificial intelligence, computer vision, data engineering, enterprise integration and cybersecurity.", "As AI systems become more autonomous, digital ecosystems become more interconnected and data protection requirements become more demanding, we help organisations innovate while retaining control of their technology, information and operations."];

const DIFFERENCES = [
  ["Engineering-led consulting", "We connect recommendations with architectural decisions and practical implementation."],
  ["Customised solutions", "We address the requirements of the mission, organisation and operating environment rather than force-fitting a standard technology."],
  ["Technology independence", "We assess platform and vendor choices based on integration, security and operational requirements."],
  ["Security and governance by design", "We consider risk, privacy, access control, auditability and operational accountability throughout the engagement."],
];

// Planned articles. Add a link as a second value once an article is published.
const TOPICS = [
  ["Governing autonomous AI agents in the enterprise"],
  ["How to detect and manage shadow AI"],
  ["Securing source code and CI/CD against AI-driven risks"],
  ["Designing interoperable drone software and sensor integrations"],
  ["From aerial imagery to operational intelligence"],
  ["DPDP readiness: turning privacy obligations into technical controls"],
];

// Where enquiries go. Set `endpoint` to a form service or your own server to make the form send by itself.
// While it is empty, the form prepares an email for the visitor to send.
// Publish a legally reviewed privacy notice before setting it.
const ENQUIRY = { email: 'chai@catseyetech.in', endpoint: '' };
