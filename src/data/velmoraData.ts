export interface ServiceItem {
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  heroTagline: string;
  challenges: string[];
  solutionSummary: string;
  features: string[];
  howItWorks: { step: string; detail: string }[];
  integrations: string[];
  benefits: string[];
  useCases: string[];
  faqs: { q: string; a: string }[];
}

export interface AISolutionItem {
  slug: string;
  title: string;
  problem: string;
  solution: string;
  features: string[];
  benefits: string[];
  howItWorks: string[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  shortDesc: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  aiCapabilities: string[];
  outcomes: string[];
}

export interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  statusLabel: "Demo Concept" | "Architecture Showcase" | "Pilot Blueprint";
  summary: string;
  capabilities: string[];
  techStack: string[];
}

export interface BlogPostItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
}

export const SITE_CONFIG = {
  brandName: "Velmora",
  tagline: "Digital Transformation & AI Automation Solutions",
  phoneDisplay: "+91 9202247126",
  phoneRaw: "919202247126",
  whatsappUrl: "https://wa.me/919202247126?text=Hello%20Velmora%2C%20I%20would%20like%20to%20book%20a%20free%20business%20consultation.",
  email: "atkarepurvesh12@gmail.com",
  officeAddress: "Corporate Business Hub, India (Verify official address & contact details before production launch)",
  crmTarget: "Syntrixa360",
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website & Digital Solutions",
    category: "Core Service",
    shortDesc: "High-converting corporate websites, e-commerce stores, digital product catalogues, and Google Business Profile optimization.",
    heroTagline: "Turn your online presence into a 24/7 B2B and B2C lead-generation engine.",
    challenges: [
      "Outdated or missing website hurting buyer trust during B2B & export evaluations",
      "Static PDF catalogues that are hard to browse or search on mobile devices",
      "Low visibility on Google Search and Google Maps for local and global buyers",
      "No structured enquiry capture or WhatsApp/CRM routing on existing pages",
    ],
    solutionSummary:
      "Velmora builds fast, SEO-ready websites, interactive product catalogues, and conversion-focused e-commerce platforms tailored to your brand identity and buyer journey.",
    features: [
      "Custom Next.js & responsive mobile-first corporate websites",
      "Interactive digital product catalogues with enquiry & quote requests",
      "E-commerce storefronts with payment & shipping workflows",
      "Google Business Profile setup, optimization, and local SEO",
      "Dedicated service & industry landing pages for Google ranking",
      "Direct WhatsApp, AI chatbot, and CRM lead capture integration",
    ],
    howItWorks: [
      { step: "Discovery & Sitemap", detail: "Map your products, target buyers, and conversion goals." },
      { step: "UI/UX & Brand Alignment", detail: "Design a premium layout matching your catalogue & brand." },
      { step: "Development & SEO", detail: "Build fast, accessible pages with clean metadata and schema." },
      { step: "Lead Integration & Launch", detail: "Connect forms, WhatsApp, and analytics before going live." },
    ],
    integrations: ["WhatsApp Business", "Google Analytics 4", "Google Search Console", "Syntrixa360 CRM", "Payment Gateways"],
    benefits: [
      "Instant credibility with domestic and international B2B buyers",
      "Higher organic discovery across service and industry keywords",
      "Seamless mobile experience for decision-makers on the go",
      "Every visitor interaction routed directly into your sales pipeline",
    ],
    useCases: [
      "Pharma & Healthcare digital product catalogues",
      "Manufacturing & Industrial B2B corporate portals",
      "D2C E-commerce storefronts with WhatsApp order updates",
    ],
    faqs: [
      { q: "How long does it take to build a Velmora business website?", a: "A focused corporate or product-catalogue website typically takes 2–4 weeks depending on the number of dedicated service pages and integrations." },
      { q: "Can you convert our existing PDF catalogue into an interactive website?", a: "Yes. We transform static PDF catalogues into searchable, filterable web pages with direct quote and WhatsApp enquiry buttons." },
    ],
  },
  {
    slug: "business-registration-compliance",
    title: "Business Registration & Compliance",
    category: "Core Service",
    shortDesc: "End-to-end export documentation, Digital Signature Certificate (DSC), Startup India, GeM portal, and MCA compliance services.",
    heroTagline: "Launch, register, and stay compliant for domestic tenders and global trade without friction.",
    challenges: [
      "Complex paperwork slowing down company incorporation and MCA filings",
      "Missing export registrations (IEC, RCMC, AD Code) blocking international shipments",
      "Difficulty navigating GeM seller onboarding and Startup India recognition",
      "Scattered compliance deadlines leading to avoidable penalties",
    ],
    solutionSummary:
      "Velmora streamlines business registration, government portal onboarding, and export compliance documentation so founders and operations teams can focus on growth.",
    features: [
      "Company incorporation & MCA annual compliance support",
      "Export documentation: IEC, AD Code, RCMC, and trade compliance",
      "Digital Signature Certificate (DSC) issuance and renewal",
      "Startup India registration & DPIIT recognition assistance",
      "Government e-Marketplace (GeM) seller onboarding & cataloguing",
      "Organized digital compliance repository for audits",
    ],
    howItWorks: [
      { step: "Compliance Assessment", detail: "Identify required registrations based on your business model." },
      { step: "Document Checklist", detail: "Collect and verify KYC, incorporation, and trade records." },
      { step: "Portal Filing", detail: "Submit accurate applications across MCA, DGFT, GeM, or Startup India." },
      { step: "Certification & Handover", detail: "Deliver approved certificates with renewal tracking." },
    ],
    integrations: ["MCA Portal", "DGFT / ICEGATE", "GeM Portal", "Startup India", "AI Document Assistant"],
    benefits: [
      "Faster readiness for B2B contracts, government tenders, and exports",
      "Reduced rejection risk through pre-verified documentation",
      "Single partner for both digital infrastructure and business compliance",
    ],
    useCases: [
      "New exporters setting up IEC and export documentation",
      "Manufacturers onboarding onto GeM for institutional orders",
      "Startups seeking DPIIT recognition and MCA compliance",
    ],
    faqs: [
      { q: "Do you support both domestic registration and export documentation?", a: "Yes, we handle MCA incorporation, DSC, Startup India, GeM onboarding, and export-ready documentation." },
      { q: "Can compliance documents be organized with AI search?", a: "Yes, we can pair your compliance repository with our AI Knowledge Base so teams can retrieve certificates and policies instantly." },
    ],
  },
  {
    slug: "export-buyer-research",
    title: "Export & B2B Growth Solutions",
    category: "Core Service",
    shortDesc: "Targeted international buyer research, B2B marketplace management, trade intelligence, and export growth support.",
    heroTagline: "Discover verified global buyers and scale your international B2B pipeline systematically.",
    challenges: [
      "Relying solely on trade fairs or referrals for international buyers",
      "Unstructured B2B marketplace profiles generating low-quality enquiries",
      "Lack of country-wise demand data and HS-code buyer intelligence",
      "Slow follow-ups causing international leads to go cold across time zones",
    ],
    solutionSummary:
      "Velmora combines structured trade research, B2B marketplace optimization, and AI-assisted outreach workflows to help exporters connect with relevant global buyers.",
    features: [
      "HS-code and target-country export buyer research",
      "B2B marketplace profile setup, optimization, and catalogue management",
      "Verified importer & distributor shortlisting",
      "Multi-timezone AI email & WhatsApp follow-up automation",
      "Export-ready digital company profile and product spec sheets",
    ],
    howItWorks: [
      { step: "Product & HS Code Mapping", detail: "Define target markets, certifications, and ideal buyer profiles." },
      { step: "Buyer & Market Research", detail: "Compile structured lists of importers, distributors, and B2B portals." },
      { step: "Digital & Marketplace Setup", detail: "Align your website, catalogue, and B2B listings for buyer trust." },
      { step: "Automated Outreach & CRM", detail: "Track enquiries and follow-ups in a unified lead pipeline." },
    ],
    integrations: ["B2B Marketplaces", "Email Outreach", "WhatsApp Business", "Syntrixa360 CRM", "AI Sales Agent"],
    benefits: [
      "Consistent flow of targeted international B2B enquiries",
      "Higher buyer confidence with professional digital catalogues",
      "24/7 response capability across global time zones",
    ],
    useCases: [
      "Pharma exporters targeting regional distributors",
      "Industrial & engineering manufacturers entering new countries",
      "Agro, textile, and consumer goods exporters scaling B2B channels",
    ],
    faqs: [
      { q: "How does export buyer research work?", a: "We analyze your product category, HS codes, certifications, and target geographies to identify relevant importers, distributors, and B2B buyer channels." },
      { q: "Can AI help follow up with international buyers?", a: "Yes, our AI Email Assistant and WhatsApp Automation respond promptly across time zones and qualify buyer requirements." },
    ],
  },
  {
    slug: "ai-solutions-intelligent-agents",
    title: "AI Solutions & Intelligent Agents",
    category: "Core Service",
    shortDesc: "AI chatbots, WhatsApp automation, AI voice agents, sales & support agents, and RAG/MCP knowledge bases.",
    heroTagline: "Deploy intelligent AI agents that qualify leads, answer customers, and automate knowledge work 24/7.",
    challenges: [
      "Missed leads because teams cannot reply instantly on WhatsApp, web, or phone",
      "High volume of repetitive customer support questions overloading staff",
      "Company SOPs, product specs, and documents scattered across PDFs and drives",
      "Inconsistent sales follow-ups and manual meeting notes",
    ],
    solutionSummary:
      "Velmora designs and deploys practical, business-safe AI agents integrated with your website, WhatsApp, email, telephony, and internal documents.",
    features: [
      "AI Chatbot & WhatsApp Automation with product catalogue sharing",
      "AI Voice Agent for inbound/outbound call handling & qualification",
      "AI Sales & Customer Support Agents with human handover",
      "AI Knowledge Base (RAG / MCP) grounded in your verified documents",
      "AI Email, Document, and Meeting Assistants",
      "AI Recommendation Engine for e-commerce and B2B catalogues",
    ],
    howItWorks: [
      { step: "Use-Case Audit", detail: "Identify high-ROI workflows across sales, support, and operations." },
      { step: "Knowledge Grounding", detail: "Structure your product catalogues, FAQs, and SOPs securely." },
      { step: "Agent Build & Guardrails", detail: "Configure conversational flows, CRM sync, and human escalation." },
      { step: "Testing & Deployment", detail: "Validate accuracy, latency, and safety before going live." },
    ],
    integrations: ["WhatsApp Business API", "Website Chat", "CRM / ERP", "Email & Calendar", "MCP / RAG Vector Stores"],
    benefits: [
      "Instant 24/7 response times on web, WhatsApp, and voice",
      "Higher lead-to-consultation conversion rates",
      "Reduced manual support and data-entry workload",
    ],
    useCases: [
      "Automated WhatsApp product enquiry & catalogue sharing",
      "Internal RAG knowledge assistant for pharma/manufacturing SOPs",
      "24/7 AI receptionist & appointment booking agent",
    ],
    faqs: [
      { q: "Can AI integrate with our existing CRM?", a: "Yes. Our AI agents connect via APIs and webhooks to existing CRMs as well as Syntrixa360." },
      { q: "What happens when the AI cannot answer a complex query?", a: "Every agent includes seamless human-agent handover with full conversation context." },
    ],
  },
  {
    slug: "custom-software-development",
    title: "Business Automation & Custom Software",
    category: "Core Service",
    shortDesc: "Custom CRM, ERP modules, workflow automation, API integrations, and tailored enterprise software.",
    heroTagline: "Eliminate manual spreadsheets and disconnected tools with custom software built around your operations.",
    challenges: [
      "Teams spending hours on repetitive manual data entry across spreadsheets",
      "Disconnected billing, inventory, and sales tools causing reporting blind spots",
      "Off-the-shelf software forcing rigid workflows that don't match your business",
      "Lack of real-time dashboards for leadership decision-making",
    ],
    solutionSummary:
      "Velmora engineers custom web applications, CRM/ERP workflows, and API integrations that unify your operations and scale with your business.",
    features: [
      "Custom CRM & Lead Management pipelines (Syntrixa360-compatible)",
      "Tailored ERP modules for inventory, orders, and distributor tracking",
      "End-to-end workflow automation & scheduled reporting",
      "REST/Webhook API integrations across existing business tools",
      "Role-based admin dashboards with audit trails and analytics",
    ],
    howItWorks: [
      { step: "Process Mapping", detail: "Document bottlenecks, data flows, and user roles." },
      { step: "Architecture & Prototype", detail: "Design database schemas, APIs, and interactive UI." },
      { step: "Iterative Engineering", detail: "Build modular, tested software with security best practices." },
      { step: "Rollout & Training", detail: "Migrate data, train staff, and provide ongoing SLA support." },
    ],
    integrations: ["Syntrixa360", "PostgreSQL / Supabase", "WhatsApp & Email APIs", "Accounting / ERP", "Payment Gateways"],
    benefits: [
      "Significant reduction in manual errors and duplicate data entry",
      "Real-time visibility into leads, orders, and team performance",
      "Scalable architecture owned and tailored to your exact workflows",
    ],
    useCases: [
      "B2B distributor & order management portal",
      "Automated lead-to-quotation-to-invoice workflow",
      "Multi-branch operations dashboard",
    ],
    faqs: [
      { q: "Does Velmora build fully customized software?", a: "Yes. We build bespoke web applications, internal portals, CRM/ERP modules, and API bridges tailored to your exact workflow." },
      { q: "Do you provide support after deployment?", a: "Yes, we offer ongoing maintenance, monitoring, security updates, and feature enhancements." },
    ],
  },
];

