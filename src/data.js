// All site content lives here. Edit this file to update the portfolio.
// Client names are intentionally left out.

export const profile = {
  name: "Harshal Bhagat",
  firstName: "Harshal",
  monogram: "hb",
  role: "Software Engineer",
  company: "CentraLogic",
  location: "Pune",
  relocation: "Open to relocation",
  email: "harshal2629@gmail.com", // the intro video shows bhagat.harshal.29@gmail.com: confirm which to use
  resume: "https://drive.google.com/file/d/1LA4hg7h7ToGwdn2W9JQwu4OBiBBiwYbo/view?usp=drive_link",
  video: "assets/intro.mp4",
};

export const socials = [
  { name: "GitHub", handle: "github.com/Hxrshxl", href: "https://github.com/Hxrshxl", icon: "github" },
  { name: "LinkedIn", handle: "linkedin.com/in/harshalbhagat29", href: "https://www.linkedin.com/in/harshalbhagat29/", icon: "linkedin" },
  { name: "Instagram", handle: "@_the_hxrshxl_", href: "https://www.instagram.com/_the_hxrshxl_/", icon: "instagram" },
];

export const navLinks = [
  { id: "now", label: "Now" },
  { id: "impact", label: "Impact" },
  { id: "changelog", label: "Changelog" },
  { id: "projects", label: "Projects" },
  { id: "toolbox", label: "Toolbox" },
];

// Numbers from the intro video and work history.
export const impact = [
  { value: 1000, suffix: "+", label: "users live on a backend I built from zero" },
  { value: 450, suffix: " ms", from: 800, label: "API response, down from 800 ms" },
  { value: 49, suffix: "+", label: "self-serve filters, so analysts stop waiting on engineers" },
  { value: 49937, label: "rows per export, streamed in small pieces" },
  { value: 300, suffix: "+", label: "Jira tickets resolved, solo, on a V1 → V2 rebuild" },
  { value: 8000, suffix: "+", label: "coding problems on Code Patterns, built alone" },
];

// Career as a product changelog, newest first.
export const changelog = [
  {
    version: "v4.0",
    date: "Now",
    tag: "Current",
    title: "Building MCP connectors for a global font company",
    body: "A team of two: me and one teammate. Describe a feeling and get licensable fonts, plus ready-to-use code for your website, right inside Claude, ChatGPT and Gemini. I own font search, the web code and the MCP server itself.",
    tech: ["Python", "FastAPI", "FastMCP", "MCP"],
  },
  {
    version: "v3.1",
    date: "2026",
    tag: "Shipped",
    title: "A self-serve analytics dashboard with big, chunked exports",
    body: "Analysts used to wait on engineers for data. Now they filter it themselves across 49+ dimensions, and downloads of almost 50,000 rows arrive in small pieces instead of timing out.",
    tech: [],
  },
  {
    version: "v3.0",
    date: "2026",
    tag: "Shipped",
    title: "Took an AI survey platform from V1 to V2, on my own",
    body: "Sole developer on V2 of an international real estate brokerage's AI-powered survey platform, used to survey its agents. New features, better reliability and 300+ Jira tickets resolved in about 4.5 months, all the way to production.",
    tech: [],
  },
  {
    version: "v2.0",
    date: "Feb 2026",
    tag: "New role",
    title: "Joined CentraLogic as a Software Engineer",
    body: "First project: a transaction platform for the same brokerage (US, UK and more), built with a 40-person team. It manages agents and transactions, including the fee calculator.",
    tech: ["Node.js", "NestJS", "Express", "PostgreSQL", "AWS", "Cognito", "Verified Permissions"],
  },
  {
    version: "v1.0",
    date: "2025",
    tag: "Internship",
    title: "InfoOrigin: built the hidden part, from zero",
    body: "Nice screens with nothing behind them. I built where the data lives, how logins stay safe and how features talk to each other. It now serves 1,000+ live users, and I cut response times from 800 ms to 450 ms.",
    tech: [],
  },
  {
    version: "v0.9",
    date: "2021 – 2025",
    tag: "Milestone",
    title: "B.Tech, Bajaj Institute of Technology, Wardha",
    body: "Tech Lead of the Google Developer Student Club, then General Secretary of the institute in my final year.",
    tech: [],
  },
  {
    version: "v0.1",
    date: "2021",
    tag: "Init",
    title: "First commit: digital concept art",
    body: "Started out sharing digital concept art, then fell for building things in the browser. It's why I still care how things look.",
    tech: [],
  },
];

export const codePatterns = {
  title: "Code Patterns",
  tagline: "Built alone, start to finish.",
  text: "A practice platform for coding problems that schedules revision with spaced repetition, so it reminds you right before you forget.",
  problems: 8000,
  link: null, // TODO: add the live URL
};

const s = (name, file, tone) => ({ name, icon: file ? `assets/skills/${file}` : null, tone });
// tone: "white" or "black" for one-colour logos that must flip to stay visible.
export const logoClass = (t) => (t === "white" ? "invert" : "");

