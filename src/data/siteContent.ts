import heroBriefingImg from '../assets/images/hero_executive_briefing_1796212267712.jpg';
import researchMethodsImg from '../assets/images/research_methodology_editorial_1796212267518.jpg';
import aboutStudioImg from '../assets/images/about_clarity_studio_1796212268602.jpg';

export type PageId = 'home' | 'services' | 'how-it-works' | 'about' | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  companyName: 'RSA Growth Hub',
  shortName: 'RSA',
  tagline: 'Your customers hold the clues to your next stage of growth.',
  supportingStatement:
    "We help businesses uncover what they're missing by listening to the people who matter most: their customers.",
  brandPromise: 'Listen. Understand. Improve.',
  regions: 'United States & United Kingdom',
  // Update this placeholder email when connecting a custom domain inbox
  contactEmail: 'hello@rsagrowthhub.com',
  responseExpectation: 'Within one business day (US & UK timezones)',
};

export const VISUAL_ASSETS = {
  heroBriefing: heroBriefingImg,
  researchMethods: researchMethodsImg,
  aboutStudio: aboutStudioImg,
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'RSA Growth Hub — Independent Customer Experience Research & Insights',
    description:
      'Discover why customers leave, what they really think and where your business can improve with independent Voice of Customer research.',
  },
  {
    id: 'services',
    label: 'Services',
    title: 'Services — RSA Growth Hub',
    description:
      'Customer Experience Investigation, Customer Insights & Opportunity Research, and Ongoing Voice of Customer Programmes.',
  },
  {
    id: 'how-it-works',
    label: 'How It Works',
    title: 'How It Works — RSA Growth Hub',
    description:
      'Our five-step customer research methodology from discovery and listening to evidence-based management recommendations.',
  },
  {
    id: 'about',
    label: 'About',
    title: 'About RSA Growth Hub — Independent Customer Research Partner',
    description:
      'Better businesses begin with better understanding. Learn about RSA Growth Hub’s mission as an independent research partner.',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Contact — Schedule a Discovery Call | RSA Growth Hub',
    description:
      'Request a consultation with RSA Growth Hub to uncover what your customers are really experiencing.',
  },
];

export interface ProblemCard {
  number: string;
  title: string;
  description: string;
  reflectionQuestion: string;
}

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    number: '01',
    title: 'Losing Customers Without Knowing Why',
    description:
      'Customers quietly stop purchasing or using services without explaining their reasons.',
    reflectionQuestion: 'When a repeat client leaves, do you hear the true reason or only a polite excuse?',
  },
  {
    number: '02',
    title: 'Overlooking Customer Frustrations',
    description:
      'Customers experience problems that never reach management.',
    reflectionQuestion: 'Which everyday friction points are your team normalizing that customers quietly resent?',
  },
  {
    number: '03',
    title: 'Making Decisions Based on Assumptions',
    description:
      'Management may believe it understands customers without having sufficient evidence.',
    reflectionQuestion: 'Are key service or product priorities backed by direct customer evidence or internal opinion?',
  },
  {
    number: '04',
    title: 'Missing Opportunities for Improvement',
    description:
      'Unmet customer needs and recurring feedback can reveal opportunities to improve products, services and experiences.',
    reflectionQuestion: 'What value are existing customers asking for that your current roadmap overlooks?',
  },
];

export interface HelpStep {
  number: string;
  verb: string;
  description: string;
}

export const HOW_RSA_HELPS_STEPS: HelpStep[] = [
  {
    number: '01',
    verb: 'Listen',
    description:
      'We collect feedback through structured surveys and meaningful customer conversations.',
  },
  {
    number: '02',
    verb: 'Understand',
    description:
      'We identify recurring frustrations, expectations, satisfaction drivers and unmet needs.',
  },
  {
    number: '03',
    verb: 'Uncover',
    description:
      'We highlight problems, patterns and opportunities that management may be overlooking.',
  },
  {
    number: '04',
    verb: 'Recommend',
    description:
      'We deliver practical recommendations to help businesses prioritize improvements.',
  },
];

