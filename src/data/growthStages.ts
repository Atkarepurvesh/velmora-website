export interface GrowthStage {
  stage: string;
  title: string;
  slug: string;
  headline: string;
  howItBuildsBusiness: string;
  beforeVelmora: string;
  withVelmora: string;
  keyDeliverables: string[];
  outcomeBadge: string;
}

export const GROWTH_STAGES: GrowthStage[] = [
  {
    stage: "Stage 01",
    title: "Business Registration & Compliance",
    slug: "business-registration-compliance",
    headline: "Build a Legal, Tender-Ready & Export-Compliant Foundation",
    howItBuildsBusiness:
      "Without proper registrations (MCA, DSC, GeM, Startup India, IEC/AD Code), businesses cannot participate in institutional B2B contracts, government tenders, or international trade. Velmora establishes a compliant, contract-ready legal foundation from day one.",
    beforeVelmora: "Delayed approvals, missing export codes, and rejected tender or marketplace applications.",
    withVelmora: "Verified company incorporation, GeM onboarding, Startup India, and export documentation in one organized hub.",
    keyDeliverables: ["Company Incorporation & MCA", "IEC, AD Code & Export Docs", "GeM Seller Onboarding", "Startup India & DSC"],
    outcomeBadge: "Contract & Export Ready",
  },
  {
    stage: "Stage 02",
    title: "Website & Digital Solutions",
    slug: "website-development",
    headline: "Turn Your Brand & PDF Catalogue into a 24/7 Lead Engine",
    howItBuildsBusiness:
      "When a prospective client or international buyer searches your company on Google, your website is your primary credibility signal. Velmora transforms static brochures into fast, SEO-optimized, enquiry-generating web experiences.",
    beforeVelmora: "Heavy PDFs shared manually on WhatsApp, weak Google visibility, and lost buyer trust.",
    withVelmora: "High-speed corporate website, searchable product catalogue, Google Business Profile, and instant quote forms.",
    keyDeliverables: ["Custom Next.js Website", "Interactive Digital Catalogue", "E-commerce Storefront", "Google Business & SEO"],
    outcomeBadge: "24/7 Digital Credibility",
  },
  {
    stage: "Stage 03",
    title: "AI Solutions & Intelligent Agents",
    slug: "ai-solutions-intelligent-agents",
    headline: "Capture, Qualify & Support Every Lead Automatically 24/7",
    howItBuildsBusiness:
      "Over 60% of inbound leads go cold due to slow response times. Velmora's 10 specialized AI Agents (WhatsApp Automation, AI Voice Agent, Sales Agent, RAG Knowledge Base) respond within seconds, share catalogues, and qualify high-intent prospects.",
    beforeVelmora: "Missed WhatsApp messages, unanswered after-hours calls, and repetitive manual Q&A.",
    withVelmora: "Instant 24/7 AI responses across Web, WhatsApp, and Voice with automated demo booking and human handover.",
    keyDeliverables: ["WhatsApp Automation", "AI Chatbot & Voice Agent", "AI Sales & Support Agents", "RAG / MCP Knowledge Base"],
    outcomeBadge: "Zero Missed Enquiries",
  },
  {
    stage: "Stage 04",
    title: "Business Automation & Custom Software",
    slug: "custom-software-development",
    headline: "Eliminate Manual Spreadsheets with Custom CRM, ERP & Workflows",
    howItBuildsBusiness:
      "As lead and order volumes scale, disconnected spreadsheets slow down execution. Velmora engineers custom CRM/ERP modules, API integrations, and Syntrixa360-ready pipelines so your team focuses on closing revenue.",
    beforeVelmora: "Scattered Excel sheets, forgotten follow-ups, and disconnected billing and inventory tools.",
    withVelmora: "Unified CRM and workflow automation connecting leads, quotations, orders, and team tasks.",
    keyDeliverables: ["Custom CRM & Lead Pipeline", "ERP & Inventory Modules", "API & Webhook Integrations", "Role-Based Admin Dashboards"],
    outcomeBadge: "Streamlined Operations",
  },
  {
    stage: "Stage 05",
    title: "Export & B2B Growth Solutions",
    slug: "export-buyer-research",
    headline: "Discover Verified Global Buyers & Scale International Revenue",
    howItBuildsBusiness:
      "International B2B trade is one of the highest-leverage growth channels. Velmora combines HS-code buyer intelligence, B2B marketplace optimization, and multi-timezone AI outreach to connect you with verified global importers.",
    beforeVelmora: "Relying solely on referrals or trade fairs with low-converting marketplace profiles.",
    withVelmora: "Targeted importer shortlists, optimized B2B profiles, and 24/7 automated international follow-ups.",
    keyDeliverables: ["HS-Code Buyer Research", "B2B Marketplace Management", "Multi-Timezone AI Email", "Export Spec Portals"],
    outcomeBadge: "Global B2B Expansion",
  },
];
