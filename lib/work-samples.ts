export type WorkSample = {
  category: string;
  company: string;
  companyLogo: string;
  title: string;
  role: string;
  bullets: string[];
  links: { label: string; href: string }[];
  audioSamples?: { label: string; url: string; duration: string }[];
  companyLogos?: string[];
  diagram?: { src: string; alt: string; href: string };
  coverImage?: { src: string; alt: string; href: string };
};

export const workSamples: WorkSample[] = [
  {
    category: "Content Operations",
    company: "FICO",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/09fdc7d55937430fb4b340f6165e03dc.png",
    title: "Content Creation Workflow: Expert-Led, AI-Assisted, Three Approval Gates",
    role: "Senior Manager, Brand Content Strategy",
    bullets: [
      "Six-step process from brief to audit, built for regulated financial services content where every claim is reviewed before it ships.",
      "Three approval gates (SME review, Legal & Compliance, Brand & Stakeholder sign-off), with revision loops that keep deadlines intact.",
      "AI speeds research and first drafts; expert and legal review keep it accurate. The same process launched FICO’s AI audio blogs 75% faster than its podcast series.",
      "Each published asset is repurposed into four to five pieces, and quarterly audits feed what we learn into the next brief.",
    ],
    links: [
      {
        label: "View the workflow",
        href: "https://g.tlcdn.com/view/28e8ba219b2b426a85d08d087a2f19fd.png",
      },
    ],
    diagram: {
      src: "https://g.tlcdn.com/view/28e8ba219b2b426a85d08d087a2f19fd.png",
      href: "https://g.tlcdn.com/view/28e8ba219b2b426a85d08d087a2f19fd.png",
      alt: "Diagram of Lance Braun’s six-step content creation workflow: Intake & Brief, Expert Input, Draft & Edit, SME Review, Legal & Compliance review, Production, Brand & Stakeholder approval, Publish & Repurpose, and Measure & Audit, with revision loops back to drafting and production.",
    },
  },
  {
    category: "Case Study",
    company: "Fiserv",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/ba2418b2251340ad85c089ac14646200.png",
    title: "PeoplesBank: Propels Growth With Access to Market Insights",
    role: "Content Strategist & Copywriter",
    bullets: [
      "Developed a full B2B case study on how PeoplesBank (York, PA) used Fiserv's BankAnalyst® Market platform to identify high-growth branch locations and expand its footprint",
      "Conducted stakeholder interviews with the VP of Marketing and SVP of Retail; translated concrete outcomes — branch expansion, new account growth — into a compelling narrative arc",
      "Positioned Fiserv as a strategic consulting partner rather than a technology vendor, reinforcing a key differentiator in the enterprise sales cycle",
    ],
    links: [
      {
        label: "View Case Study",
        href: "https://www.fiserv.com/content/dam/fiserv-ent/final-files/marketing-collateral/case-studies/peoples-bank-case-study.pdf",
      },
    ],
    coverImage: {
      src: "https://g.tlcdn.com/view/698135dd797549c2b787ef6d126c57b0.png",
      href: "https://www.fiserv.com/content/dam/fiserv-ent/final-files/marketing-collateral/case-studies/peoples-bank-case-study.pdf",
      alt: "First page of the Fiserv case study “PeoplesBank: Developing Successful Growth Strategies Based on Market Insights.”",
    },
  },
  {
    category: "Point of View",
    company: "Fiserv",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/ba2418b2251340ad85c089ac14646200.png",
    title: "The Growth of Digital Banking",
    role: "Ghostwriter & Designer. Written for the byline of Jaime Dominguez, Director, Client Solutions Consulting.",
    bullets: [
      "Ghostwrote and designed a thought leadership POV paper synthesizing Fiserv proprietary research, Plancomm & Accenture survey data, and pandemic-era consumer behavioral shifts",
      "Argued a clear strategic framework — Engagement, Efficiency, Insights — to help financial institutions rethink and elevate their digital strategies",
      "Positioned Fiserv as a category authority on digital transformation, supporting demand generation campaigns and complex financial institution sales",
    ],
    links: [
      {
        label: "Read POV Paper",
        href: "https://www.fiserv.com/content/dam/fiserv-ent/final-files/marketing-collateral/point-of-view-papers/The_Growth_of_Digital_Banking_POV_Paper_0121.pdf",
      },
    ],
  },
  {
    category: "Podcast Series",
    company: "Fiserv",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/ba2418b2251340ad85c089ac14646200.png",
    title: "Branch Evolution — A Fiserv Podcast",
    role: "Host, Producer & Scriptwriter",
    bullets: [
      "Scripted, hosted, and engineered a branded podcast series exploring branch innovation, consumer banking trends, and financial technology strategy",
      "Managed director-level SME interviews and collaborated with Legal and GMG teams to navigate enterprise approval workflows in a highly regulated environment",
      "Distributed across YouTube, Apple Podcasts, and Spotify — a thought leadership channel reaching Fiserv clients, prospects, and industry analysts",
    ],
    links: [
      {
        label: "Listen to Episodes",
        href: "https://www.fiserv.com/en/lp/branch-evolution-podcast.html",
      },
    ],
  },
  {
    category: "Infographic",
    company: "Fiserv",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/ba2418b2251340ad85c089ac14646200.png",
    title: "Next Generation Digital Banking",
    role: "Content Strategist & Copywriter",
    bullets: [
      "Distilled Fiserv's enterprise digital banking platform into a visually scannable one-pager targeting community bank and credit union decision-makers",
      "Translated cloud architecture, data insights dashboards, and P2P payments into clear, benefit-driven language aligned to audience pain points",
      "Front-line sales enablement asset distributed nationally to Fiserv's client-facing teams at a major product launch",
    ],
    links: [
      {
        label: "View Infographic",
        href: "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/966a65919a3f417e90dc26288e36d23e.pdf",
      },
    ],
  },
  {
    category: "Podcast Series",
    company: "FICO",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/09fdc7d55937430fb4b340f6165e03dc.png",
    title: "FICO® Score Industry Insights",
    role: "Host & Moderator",
    bullets: [
      "Created and hosted FICO-branded thought leadership covering credit scoring, lending economics, and consumer financial trends",
      "Produced both video vodcasts and audio-only episodes distributed across YouTube, Apple Podcasts, Spotify, iHeart, and other podcast platforms to maximize reach across the credit industry",
      "Grew to 1,500+ subscribers within the first 90 days of launch",
    ],
    links: [
      {
        label: "Watch Vodcast Series",
        href: "https://www.youtube.com/watch?v=g0O-5F2GS9c&list=PLS5N4W1Ufcu9oczSpFcbKs0fvXMI0M7QZ",
      },
      {
        label: "Listen on Apple Podcasts",
        href: "https://podcasts.apple.com/us/podcast/fico-score-industry-insights/id1707436796",
      },
    ],
  },
  {
    category: "Podcast Series",
    company: "FICO",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/09fdc7d55937430fb4b340f6165e03dc.png",
    title: "FICO Score 10T: Early Adoption Benefits and Strategies",
    role: "Script Developer, Guest Prep & Producer",
    bullets: [
      "Developed and wrote the episode script and guest prep materials for a roundtable discussion featuring Michael Crockett (Xactus), Amber Christman, Alyson Finn, and Lance Braun (FICO)",
      "Panel covers the pathway to FICO Score 10T migration and the benefits lenders and portfolio managers realize by leveraging trended data in FICO's most predictive score",
      "Responsible for full production cycle: script development, guest preparation, recording, and post-production",
    ],
    links: [
      {
        label: "Listen to Episode",
        href: "https://podcasts.apple.com/us/podcast/roundtable-fico-score-10t-early-adoption-benefits-and/id1707436796?i=1000688905153",
      },
    ],
  },
  {
    category: "Audio Blog Series",
    company: "FICO",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/09fdc7d55937430fb4b340f6165e03dc.png",
    title: "FICO Industry Insights Thought Leadership Audio Blog Series",
    role: "Producer & AI Content Strategist",
    bullets: [
      "Scripted and produced an AI-assisted audio blog series that extended the FICO® Score Industry Insights franchise to new channels and formats, making production, approvals, and time to launch 75% faster than the podcast series.",
      "Cloned and trained SME author voices with their approval (Cartesia.ai, Podcastle.ai, Adobe Podcast) to preserve subject-matter authenticity, teaching each voice to pronounce technical terms correctly, then produced in Adobe Audition and Audacity and distributed through Riverside.fm.",
      "Built quality and compliance into every release: each episode was checked for audio quality, listenability, and episode-to-episode consistency, used only rights-cleared Pixabay music beds, and moved through an accelerated manager, SME, and Legal approval before distribution.",
    ],
    links: [],
    audioSamples: [
      {
        label: "Financial Literacy — Janelle",
        url: "https://g.tlcdn.com/view/b141e01127ff4a4e899d2e44b2794718.mp3",
        duration: "7:26",
      },
      {
        label: "Industry Insights — Aninda",
        url: "https://g.tlcdn.com/view/d4f55a81be51476b9e5a50d9dcad8fba.mp3",
        duration: "12:06",
      },
    ],
  },
  {
    category: "Video Content",
    company: "Ellsworth Adhesives",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/7e6a63b76fa140ea86e23bbba9bf6c1d.png",
    title: "Ask the Glue Doctor & Fisnar Instructional Video Series",
    role: "Producer & Scriptwriter",
    bullets: [
      "Scripted, produced, and distributed the 'Ask the Glue Doctor' branded video series, reaching engineering and procurement audiences on YouTube and corporate websites",
      "Produced Fisnar instructional video content — scripting demonstrations, directing SMEs on camera, and building and narrating videos that serve both sales enablement and client education goals",
      "Coordinated with supplier partners including 3M, Henkel, and Dow Corning to develop technically accurate content aligned to specific product lines",
    ],
    links: [
      {
        label: "Watch on YouTube",
        href: "https://www.youtube.com/watch?v=ao4YxkG3ybo&list=PLS5N4W1Ufcu-IgjRAlrmGLfPGnnNDTgEb",
      },
    ],
  },
  {
    category: "LinkedIn Featured",
    company: "LinkedIn Featured Section",
    companyLogo:
      "https://galaxy-prod.tlcdn.com/view/user_31pwIcYr2gZbOf4vg7NTzlabdJX/cb5a3afe198a4cbc864c224fa0cd433f.png",
    title: "Additional Work Samples",
    role: "Content Strategist",
    bullets: [
      "Curated writing samples, campaigns, and content strategy work published on Lance's LinkedIn Featured section",
      "Includes examples spanning fintech, industrial B2B, and consumer financial content — demonstrating full breadth of channels and industries",
      "Updated regularly to reflect current projects and new client engagements",
    ],
    links: [
      {
        label: "View on LinkedIn",
        href: "https://www.linkedin.com/in/lcbraun/details/featured/",
      },
    ],
  },
];

export const workSampleCategories = [
  "All",
  ...Array.from(new Set(workSamples.map((w) => w.category))),
];