export interface ServiceDetail {
  id: string;
  code: string;
  title: string;
  shortSummary: string;
  engagementType: string;
  problemAddressed: string;
  whatWeInvestigate: string[];
  howConducted: string[];
  clientReceives: string[];
  decisionsSupported: string[];
  idealClients: string[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'cx-investigation',
    code: 'A',
    title: 'Customer Experience Investigation',
    shortSummary:
      'Understand why customers are dissatisfied, why they leave and what is affecting their experience.',
    engagementType: 'One-Time Focused Investigation',
    problemAddressed:
      'Businesses often notice rising churn, stalled repeat purchases, or declining referral rates without clear visibility into what changed in the customer experience. Internal teams rarely receive candid criticism directly from departing or dissatisfied buyers.',
    whatWeInvestigate: [
      'Root causes of customer dissatisfaction and silent attrition',
      'Gaps between what was promised during sales and delivered in service',
      'Operational, communication, or onboarding friction across touchpoints',
      'Unreported complaints that never reach senior management',
    ],
    howConducted: [
      'Confidential lost-customer and current-customer telephone interviews',
      'Targeted customer satisfaction and effort diagnostic surveys',
      'Structured coding of open-ended feedback and complaint themes',
      'Touchpoint review across onboarding, delivery, billing, and support',
    ],
    clientReceives: [
      'Executive synthesis report interpreting root causes rather than raw data tables',
      'Prioritized register of friction points ranked by customer impact',
      'Verbatim thematic evidence (anonymized to protect respondent candor)',
      'Practical management recommendations and a leadership briefing session',
    ],
    decisionsSupported: [
      'Fixing retention bottlenecks before scaling acquisition spend',
      'Redesigning onboarding, communication cadences, or service handoffs',
      'Reallocating operational resources toward issues that drive churn',
    ],
    idealClients: [
      'Subscription businesses experiencing unexplained cancellations',
      'Service providers noticing lower repeat engagement',
      'E-commerce and hospitality operators investigating uneven reviews',
    ],
  },
  {
    id: 'insights-opportunity',
    code: 'B',
    title: 'Customer Insights & Opportunity Research',
    shortSummary:
      'Discover unmet needs, customer expectations, purchasing motivations and opportunities for improvement.',
    engagementType: 'One-Time Strategic Research Project',
    problemAddressed:
      'Leadership teams planning new service tiers, pricing adjustments, or market expansion frequently rely on internal intuition or isolated sales anecdotes rather than systematic evidence from actual buyers.',
    whatWeInvestigate: [
      'Why best-fit customers choose your organization over alternatives',
      'Unmet expectations, underserved workflows, and emerging buyer needs',
      'Perceived value relative to pricing, packaging, and service scope',
      'Signals for product refinement, cross-sell relevance, or market positioning',
    ],
    howConducted: [
      'In-depth qualitative discovery interviews with key customer segments',
      'Structured online buyer and user expectation surveys',
      'Customer journey research from initial evaluation through renewal',
      'Comparative perception analysis across distinct client cohorts',
    ],
    clientReceives: [
      'Structured Buyer & Customer Insights Dossier with clear narrative interpretation',
      'Opportunity map detailing unmet needs and high-value improvement areas',
      'Messaging and value-proposition clarity notes rooted in customer language',
      'Actionable decision brief for founders, product owners, and commercial leads',
    ],
    decisionsSupported: [
      'Prioritizing service enhancements or product roadmap investments',
      'Refining positioning, onboarding promises, and pricing structure',
      'Identifying which customer segments deliver the strongest alignment',
    ],
    idealClients: [
      'Growing SMEs preparing for a new service launch or market push',
      'B2B service firms wanting sharper alignment with client expectations',
      'Organizations entering US or UK regional expansion',
    ],
  },
  {
    id: 'ongoing-voc',
    code: 'C',
    title: 'Ongoing Voice of Customer Programme',
    shortSummary:
      'Continuously collect and analyze customer feedback, track emerging issues and provide regular management insights.',
    engagementType: 'Ongoing Monthly Programme',
    problemAddressed:
      'One-off annual surveys go stale quickly. As teams grow, pricing shifts, or new staff join, customer sentiment changes—yet leadership often spots emerging issues only after revenue or reputation has been affected.',
    whatWeInvestigate: [
      'Post-milestone satisfaction and effort across key customer touchpoints',
      'Early warning signals of emerging friction before churn accelerates',
      'Longitudinal shifts in CSAT, NPS, and Customer Effort Score (CES)',
      'Whether operational improvements implemented by management are working',
    ],
    howConducted: [
      'Automated and pulse online surveys triggered at meaningful journey stages',
      'Monthly qualitative follow-up conversations for deeper context',
      'Continuous open-ended response coding and theme tracking',
      'Ongoing satisfaction trend tracking benchmarked against your own baseline',
    ],
    clientReceives: [
      'Monthly or quarterly Management Insights Briefing with clear interpretation',
      'Trend analysis separating structural patterns from isolated noise',
      'Early-alert escalation summaries for systemic service breakdowns',
      'Regular leadership review calls to translate feedback into operational action',
    ],
    decisionsSupported: [
      'Tracking whether operational changes measurably improve customer sentiment',
      'Maintaining service consistency across growing teams or multiple locations',
      'Grounding quarterly management reviews in continuous customer evidence',
    ],
    idealClients: [
      'Multi-site hospitality and service businesses',
      'Recurring-revenue and subscription companies focused on net retention',
      'Customer-centric SMEs wanting an independent, steady pulse on quality',
    ],
  },
];