export const AI_SOLUTIONS: AISolutionItem[] = [
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    problem: "Website visitors leave without enquiring when nobody is available to answer product or pricing questions immediately.",
    solution: "A 24/7 website AI assistant trained on your services, catalogues, and FAQs that answers accurately and captures qualified leads.",
    features: ["Custom brand-aligned chat widget", "Service & product Q&A", "Instant lead capture & CRM sync", "Human handover option"],
    benefits: ["Zero missed website enquiries", "Higher visitor-to-lead conversion", "Consistent, accurate brand responses"],
    howItWorks: ["Ingests your website & catalogue data", "Engages visitors with contextual answers", "Captures name, phone & requirement into CRM"],
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    problem: "High volume of WhatsApp messages leads to delayed replies, missed follow-ups, and lost orders.",
    solution: "Official WhatsApp Business automation that handles enquiries, shares product catalogues, qualifies leads, and sends reminders.",
    features: ["Automated instant replies", "Lead capture & qualification", "Product catalogue sharing", "Order status updates & follow-up reminders", "CRM integration & human agent handover"],
    benefits: ["Reply in seconds, 24/7", "Organized lead pipeline from WhatsApp", "Higher repeat engagement & faster closures"],
    howItWorks: ["Customer messages on WhatsApp", "AI qualifies need & shares catalogue/info", "Qualified lead syncs to CRM or hands over to sales"],
  },
  {
    slug: "ai-voice-agent",
    title: "AI Voice Agent",
    problem: "Inbound business calls go unanswered during peak hours or after-hours, and outbound qualification takes too much manual time.",
    solution: "Natural-sounding AI voice agents that answer calls, qualify requirements, book consultations, and log call summaries.",
    features: ["24/7 inbound call handling", "Multilingual conversational flow", "Appointment & demo scheduling", "Structured call transcript & CRM logging"],
    benefits: ["Never miss a high-intent phone enquiry", "Lower cost per qualified call", "Instant CRM call summaries"],
    howItWorks: ["Caller dials your business number", "AI Voice Agent understands intent & answers", "Books consultation slot & logs summary"],
  },
  {
    slug: "ai-sales-agent",
    title: "AI Sales Agent",
    problem: "Sales teams struggle to follow up consistently with every lead across email, WhatsApp, and web forms.",
    solution: "An intelligent sales assistant that qualifies incoming leads, recommends relevant services, and schedules demos automatically.",
    features: ["Automated lead scoring & qualification", "Personalized follow-up sequences", "Meeting & demo booking links", "CRM pipeline stage updates"],
    benefits: ["Faster speed-to-lead", "No forgotten follow-ups", "Sales reps focus on high-intent closings"],
    howItWorks: ["Receives new lead from form or chat", "Assesses budget, industry & urgency", "Nurtures lead and books consultation"],
  },
  {
    slug: "ai-customer-support-agent",
    title: "AI Customer Support Agent",
    problem: "Support teams get bogged down by repetitive status checks, policy questions, and basic troubleshooting.",
    solution: "An AI support agent that resolves routine queries instantly and escalates complex tickets with full context.",
    features: ["24/7 ticket deflection & resolution", "Order & request status lookup", "Context-preserving human escalation", "Multi-channel support"],
    benefits: ["Faster customer resolution times", "Lower support team workload", "Consistent customer experience"],
    howItWorks: ["Customer submits a support query", "AI retrieves verified policy/order data", "Resolves instantly or escalates with summary"],
  },
  {
    slug: "ai-email-assistant",
    title: "AI Email Assistant",
    problem: "Inboxes overflow with B2B enquiries, vendor emails, and export RFQs requiring slow manual drafting.",
    solution: "AI-assisted email triage, classification, and draft generation grounded in your business templates and product data.",
    features: ["Automated enquiry categorization", "Context-aware reply drafting", "Multi-timezone follow-up scheduling", "Attachment & RFQ extraction"],
    benefits: ["Hours saved daily on inbox management", "Faster RFQ & buyer responses", "Consistent professional tone"],
    howItWorks: ["Monitors incoming business inbox", "Extracts key buyer/vendor details", "Drafts or sends approved responses"],
  },
  {
    slug: "ai-document-assistant",
    title: "AI Document Assistant",
    problem: "Teams waste hours manually reading, summarizing, and extracting data from PDFs, invoices, and compliance files.",
    solution: "Automated document parsing, summarization, and structured data extraction into your spreadsheets, ERP, or CRM.",
    features: ["PDF, DOCX & scanned document parsing", "Key-field extraction (invoices, POs, specs)", "Compliance & contract summarization", "Export to JSON/CSV/CRM"],
    benefits: ["Eliminates manual data entry", "Fewer transcription errors", "Faster document turnaround"],
    howItWorks: ["Upload or forward business documents", "AI extracts structured fields & summaries", "Syncs verified data to your system"],
  },
  {
    slug: "ai-knowledge-base",
    title: "AI Knowledge Base — RAG / MCP",
    problem: "Critical company SOPs, product specs, and technical manuals are scattered across folders, slowing down employees.",
    solution: "A secure Retrieval-Augmented Generation (RAG) and MCP-ready knowledge base that answers team questions with exact source citations.",
    features: ["Private semantic search over internal docs", "Source-cited answers to prevent hallucinations", "Role-based access control", "MCP tool integration for AI workflows"],
    benefits: ["Instant answers for sales & ops teams", "Faster employee onboarding", "Centralized institutional knowledge"],
    howItWorks: ["Indexes approved PDFs, docs & wikis", "Retrieves exact relevant passages per query", "Generates cited, grounded answers"],
  },
  {
    slug: "ai-meeting-assistant",
    title: "AI Meeting Assistant",
    problem: "Important client requirements and action items get lost after sales or project meetings.",
    solution: "Automated meeting transcription, structured requirement summaries, and action-item sync to your project tracker or CRM.",
    features: ["Accurate meeting summaries", "Action-item & owner extraction", "Client requirement briefs", "CRM/task tool sync"],
    benefits: ["Zero missed follow-up commitments", "Clear alignment across teams", "Faster proposal preparation"],
    howItWorks: ["Processes meeting recording/transcript", "Extracts decisions, risks & next steps", "Pushes summary to team & CRM"],
  },
  {
    slug: "ai-recommendation-engine",
    title: "AI Recommendation Engine",
    problem: "Buyers browsing large product catalogues struggle to find the right SKU, variant, or complementary product.",
    solution: "Intelligent product and service matching that recommends relevant items based on buyer intent, specs, and browsing behavior.",
    features: ["Catalogue-aware semantic matching", "Cross-sell & upsell suggestions", "B2B spec-based filtering", "E-commerce & portal integration"],
    benefits: ["Higher average order & enquiry value", "Faster product discovery for buyers", "Better catalogue utilization"],
    howItWorks: ["Analyzes catalogue attributes & buyer query", "Ranks best-fit products or solutions", "Displays tailored recommendations in real time"],
  },
];

