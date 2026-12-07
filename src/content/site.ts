/**
 * All homepage copy, links and media in one place.
 *
 * Media provenance
 * - OFFICE: NewAgeSys's own office stills, currently served from newagesyssolutions.com.
 * - CLIENT_LOGOS: client marks already published on the current NewAgeSys site.
 * - Unsplash photos (case studies) are used under the Unsplash License; credit kept in `credit`.
 * Move every remote file into /public before launch.
 */

const WP = "https://newagesyssolutions.com/wp-content/uploads";
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const OFFICE = Array.from({ length: 10 }, (_, i) => `${WP}/2020/11/${i + 1}.png`);

export const LINKS = {
  about: "https://newagesyssolutions.com/life-newagesys/",
  careers: "https://newagesyssolutions.com/careers-newagesys/",
  blog: "https://newagesyssolutions.com/blog/",
  contact: "https://newagesyssolutions.com/contact-us/",
  gallery: "https://newagesyssolutions.com/gallery/",
  glassdoor: "https://newagesyssolutions.com/reviews-glassdoor/",
  aiService: "https://newagesysit.com/",
  caseStudies: "https://newagesysit.com/",
};

export const NAV = [
  { label: "About", href: "#about" },
  // The hero companies strip was removed in Figma; What We Do covers each company.
  { label: "Companies", href: "#services" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "AI", href: "#ai" },
  { label: "Careers", href: "#life" },
  { label: "Insights", href: "#insights" },
];

/* 1 ─ Hero ─────────────────────────────────────────────────── */
export const HERO = {
  kicker: "NewAgeSys Solutions · Since 1994",
  title: ["Solving tomorrow’s", "problems,", "today."],
  accentWord: "today.",
  lede: "For over 30 years, NewAgeSys has empowered Fortune 1000 companies with the right people, technology, and business solutions.",
  video: "/noid-2.mp4",
};

export const DIVISIONS = [
  {
    name: "NewAgeSys",
    focus: "Recruiting & IT Staffing",
    href: "https://www.newagesys.com/",
    domain: "newagesys.com",
  },
  {
    name: "NewAgeSysIT",
    focus: "Software, Apps & AI",
    href: "https://newagesysit.com/",
    domain: "newagesysit.com",
  },
  {
    name: "NewAge Clinical",
    focus: "Clinical Staffing & Data",
    href: "https://newageclinical.com/",
    domain: "newageclinical.com",
  },
  {
    name: "NewAge Systems",
    focus: "Government Facility Services",
    href: "https://www.newagesystems.com/",
    domain: "newagesystems.com",
  },
];

/* 2 ─ Recognition ──────────────────────────────────────────── */
// Official marks, sized as in the design (width × height in px at desktop).
export const AWARDS: { name: string; note: string; logo: { src: string; w: number; h: number } }[] = [
  { name: "Deloitte Technology Fast 500", note: "Recognized for technology growth and innovation.", logo: { src: "/awards/deloitte.svg", w: 102, h: 30 } },
  { name: "Inc. 5000", note: "America’s fastest-growing private companies", logo: { src: "/awards/inc-5000.svg", w: 70, h: 48 } },
  { name: "USPAACC", note: "Fast 100 Asian American Businesses", logo: { src: "/awards/uspaacc.svg", w: 152, h: 24 } },
  { name: "NJBIZ", note: "Top Private Companies in New Jersey", logo: { src: "/awards/njbiz.svg", w: 78, h: 28 } },
];

/* 3 ─ Services ─────────────────────────────────────────────── */
export const SERVICES = [
  {
    title: "Recruiting Solutions",
    icon: "users",
    body: "IT, ERP, scientific and clinical professionals, sourced and screened by recruiters who understand the role, deployed fast and supported for the length of the engagement.",
    tags: ["IT Staffing", "ERP & SAP", "Scientific / Clinical", "RPO"],
    cta: "Explore recruiting",
    href: "https://www.newagesys.com/",
    image: OFFICE[4],
    office: true,
  },
  {
    title: "Mobile & Web App Development",
    icon: "phoneApp",
    body: "Product strategy, UX and engineering for iOS, Android, web and SaaS platforms. Built by a dedicated offshore team in Kochi, managed from New Jersey.",
    tags: ["iOS & Android", "Web Apps", "SaaS", "Offshore Teams"],
    cta: "Explore app development",
    href: "https://newagesysit.com/",
    image: unsplash("photo-1551721434-8b94ddff0e6d"),
    office: false,
  },
  {
    title: "Clinical Data Services",
    icon: "testTube",
    body: "Collecting, validating and preparing clinical-trial data for statistical analysis, with the specialist staff that pharma, biotech and device sponsors rely on.",
    tags: ["Data Management", "Validation", "Bioinformatics", "Clinical Staffing"],
    cta: "Explore clinical services",
    href: "https://newageclinical.com/",
    image: unsplash("photo-1581093577421-f561a654a353"),
    office: false,
  },
  {
    title: "Government Facility Services",
    icon: "shield",
    body: "Cleared and non-cleared personnel for federal, state and local facilities: security monitoring, engineering, cybersecurity, data-center and facility maintenance.",
    tags: ["TS/SCI Cleared", "Security Monitors", "Engineering", "Facility Support"],
    cta: "Explore government services",
    href: "https://www.newagesystems.com/",
    image: unsplash("photo-1584169417032-d34e8d805e8b"),
    office: false,
  },
] as const;