export const RESEARCH_METHODS = [
  {
    title: 'Customer Satisfaction Surveys',
    description:
      'Focused, low-fatigue questionnaires designed to measure satisfaction across specific interactions and overall relationship health.',
  },
  {
    title: 'Telephone Interviews',
    description:
      'Structured one-to-one conversations conducted independently so customers feel comfortable sharing nuanced, candid perspective.',
  },
  {
    title: 'Online Surveys',
    description:
      'Cleanly structured digital questionnaires tailored to capture both quantitative benchmarks and thoughtful written feedback.',
  },
  {
    title: 'Customer Feedback Analysis',
    description:
      'Systematic review of existing support tickets, email threads, reviews, and survey logs to extract recurring themes.',
  },
  {
    title: 'Open-Ended Response Analysis',
    description:
      'Human-led thematic coding of written responses to uncover the underlying "why" behind scores and ratings.',
  },
  {
    title: 'Customer Journey Research',
    description:
      'End-to-end mapping of how customers evaluate, onboard, use, and renew—pinpointing exactly where confidence drops.',
  },
  {
    title: 'Lost-Customer Interviews',
    description:
      'Respectful, non-sales exit conversations that uncover the real reasons former clients decided to walk away.',
  },
  {
    title: 'Satisfaction Trend Tracking',
    description:
      'Consistent longitudinal tracking of CSAT, NPS, and Customer Effort Score (CES) to monitor progress over time.',
  },
];

export const MEASUREMENT_FRAMEWORKS = [
  {
    metric: 'CSAT',
    fullName: 'Customer Satisfaction Score',
    purpose: 'Evaluates satisfaction at specific moments—such as onboarding completion, delivery, or support resolution.',
  },
  {
    metric: 'NPS',
    fullName: 'Net Promoter Score',
    purpose: 'Gauges overall relationship loyalty and willingness to recommend, paired always with qualitative follow-up.',
  },
  {
    metric: 'CES',
    fullName: 'Customer Effort Score',
    purpose: 'Measures how easy or difficult customers find resolving an issue, completing an order, or working with your team.',
  },
];