export const PROBLEMS_WE_SOLVE = [
  { problem: "Struggling to manage incoming leads", english: "Fragmented enquiries & lost prospects", solution: "CRM & Lead Management", href: "/services/custom-software-development" },
  { problem: "Missing timely customer follow-ups", english: "Delayed sales outreach & cold leads", solution: "AI Sales Agent", href: "/services/ai-sales-agent" },
  { problem: "Overwhelmed by WhatsApp enquiries", english: "High message volume & slow replies", solution: "WhatsApp Automation", href: "/services/whatsapp-automation" },
  { problem: "Difficulty finding verified export buyers", english: "Limited global B2B buyer visibility", solution: "Export Buyer Research", href: "/services/export-buyer-research" },
  { problem: "No professional website or catalogue", english: "Static PDFs hurting digital credibility", solution: "Website Development", href: "/services/website-development" },
  { problem: "Too much manual data entry", english: "Repetitive spreadsheets & paperwork", solution: "Workflow Automation", href: "/services/custom-software-development" },
  { problem: "Slow customer support response", english: "Repetitive tickets overloading staff", solution: "AI Customer Support", href: "/services/ai-customer-support-agent" },
  { problem: "Business documents scattered everywhere", english: "No centralized SOP or spec search", solution: "AI Knowledge Base", href: "/services/ai-knowledge-base" },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "pharma-healthcare",
    title: "Pharma & Healthcare",
    shortDesc: "Digital product catalogues, distributor lead management, automated follow-ups, and AI document & compliance support.",
    overview: "Pharmaceutical companies, third-party manufacturers, and healthcare providers need high-trust digital catalogues, fast distributor onboarding, and organized regulatory documentation.",
    challenges: [
      "Managing hundreds of formulations in static PDFs that distributors cannot search",
      "Slow response to PCD franchise, third-party manufacturing, and export enquiries",
      "Scattered COA, COPP, and regulatory product documents",
    ],
    solutions: [
      "Searchable Pharma Product Catalogue websites with instant quote requests",
      "Distributor & Franchise Lead Management CRM",
      "WhatsApp Automation for stockist/distributor updates and follow-ups",
    ],
    aiCapabilities: [
      "AI Knowledge Base (RAG) for instant product composition & document lookup",
      "AI Sales Agent for qualifying PCD/export enquiries 24/7",
    ],
    outcomes: [
      "Faster distributor & export enquiry turnaround",
      "Organized digital product portfolio for domestic and global buyers",
    ],
  },
  {
    slug: "manufacturing-industrial",
    title: "Manufacturing & Industrial",
    shortDesc: "B2B websites, RFQ automation, custom ERP/inventory workflows, and global buyer research.",
    overview: "Manufacturers and industrial suppliers require clear technical specification portals, streamlined RFQ handling, and automated B2B outreach.",
    challenges: [
      "Manual RFQ processing and delayed quotation follow-ups",
      "Disconnected production, inventory, and sales tracking",
      "Limited digital visibility for international OEM and B2B buyers",
    ],
    solutions: [
      "Industrial B2B Websites with technical spec sheets & RFQ forms",
      "Custom ERP/CRM modules and workflow automation",
      "GeM onboarding & Export Buyer Research",
    ],
    aiCapabilities: [
      "AI Document Assistant to parse technical RFQs and POs",
      "AI Email Assistant for faster B2B quotation follow-ups",
    ],
    outcomes: [
      "Reduced manual data entry across sales and operations",
      "Higher B2B enquiry-to-quote conversion",
    ],
  },
  {
    slug: "export-import",
    title: "Export & Import",
    shortDesc: "Export documentation, verified buyer research, B2B marketplace management, and multi-timezone AI follow-up.",
    overview: "Exporters and trading houses need compliance readiness, credible digital profiles, and systematic buyer discovery across target countries.",
    challenges: [
      "Time-zone delays when replying to international importers",
      "Complex export documentation (IEC, RCMC, AD Code) and buyer verification",
      "Low conversion from generic B2B marketplace listings",
    ],
    solutions: [
      "Export Buyer Research by HS code & target geography",
      "Export Registration & Documentation support",
      "International-standard corporate & catalogue websites",
    ],
    aiCapabilities: [
      "24/7 AI Sales & Email Assistant across global time zones",
      "WhatsApp Automation for international buyer communication",
    ],
    outcomes: [
      "Consistent international buyer pipeline",
      "Faster response times and stronger global buyer trust",
    ],
  },
  {
    slug: "ecommerce-d2c",
    title: "E-commerce & D2C",
    shortDesc: "High-converting storefronts, AI product recommendations, WhatsApp order updates, and automated customer support.",
    overview: "D2C brands and online retailers succeed when product discovery is effortless and post-purchase communication is instant.",
    challenges: [
      "High cart abandonment and repetitive 'Where is my order?' tickets",
      "Shoppers struggling to find the right product in large catalogues",
      "Manual handling of WhatsApp COD confirmations and support",
    ],
    solutions: [
      "Fast, mobile-first E-commerce & D2C web stores",
      "WhatsApp order status updates, reminders, and catalogue sharing",
      "CRM & inventory API integrations",
    ],
    aiCapabilities: [
      "AI Recommendation Engine for personalized product discovery",
      "AI Customer Support Agent for instant order & return queries",
    ],
    outcomes: [
      "Higher conversion rates and repeat purchases",
      "Lower support ticket load on human agents",
    ],
  },
  {
    slug: "real-estate-infrastructure",
    title: "Real Estate & Infrastructure",
    shortDesc: "Project showcase portals, 24/7 AI voice & WhatsApp lead qualification, and automated site-visit scheduling.",
    overview: "Real estate developers and infrastructure firms generate high enquiry volumes that require immediate qualification and structured follow-ups.",
    challenges: [
      "Leads cooling off when sales teams cannot answer calls or WhatsApp immediately",
      "Difficulty tracking broker, site-visit, and buyer stages",
      "Unqualified enquiries consuming sales executive bandwidth",
    ],
    solutions: [
      "Premium project & property showcase websites",
      "Lead Management CRM with site-visit & broker tracking",
      "Google Business Profile & local SEO optimization",
    ],
    aiCapabilities: [
      "AI Voice Agent & WhatsApp Automation to qualify budget/location & book site visits",
      "AI Sales Agent for automated brochure sharing and follow-ups",
    ],
    outcomes: [
      "Instant 24/7 lead engagement",
      "Higher site-visit booking rates from ad and organic traffic",
    ],
  },
  {
    slug: "education-professional-services",
    title: "Education & Professional Services",
    shortDesc: "Consultation booking systems, AI admission/client assistants, and internal RAG knowledge bases.",
    overview: "Institutes, consultancies, and professional firms rely on trust, timely counselling, and streamlined document workflows.",
    challenges: [
      "Repetitive enquiries about courses, fees, services, and eligibility",
      "Manual appointment scheduling and missed follow-up reminders",
      "Large volumes of internal guidelines, study materials, or client files",
    ],
    solutions: [
      "Conversion-focused service & institute websites with online booking",
      "Automated enquiry & counselling CRM pipelines",
      "Custom portals for students, clients, or partners",
    ],
    aiCapabilities: [
      "AI Chatbot & Voice Agent for 24/7 counselling and booking",
      "AI Knowledge Base (RAG) & Meeting Assistant for staff",
    ],
    outcomes: [
      "Faster student/client onboarding",
      "Reduced administrative overhead for counsellors and consultants",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Inquiry & Consultation",
    desc: "Deep-dive discovery to understand your business requirements, operational bottlenecks, and growth objectives.",
  },
  {
    step: "02",
    title: "Solution Planning",
    desc: "Define the optimal technology stack, AI architecture, budget, and milestone-driven implementation roadmap.",
  },
  {
    step: "03",
    title: "Design & Prototyping",
    desc: "Craft a clean, brand-aligned UI/UX design and interactive prototype before full-scale engineering.",
  },
  {
    step: "04",
    title: "Development & Integration",
    desc: "Build your custom software, website, AI agents, and CRM/WhatsApp/API integrations with production-grade code.",
  },
  {
    step: "05",
    title: "Testing & Quality Assurance",
    desc: "Conduct rigorous functional, responsive, AI-accuracy, and security testing prior to launch.",
  },
  {
    step: "06",
    title: "Deployment & Go Live",
    desc: "Deploy the solution smoothly into your live business environment with team onboarding and training.",
  },
  {
    step: "07",
    title: "Ongoing Support & Growth",
    desc: "Provide continuous monitoring, maintenance, performance optimization, and future AI capability upgrades.",
  },
];