/* 4 ─ Clients ──────────────────────────────────────────────── */
// Navy marks from the design; w × h is the desktop display size in px.
export const CLIENT_LOGOS = [
  { name: "Comcast", src: "/clients/comcast.svg", w: 153, h: 40 },
  { name: "Boeing", src: "/clients/boeing.svg", w: 172, h: 40 },
  { name: "Pfizer", src: "/clients/pfizer.svg", w: 90, h: 52 },
  { name: "CPS Energy", src: "/clients/cps-energy.svg", w: 131, h: 46 },
  { name: "MannKind Corporation", src: "/clients/mannkind.svg", w: 110, h: 50 },
  { name: "Martin Insurance Group", src: "/clients/martin.svg", w: 137, h: 50 },
  { name: "Merck", src: "/clients/merck.svg", w: 134, h: 40 },
  { name: "Johnson & Johnson", src: "/clients/johnson-johnson.svg", w: 211, h: 40 },
];

/* 5 ─ Who we are ───────────────────────────────────────────── */
export const ABOUT = {
  statement:
    "With a legacy spanning over three decades, NewAgeSys empowers leading enterprises and growing businesses with the right people, innovative technology, and specialized solutions to drive growth, foster innovation, and achieve lasting success.",
  body: "Headquartered in Princeton, New Jersey, we operate our India office from Infopark, Kochi, Kerala. Two offices, one team, working across time zones so our clients’ projects keep moving around the clock.",
  stats: [
    { value: "32+", label: "Years in business" },
    { value: "F1000", label: "Client base" },
    { value: "4", label: "Specialist companies" },
    { value: "2", label: "Offices, US & India" },
  ],
  video: { youtubeId: "uYUEuJVgB6U", poster: OFFICE[7], title: "Inside NewAgeSys" },
};

/* 6 ─ Case studies ─────────────────────────────────────────── */
// SAMPLE ENTRIES: replace with real, client-approved case studies before launch.
export const CASE_STUDIES = [
  {
    sector: "Clinical Data",
    title: "Global pharma sponsor: Phase III trial data cleaned, validated and ready for database lock",
    image: unsplash("photo-1630959305790-4c956ce6c0b6"),
    credit: "Unsplash",
    href: "https://newageclinical.com/",
  },
  {
    sector: "Recruiting",
    title: "Fortune 500 life-sciences company: an SAP and validation bench assembled at speed",
    image: unsplash("photo-1758520144437-f068ecaf0d83"),
    credit: "Unsplash",
    href: "https://www.newagesys.com/",
  },
  {
    sector: "Mobile App",
    title: "Regional care network: a patient-engagement app for iOS and Android",
    image: unsplash("photo-1666886573531-48d2e3c2b684"),
    credit: "Unsplash",
    href: "https://newagesysit.com/",
  },
  {
    sector: "Government",
    title: "Federal facility: cleared security monitors and data-center maintenance teams",
    image: unsplash("photo-1558494949-ef010cbdcc31"),
    credit: "Unsplash",
    href: "https://www.newagesystems.com/",
  },
  {
    sector: "Artificial Intelligence",
    title: "Staffing operations: an AI matching engine that reads résumés like a recruiter",
    image: unsplash("photo-1758626052247-79003b45f802"),
    credit: "Unsplash",
    href: "https://newagesysit.com/",
  },
  {
    sector: "Web Platform",
    title: "Biotech R&D team: a web platform that tracks samples from bench to report",
    image: unsplash("photo-1579154204601-01588f351e67"),
    credit: "Unsplash",
    href: "https://newagesysit.com/",
  },
];