export const WHY_RSA_POINTS = [
  {
    title: 'Independent Customer Feedback Collection',
    description:
      'Customers share more candidly with an independent third-party researcher than with the team selling to or servicing them.',
  },
  {
    title: 'Structured Research Methodology',
    description:
      'Every question and interview prompt is intentionally designed to answer specific management decisions without survey fatigue.',
  },
  {
    title: 'Direct Customer Conversations',
    description:
      'Numbers show what is happening; direct human conversations explain why it is happening and what matters most to the buyer.',
  },
  {
    title: 'Evidence-Based Analysis',
    description:
      'We separate isolated anecdotes from genuine recurring patterns across segments, touchpoints, and customer tenure.',
  },
  {
    title: 'Actionable Management Recommendations',
    description:
      'You never receive a raw spreadsheet dump. Every deliverable translates findings into clear, prioritized next steps.',
  },
  {
    title: 'Flexible One-Time & Ongoing Engagements',
    description:
      'Start with a focused diagnostic project or establish a continuous monthly Voice of Customer cadence as your needs evolve.',
  },
];

export const FIVE_STEP_PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    summary:
      'Understand the business, its objectives and the questions management needs answered.',
    detail:
      'We begin with a structured leadership briefing to clarify what decisions lie ahead, where blind spots may exist, and which customer segments matter most.',
    output: 'Agreed research scope & key management questions',
  },
  {
    step: '02',
    title: 'Research Design',
    summary:
      'Develop appropriate survey questions, interview guides and research methodology.',
    detail:
      'Rather than using generic templates, we craft tailored questionnaires and conversation guides designed to respect your customers’ time and elicit honest detail.',
    output: 'Approved survey instruments & interview framework',
  },
  {
    step: '03',
    title: 'Customer Listening',
    summary:
      'Conduct approved customer surveys and conversations.',
    detail:
      'Acting as an independent, respectful extension of your commitment to quality, we gather quantitative ratings alongside candid qualitative conversations.',
    output: 'Verified responses & structured interview notes',
  },
  {
    step: '04',
    title: 'Analysis',
    summary:
      'Identify patterns, recurring issues, customer expectations and opportunities.',
    detail:
      'We cross-reference quantitative metrics with coded open-ended responses and journey stages to isolate root causes and recurring opportunities.',
    output: 'Thematic pattern matrix & root-cause synthesis',
  },
  {
    step: '05',
    title: 'Insights & Recommendations',
    summary:
      'Deliver a structured report and discuss actionable findings with management.',
    detail:
      'You receive a clear executive report paired with a live leadership discussion focused on practical prioritization and implementation.',
    output: 'Executive report & prioritized action roadmap',
  },
];