export const WHY_VELMORA = [
  { title: "Business-Focused Technology", desc: "Solutions designed around revenue, lead generation, and operational ROI — not tech for tech's sake." },
  { title: "Customized Implementation", desc: "Every website, CRM workflow, and AI agent is tailored to your exact business process." },
  { title: "End-to-End Execution", desc: "From business registration and web presence to AI automation and custom software under one roof." },
  { title: "AI-Powered Automation", desc: "Practical AI chatbots, WhatsApp flows, voice agents, and RAG knowledge bases built for reliability." },
  { title: "Industry-Specific Expertise", desc: "Dedicated playbooks for Pharma, Manufacturing, Export-Import, D2C, Real Estate, and Services." },
  { title: "Scalable Architecture", desc: "Modern Next.js, TypeScript, and API-first systems ready to connect with Syntrixa360 and future tools." },
  { title: "Ongoing Technical Support", desc: "Post-launch monitoring, updates, and dedicated assistance so your systems never stall." },
  { title: "Long-Term Partnership", desc: "We grow alongside your business as your digital transformation and AI partner." },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "pharma-catalogue-portal",
    title: "Pharma & Healthcare Digital Product Catalogue",
    category: "Website & Digital Solutions",
    statusLabel: "Demo Concept",
    summary: "Interactive formulation catalogue replacing static PDFs with instant category filtering, composition search, and direct distributor/export quote requests.",
    capabilities: ["Searchable SKU & composition directory", "Instant WhatsApp & email quote capture", "SEO-ready product pages"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "CRM Webhook"],
  },
  {
    id: "ai-whatsapp-lead-engine",
    title: "AI WhatsApp Automation & Lead Qualification Flow",
    category: "AI Solutions & Intelligent Agents",
    statusLabel: "Architecture Showcase",
    summary: "24/7 WhatsApp Business workflow that greets prospects, shares digital catalogues, qualifies requirements, and routes hot leads to sales executives.",
    capabilities: ["Automated catalogue sharing", "Multi-step lead qualification", "Human handover with full chat context"],
    techStack: ["WhatsApp Business API", "AI Agent", "Syntrixa360-Ready CRM"],
  },
  {
    id: "b2b-crm-dashboard",
    title: "B2B Lead & Export Pipeline CRM Dashboard",
    category: "Business Automation & Custom Software",
    statusLabel: "Pilot Blueprint",
    summary: "Unified lead-to-conversion workspace tracking web enquiries, WhatsApp chats, export buyer outreach, and follow-up reminders in real time.",
    capabilities: ["AI lead qualification scoring", "Sales executive assignment", "Automated follow-up tracking"],
    techStack: ["Next.js", "PostgreSQL / Supabase", "REST API"],
  },
  {
    id: "rag-knowledge-assistant",
    title: "Enterprise AI Knowledge Base (RAG / MCP)",
    category: "AI Solutions & Intelligent Agents",
    statusLabel: "Demo Concept",
    summary: "Private internal assistant indexing company SOPs, compliance records, and product manuals to deliver instant, source-cited answers for teams.",
    capabilities: ["Semantic document search", "Source-cited responses", "Role-based access controls"],
    techStack: ["RAG Pipeline", "MCP Integration", "Vector Search"],
  },
  {
    id: "d2c-ecommerce-platform",
    title: "D2C E-Commerce Storefront with AI Recommendations",
    category: "Website & Digital Solutions",
    statusLabel: "Demo Concept",
    summary: "High-speed online storefront paired with AI product recommendations and automated WhatsApp order status notifications.",
    capabilities: ["Smart product matching", "Mobile-first checkout", "Automated order alerts"],
    techStack: ["Next.js", "Tailwind CSS", "AI Recommendation Engine"],
  },
  {
    id: "export-buyer-workflow",
    title: "Export Buyer Research & Multi-Timezone Outreach System",
    category: "Export & B2B Growth Solutions",
    statusLabel: "Pilot Blueprint",
    summary: "Structured HS-code buyer intelligence paired with AI email drafting to engage international importers across time zones.",
    capabilities: ["Target-country importer mapping", "B2B marketplace alignment", "Automated RFQ follow-ups"],
    techStack: ["Trade Intelligence", "AI Email Assistant", "CRM Sync"],
  },
];