/* 7 ─ AI ───────────────────────────────────────────────────── */
export const AI = {
  eyebrow: "NewAgeSys AI",
  titleA: "Everyone is talking about AI.",
  titleB: "Few know how to build it.",
  body: "Our AI engineers design, train, and deploy AI that works for real businesses, from custom machine learning models and generative AI to chatbots and smart automation.",
  cta: "Explore a project with our AI team",
  href: LINKS.aiService,
  capabilities: [
    { icon: { src: "/ai/custom-ml.svg", w: 50 }, title: "Custom ML models", body: "Forecasting, scoring and classification trained on your own data." },
    { icon: { src: "/ai/generative-ai.svg", w: 53 }, title: "Generative AI", body: "Assistants, search and content tools grounded in your knowledge." },
    { icon: { src: "/ai/chatbots.svg", w: 50 }, title: "Chatbots", body: "Customer and employee bots that resolve, not just respond." },
    { icon: { src: "/ai/automation.svg", w: 50 }, title: "Smart automation", body: "Document, workflow and back-office automation that scales." },
  ],
} as const;

/* 8 ─ Life at NewAgeSys ───────────────────────────────────── */
export const LIFE = {
  title: "Life at NewAgeSys",
  intro:
    "We value people who grow on their own terms and lift the team with them. Our Kochi office is where recruiters, engineers and analysts learn fast, speak plainly and own their work.",
  backdrop: OFFICE[6],
  image: OFFICE[8],
  values: [
    {
      title: "Self Motivation",
      body: "We hire people who don’t wait to be told. You own your learning, your goals and your next step, and we back you with the room to take it.",
    },
    {
      title: "Accountability and Integrity",
      body: "We do what we said we would, and we say so early when we can’t. Clients and colleagues trust us because the work holds up.",
    },
    {
      title: "Open Professional Communication",
      body: "Every voice gets heard, from first-week recruiters to leadership. Feedback flows both ways, openly and respectfully.",
    },
  ],
  cta: "View open roles",
  href: LINKS.careers,
};

/* 9 ─ Blog ─────────────────────────────────────────────────── */
export const POSTS = [
  {
    title: "The Impact of Social Media on Recruitment: Leveraging Platforms for Success",
    date: "Nov 30, 2023",
    tag: "Recruiting",
    image: "/insights/social-media-recruitment.jpg",
    href: "https://newagesyssolutions.com/2023/11/30/the-impact-of-social-media-on-recruitment-leveraging-platforms-for-success/",
  },
  {
    title: "Building Relationships Beyond the Job Offer: Recruiter-Candidate Connections",
    date: "Sep 29, 2023",
    tag: "Talent",
    image: "/insights/recruiter-candidate.jpg",
    href: "https://newagesyssolutions.com/2023/09/29/building-relationships-beyond-the-job-offer-recruiter-candidate-connections/",
  },
  {
    title: "How NewAgeSys encourages open communication and values feedback from recruiters",
    date: "Aug 31, 2023",
    tag: "Culture",
    image: `${WP}/2023/08/750x465.jpg`,
    href: "https://newagesyssolutions.com/2023/08/31/how-newagesys-encourages-open-communication-and-values-feedback-from-recruiters/",
  },
];

/* 10 ─ Footer ──────────────────────────────────────────────── */
export const OFFICES = [
  {
    label: "Headquarters · USA",
    lines: ["NewAgeSys, Inc.", "125 Village Blvd. Suite 304, Princeton, NJ 08540"],
    phone: { label: "+1 609-919-9800", href: "tel:+16099199800" },
    email: { label: "contact@newagesys.com", href: "mailto:contact@newagesys.com" },
  },
  {
    label: "India Office",
    lines: ["NewAgeSys Solutions (P) Ltd", "7th Floor, Phase II, Carnival Infopark, Kochi, Kerala"],
    phone: { label: "0484-2983032", href: "tel:04842983032" },
    email: { label: "info@newagesysindia.com", href: "mailto:info@newagesysindia.com" },
  },
];

export const SOCIALS = [
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/newagesyssolutions/" },
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/newagesys" },
  { name: "X", icon: "x", href: "https://x.com/NewAgeSys_" },
  { name: "YouTube", icon: "youtube", href: "https://www.youtube.com/@newagesyssolutions9708" },
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/newagesys-solutions-private-limited---india/" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Companies",
    links: DIVISIONS.map((d) => ({ label: d.name, href: d.href, external: true })),
  },
  {
    title: "Services",
    links: [
      { label: "Recruiting Solutions", href: "https://www.newagesys.com/", external: true },
      { label: "Mobile & Web Apps", href: "https://newagesysit.com/", external: true },
      { label: "Clinical Data Services", href: "https://newageclinical.com/", external: true },
      { label: "Government Facility Services", href: "https://www.newagesystems.com/", external: true },
      { label: "AI Engineering", href: LINKS.aiService, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Life @ NewAgeSys", href: LINKS.about, external: false },
      { label: "Careers", href: LINKS.careers, external: false },
      { label: "Gallery", href: LINKS.gallery, external: false },
      { label: "Reviews @ Glassdoor", href: LINKS.glassdoor, external: false },
      { label: "Blog", href: LINKS.blog, external: false },
      { label: "Contact", href: LINKS.contact, external: false },
    ],
  },
];