// Clearly illustrative demonstration data for the How It Works Sample Report Preview.
// Not real client data.
export const SAMPLE_REPORT_ILLUSTRATION = {
  disclaimer:
    'Illustrative Demonstration Only — Sample report structure and placeholder figures created to show how findings are presented. Not real client data.',
  scenarioTitle: 'Sample Scenario: Mid-Market B2B Subscription & Service Provider',
  methodologyNote: 'Illustrative mix: Structured online survey + 15 confidential telephone interviews',
  themes: [
    {
      theme: 'Post-Sale Onboarding Clarity',
      frequencyLabel: 'High frequency in Months 1–2',
      sharePercent: 38,
      sentiment: 'Friction',
      summary:
        'Illustrative finding: New clients report strong confidence during the sales process, followed by uncertainty around kickoff timelines and required setup steps.',
    },
    {
      theme: 'Proactive Status Communication',
      frequencyLabel: 'Consistent across account tiers',
      sharePercent: 27,
      sentiment: 'Mixed',
      summary:
        'Illustrative finding: Customers praise responsiveness when they reach out, yet feel left guessing during longer delivery windows without scheduled updates.',
    },
    {
      theme: 'Invoice & Scope Transparency',
      frequencyLabel: 'Concentrated in renewals',
      sharePercent: 19,
      sentiment: 'Friction',
      summary:
        'Illustrative finding: Out-of-scope charges cause unexpected frustration at renewal time when boundary expectations were not documented early.',
    },
    {
      theme: 'Specialist Expertise & Problem Solving',
      frequencyLabel: 'Primary retention driver',
      sharePercent: 16,
      sentiment: 'Strength',
      summary:
        'Illustrative finding: Once engaged with senior specialists, clients express high trust—representing an under-leveraged strength in retention messaging.',
    },
  ],
  journeyStages: [
    {
      stage: 'Evaluation & Sales',
      illustrativeScore: '4.6 / 5.0',
      metricType: 'Sample CSAT',
      observation: 'Clear responsiveness and tailored proposals build strong initial confidence.',
      status: 'Strong',
    },
    {
      stage: 'Onboarding & Handoff',
      illustrativeScore: '3.1 / 5.0',
      metricType: 'Sample CES',
      observation: 'Clients must repeat context shared during sales; timeline ownership feels unclear.',
      status: 'Attention Needed',
    },
    {
      stage: 'Ongoing Delivery',
      illustrativeScore: '4.1 / 5.0',
      metricType: 'Sample CSAT',
      observation: 'Work quality is valued, though proactive milestone updates are inconsistent.',
      status: 'Moderate',
    },
    {
      stage: 'Support & Issue Resolution',
      illustrativeScore: '4.4 / 5.0',
      metricType: 'Sample CSAT',
      observation: 'Helpful resolutions once reached; initial routing takes extra follow-up.',
      status: 'Strong',
    },
    {
      stage: 'Renewal & Expansion',
      illustrativeScore: '3.5 / 5.0',
      metricType: 'Sample CES',
      observation: 'Value summary prior to renewal is missing, turning renewals into price reviews.',
      status: 'Attention Needed',
    },
  ],
  recommendations: [
    {
      priority: 'Priority 01',
      horizon: 'Immediate (Days 1–30)',
      recommendation: 'Standardize the Sales-to-Delivery Handoff Brief',
      rationale:
        'Eliminate repetitive customer questioning in Week 1 by capturing goals, scope boundaries, and kickoff dates in a shared client-facing summary.',
      expectedDecisionImpact: 'Reduces early onboarding friction and sets clear expectations.',
    },
    {
      priority: 'Priority 02',
      horizon: 'Near-Term (Days 31–60)',
      recommendation: 'Introduce Bi-Weekly Proactive Milestone Summaries',
      rationale:
        'Replace ad-hoc status emails with a predictable cadence so clients never have to chase progress updates.',
      expectedDecisionImpact: 'Lowers inbound status inquiries and strengthens perceived reliability.',
    },
    {
      priority: 'Priority 03',
      horizon: 'Medium-Term (Days 61–90)',
      recommendation: 'Institute a Pre-Renewal Value & Scope Review',
      rationale:
        'Document delivered outcomes 45 days before renewal so leadership conversations center on business value rather than invoice line items.',
      expectedDecisionImpact: 'Supports healthier retention conversations and identifies expansion fit.',
    },
  ],
};

export const INDUSTRY_OPTIONS = [
  'Service Provider',
  'E-Commerce & Retail',
  'Hospitality & Leisure',
  'Subscription / SaaS',
  'Professional & B2B Services',
  'Healthcare & Wellness',
  'Other',
];

export const INQUIRY_STARTERS = [
  'Understand why repeat customers have recently stopped buying or renewing',
  'Identify friction points across our onboarding or customer support journey',
  'Gather independent customer input before refining our pricing or service offering',
  'Establish an ongoing monthly Voice of Customer insights programme',
];