export const FAQS = [
  {
    q: "What is AI automation and how does it help my business?",
    a: "AI automation streamlines repetitive operational tasks — such as answering customer enquiries, qualifying leads, sending follow-ups, and extracting document data — using intelligent software. It saves significant team hours while ensuring zero business leads are missed.",
  },
  {
    q: "How does an AI chatbot drive real business results?",
    a: "Velmora's AI chatbot operates 24/7 across your website and WhatsApp. It answers product and service questions instantly, shares digital catalogues, qualifies buyer intent, and routes high-priority leads directly into your CRM or sales team.",
  },
  {
    q: "How long does it take to build a custom business website?",
    a: "A focused corporate or digital product-catalogue website typically takes 2 to 4 weeks. Projects involving custom CRM/ERP software or multi-agent AI integrations generally take 4 to 8 weeks depending on scope.",
  },
  {
    q: "Does Velmora develop fully customized software?",
    a: "Yes. Velmora engineers bespoke CRM pipelines, ERP modules, distributor portals, workflow automation tools, and REST/webhook API integrations tailored to your exact business processes.",
  },
  {
    q: "Can AI solutions integrate with our existing CRM?",
    a: "Yes. Our AI chatbots, WhatsApp automation, voice agents, and web enquiry forms connect seamlessly via APIs and webhooks to your existing CRM as well as Syntrixa360.",
  },
  {
    q: "How does Velmora's Export Buyer Research work?",
    a: "We analyze your product category, HS codes, certifications, and target geographies to identify verified importers, distributors, and B2B marketplace opportunities, pairing them with an export-ready digital catalogue and automated outreach.",
  },
  {
    q: "Do you provide ongoing technical support after deployment?",
    a: "Yes. The final stage of our 7-step delivery process is Ongoing Support & Growth, covering continuous monitoring, maintenance, security updates, and future AI enhancements.",
  },
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "why-every-b2b-company-needs-whatsapp-ai-automation",
    title: "Why Every B2B & Export Business Needs WhatsApp AI Automation in 2026",
    category: "AI Automation",
    readTime: "4 min read",
    date: "December 2026",
    excerpt: "Learn how instant WhatsApp catalogue sharing, lead qualification, and CRM sync prevent high-intent B2B enquiries from going cold.",
    content: [
      "In B2B, manufacturing, and pharma distribution, buyers rarely wait 24 hours for an email reply. Most initial enquiries now arrive on WhatsApp.",
      "Without automation, sales teams spend hours sending the same PDF catalogues, answering basic MOQ questions, and manually copying phone numbers into spreadsheets.",
      "Velmora's WhatsApp Automation replies in seconds, shares structured product information, qualifies buyer intent, and syncs every lead directly into your CRM with seamless human handover when needed.",
    ],
  },
  {
    slug: "converting-static-pdf-catalogues-into-lead-engines",
    title: "From Static PDF Catalogues to Searchable Digital Lead Engines",
    category: "Digital Transformation",
    readTime: "5 min read",
    date: "December 2026",
    excerpt: "Why replacing heavy PDF brochures with SEO-friendly, searchable web catalogues boosts Google visibility and buyer trust.",
    content: [
      "A 15-page PDF brochure works well in person, but on mobile or Google Search, static PDFs create friction for new buyers.",
      "By turning your catalogue into dedicated service, product, and industry pages, search engines can index every offering while buyers can filter specs and request quotes in one click.",
    ],
  },
  {
    slug: "rag-and-mcp-knowledge-bases-for-growing-teams",
    title: "How AI Knowledge Bases (RAG / MCP) Eliminate Scattered Business Documents",
    category: "Enterprise AI",
    readTime: "4 min read",
    date: "December 2026",
    excerpt: "Centralize SOPs, compliance certificates, and technical specs into a private AI assistant that answers with verified citations.",
    content: [
      "Growing teams lose hours every week searching through WhatsApp forwards, Google Drive folders, and email attachments for the latest price list or compliance certificate.",
      "A Retrieval-Augmented Generation (RAG) and MCP-enabled knowledge base indexes your approved company documents and gives your staff instant, source-cited answers.",
    ],
  },
];