export const toolbox = [
  { group: "Language", items: [s("TypeScript"), s("Python", "python.svg"), s("JavaScript", "js.png")] },
  { group: "Backend", items: [s("Node.js", "node.svg"), s("NestJS", "nestjs.svg"), s("FastAPI"), s("Express", "express.webp")] },
  { group: "Frontend", items: [s("React", "react.png"), s("Next.js"), s("Tailwind CSS", "tailwind.svg")] },
  { group: "Database", items: [s("PostgreSQL", "postgresql.svg"), s("MongoDB", "mongodb.svg"), s("Prisma"), s("Supabase", "supabase.png")] },
  { group: "Cloud & auth", items: [s("AWS"), s("Cognito"), s("Verified Permissions"), s("JWT auth"), s("Vercel")] },
  { group: "AI", items: [s("MCP", "modelcontextprotocol.svg"), s("FastMCP")] },
  { group: "Tools", items: [s("Git", "git.png"), s("GitHub", "github.png", "white"), s("Figma", "figma.png")] },
];

export const skills = toolbox.flatMap((g) => g.items);

// Things built outside work, from github.com/Hxrshxl. Descriptions come from each repo's README.
export const githubUrl = "https://github.com/Hxrshxl";
export const projects = [
  {
    name: "Ringo",
    repo: "Ringo",
    live: "https://ringo-silk.vercel.app",
    tagline: "WhatsApp reminders that actually nag you.",
    detail: "Text \u201cremind me to pay rent on the 1st\u201d and an LLM turns it into a schedule. A queue fires it on WhatsApp at the right time, then keeps nudging at 15 minutes, 1 hour and 3 hours until you reply DONE. A Turborepo monorepo with an API, a worker and a web dashboard; the landing page is live.",
    stack: ["TypeScript", "Fastify", "BullMQ", "Redis", "PostgreSQL", "Prisma", "Next.js", "Claude"],
    status: "Building",
  },
  {
    name: "PGBook",
    repo: "PGBook",
    tagline: "Run a paying-guest business from one screen.",
    detail: "Rooms and beds, tenants, rent with food charges and late fees, utility splits, expenses and P&L, WhatsApp reminders in English and Hindi. Maker-checker approvals, mandatory 2FA for admins and a full audit log.",
    stack: ["Next.js 15", "React 19", "MongoDB", "Tailwind", "JWT"],
  },
  {
    name: "Support Resolution Platform",
    repo: "Multi-Tenant-AI-Customer-Support-Resolution-Platform",
    tagline: "Multi-tenant AI agents that resolve support tickets, not just answer them.",
    detail: "A LangGraph workflow routes each ticket: a knowledge agent answers from docs with RAG, an action agent works through MCP tools, a policy step checks the result, and a human approves or it escalates.",
    stack: ["Python", "FastAPI", "LangGraph", "MCP", "pgvector", "Redis", "Next.js"],
    status: "Building",
  },
  {
    name: "Job Automation Pipeline",
    repo: "jobAutomation",
    tagline: "From job boards to a tailored resume, every 12 hours.",
    detail: "Scrapes five job boards, filters and scores every role from 0 to 100, writes an ATS-ready LaTeX resume for each strong match, uploads the PDF to Drive and logs it all to a Sheet.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Playwright", "OpenAI", "Google APIs"],
  },
  {
    name: "Habit Ledger",
    repo: "Habit-Ledger",
    tagline: "A spreadsheet habit tracker, rebuilt as a calm little SaaS.",
    detail: "Monthly grid, skip days that pause streaks instead of breaking them, quantity habits, weekly targets, goals and milestones, and a Gemini-powered AI coach. Data lives in MongoDB, with a weekly summary email.",
    stack: ["Next.js 15", "React 19", "TypeScript", "MongoDB", "Gemini"],
  },
  {
    name: "AI Career Compass",
    repo: "Ai-Career-Compass",
    tagline: "An AI career coach for the whole job hunt.",
    detail: "ATS-friendly resume builder, cover letters written from the job description, mock interviews with feedback, and industry insights refreshed every week.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Gemini", "NextAuth"],
  },
  {
    name: "Invoice Management API",
    repo: "invoiceManagement-Backend-",
    tagline: "A clean backend for organisations that bill.",
    detail: "Invoices, validation and PDF generation behind an Express API, with dependency injection, Sequelize models on PostgreSQL and structured logging.",
    stack: ["Node.js", "Express", "InversifyJS", "PostgreSQL", "PDFKit"],
  },
];

export const experiments = [
  { title: "Sorting Visualizer", image: "assets/projects/sorting.webp", github: "https://github.com/Hxrshxl/Sorting-visualizer", live: "https://sorting-visualizer-eta-two.vercel.app/" },
  { title: "File Sharing", image: "assets/projects/fileshare.png", position: "left top", github: "https://github.com/Hxrshxl/File-Sharing", live: null },
  { title: "VirtualR", image: "assets/projects/virtualr.png", github: "https://github.com/Hxrshxl/React-sample-project-5", live: "https://react-sample-project-5.vercel.app/" },
  { title: "QR Generator", image: "assets/projects/qr.webp", github: "https://github.com/Hxrshxl/QR-generator", live: "https://qr-generator-theta-ten.vercel.app/" },
  { title: "Shoe Store", image: "assets/projects/shoe.png", github: "https://github.com/Hxrshxl/React-sample-project-1", live: "https://shoe-home-page.vercel.app/" },
  { title: "Dice Game", image: "assets/projects/dice.png", github: "https://github.com/Hxrshxl/React-sample-project-3", live: "https://react-sample-project-3.vercel.app/" },
];
