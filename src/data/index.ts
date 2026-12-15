// ─── Bio ─────────────────────────────────────────────────────────────────────

export const bio = {
  name: "Rishabh Shah",
  givenName: "Rishabh",
  /** What he goes by; used for everything the page displays. */
  preferredName: "Rishi Shah",
  preferredGivenName: "Rishi",
  familyName: "Shah",
  additionalName: "Sanjeev",
  alternateNames: ["Rishi Shah", "Rishabh Sanjeev Shah", "Rishii Shah"] as const,
  title: "Software Engineer & ML Researcher",
  tagline: "Building at the intersection of engineering and intelligence.",
  description:
    "Rutgers M.S. Computer Science student and two-time hackathon winner building scalable backends, AI-enabled full-stack products, and computer vision research.",
  seoTitle: "Rishi Shah (Rishabh Shah) | Software Engineer & ML Researcher",
  seoDescription:
    "Rishi (Rishabh) Shah. Rutgers M.S. Computer Science student and two-time hackathon winner building scalable backends, AI-enabled full-stack products, and computer vision research.",
  keywords: [
    "Rishi Shah",
    "Rishabh Shah",
    "Rishabh Shah portfolio",
    "Rishabh Shah software engineer",
    "Rishabh Shah Rutgers",
    "Rishabh Sanjeev Shah",
    "Rishii Shah",
    "software engineer",
    "ML researcher",
    "Rutgers Computer Science",
  ] as const,
  email: "rish.shah@rutgers.edu",
  github: "https://github.com/RishiiShah",
  linkedin: "https://www.linkedin.com/in/rishabh-shah1/",
  /** Extra identity URLs for sameAs / entity linking (not shown in UI). */
  profiles: [
    "https://devpost.com/rs2780",
    "https://www.cs.rutgers.edu/people/directory.php?netid=rs2780&type=grad",
  ] as const,
  location: "New Brunswick, NJ",
} as const;

// ─── Education ───────────────────────────────────────────────────────────────

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "toolkit", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const education = [
  {
    degree: "M.S. in Computer Science",
    institution: "Rutgers University - New Brunswick",
    location: "New Brunswick, NJ",
    start: "September 2025",
    end: "May 2027",
    gpa: "3.83 / 4.0",
    coursework: [
      {
        area: "Machine learning",
        courses: ["Machine Learning", "Natural Language Processing", "Massive Data Mining"],
      },
      {
        area: "Systems",
        courses: ["Data Structures & Algorithms", "Operating System Design", "Database Systems for Data Science"],
      },
    ],
  },
  {
    degree: "B.Tech. in Artificial Intelligence & Data Science",
    institution: "University of Mumbai",
    location: "Mumbai, India",
    start: "December 2021",
    end: "June 2025",
    gpa: "7.76 / 10.0",
    college: "Dwarkadas J. Sanghvi College of Engineering",
    honors: "Honors in Computational Biology",
    coursework: [
      {
        area: "AI & machine learning",
        courses: [
          "Artificial Intelligence",
          "Machine Learning",
          "Deep Learning",
          "Large Language Models",
          "Natural Language Processing",
          "Computer Vision I & II",
          "Reinforcement Learning",
          "Probabilistic Models",
        ],
      },
      {
        area: "Data",
        courses: [
          "Foundations of Data Science",
          "Statistics for Engineers",
          "Time Series Analysis",
          "Data Engineering & Visualization",
          "Text, Web & Social Analytics",
          "Advanced Business Intelligence",
        ],
      },
      {
        area: "Computer science",
        courses: [
          "Data Structures & Algorithms",
          "Advanced Algorithms",
          "Database Management Systems",
          "Operating Systems",
          "Computer Networks & Security",
          "Secure Software Systems",
        ],
      },
      {
        area: "Systems & deployment",
        courses: ["Cloud Computing", "High Performance Computing", "DevOps", "MLOps", "IoT & Edge Computing"],
      },
      {
        area: "Honors: computational biology",
        courses: ["Algorithms for Computational Biology", "Big Data in Bioinformatics", "Genomic Data Science"],
      },
    ],
  },
] as const;

// ─── Skills ──────────────────────────────────────────────────────────────────

export interface StackGroup {
  name: string;
  blurb: string;
  items: string[];
}

/** Ordered in pairs for the two-column bento grid. */
export const stack: StackGroup[] = [
  {
    name: "Languages",
    blurb: "What everything is written in.",
    items: ["Python", "TypeScript", "JavaScript", "Go", "Java", "C++", "SQL"],
  },
  {
    name: "Backend & databases",
    blurb: "APIs that stay fast, data that stays put.",
    items: ["Django", "FastAPI", "Express.js", "Node.js", "REST APIs", "Pydantic", "JWT Auth", "OAuth2", "Clerk", "RBAC", "PostgreSQL", "pgvector", "MySQL", "MongoDB", "SQLite", "Redis", "Celery", "Prisma"],
  },
  {
    name: "Frontend",
    blurb: "Interfaces people enjoy using.",
    items: ["Next.js", "React", "Tailwind CSS", "Streamlit", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    name: "AI & data science",
    blurb: "Models, pipelines, and the numbers behind them.",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "YOLO", "RAG", "Embeddings", "Groq API", "Gemini", "Pandas", "NumPy", "SciPy", "Matplotlib", "Apache Spark", "Hadoop", "Tableau", "Power BI"],
  },
  {
    name: "AI tooling",
    blurb: "Agents in the loop, me on the review.",
    items: ["Claude Code", "Codex", "Cursor", "Kiro", "GitHub Copilot", "MCP"],
  },
  {
    name: "Cloud & DevOps",
    blurb: "Shipped, tested, and kept shipped.",
    items: ["AWS", "GCP", "Azure", "Oracle Cloud", "Vercel", "Render", "Docker", "Kubernetes", "GitHub Actions", "Git", "Linux", "Pytest", "Vitest", "Playwright", "Postman"],
  },
];

// ─── Experience ──────────────────────────────────────────────────────────────

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  start: string;
  end: string;
  summary?: string;
  bullets: string[];
  tech?: string[];
  /** Headline results, each taken from a bullet. */
  highlights?: { value: string; label: string }[];
}

/** Current campus role; kept apart from `experience`, which lists engineering internships. */
export const teaching = {
  role: "Teaching Assistant",
  organization: "Rutgers University",
  location: "New Brunswick, NJ",
  start: "September 2026",
  course: "CS205: Introduction to Discrete Structures I",
  courseShort: "CS205 Discrete Structures I",
  bullets: [
    "Teach weekly recitations for 50+ undergraduates on logic, induction proofs, relations, and finite-state machines.",
  ],
} as const;

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer Intern",
    organization: "Aaditya Technologies",
    location: "Mumbai, India",
    start: "January 2025",
    end: "July 2025",
    summary: "Multi-tenant CRM and workflow automation for 3 sales teams, shipped on AWS ECS.",
    bullets: [
      "Built a multi-tenant CRM and workflow automation platform (Next.js, TypeScript, Django REST Framework, PostgreSQL) serving 3 sales teams and 800+ leads through interactive dashboards and RESTful APIs.",
      "Cut API response times by 21% through Django ORM query optimization and PostgreSQL composite indexing.",
      "Enforced tenant-level data isolation and role-based access control across client workspaces.",
      "Automated 3 lead assignment and follow-up workflows sending 150+ daily notifications via Celery, Redis, and Amazon SES, using retries and idempotent tasks to prevent duplicate sends.",
      "Wrote 45+ unit, integration, and end-to-end tests (pytest, Vitest, Playwright) and ran them in GitHub Actions and Jenkins pipelines for Dockerized deployments on AWS ECS Fargate.",
    ],
    tech: ["Next.js", "TypeScript", "Django", "PostgreSQL", "Celery", "Redis", "AWS", "Docker", "Pytest", "Vitest", "Playwright", "GitHub Actions"],
    highlights: [
      { value: "800+", label: "Leads served across 3 sales teams" },
      { value: "−21%", label: "API response times" },
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    organization: "Creative Line",
    location: "Mumbai, India",
    start: "June 2024",
    end: "September 2024",
    summary: "Student management portal that cut enrollment work by 66%, with payments and S3.",
    bullets: [
      "Reduced manual enrollment processing time by 66% with a student management portal (React, TypeScript, Node.js, Express.js, MongoDB) for course registration, batch scheduling, and attendance.",
      "Designed 15+ RESTful API endpoints in Express.js and Mongoose with JWT authentication, role-based access control, and Zod schema validation, securing student and instructor workflows against unauthorized access and malformed input.",
      "Integrated Razorpay payments with HMAC-SHA256 webhook verification to reject forged callbacks and idempotent writes to block duplicate charges on retried deliveries, automating enrollment confirmations end to end.",
      "Shipped secure course material distribution using AWS S3 presigned URLs, enabling authenticated uploads and access-controlled downloads.",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT Auth", "RBAC", "AWS"],
    highlights: [
      { value: "−66%", label: "Manual enrollment processing time" },
      { value: "15+", label: "REST endpoints with JWT, RBAC, Zod" },
    ],
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export interface ProjectLink {
  type: "demo" | "video" | "source" | "paper" | "blog" | "package";
  url: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  tech: string[];
  tags: string[];
  impact?: string;
  links?: ProjectLink[];
  featured?: boolean;
  latest?: boolean;
  award?: string;
  metrics?: ProjectMetric[];
  problem?: string;
  /** One line each for the Selected work card: the problem, what was built, what came of it. */
  caseStudy?: { problem: string; built: string; result: string };
  role?: string;
  architectureNotes?: string[];
  challenges?: string[];
  lessons?: string[];
  year?: string;
}

export const projects: Project[] = [
  {
    slug: "cerevia",
    caseStudy: {
      problem: "Late stroke consults and uncovered shifts get noticed only once they are already late.",
      built: "An event-replay engine that spots coverage gaps 90 minutes ahead and proposes the cheapest safe fix.",
      result: "Won the Sevaro × Rutgers Health Hack. Every action is approved and audit-logged.",
    },
    year: "2026",
    title: "Cerevia",
    tagline:
      "Tele-neurology operations command center that replays a live event stream, spots coverage gaps before they happen, and staffs them through an approval loop.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Flutter", "ECharts", "Docker"],
    tags: ["Full-stack", "Backend", "Systems"],
    latest: true,
    featured: true,
    award: "Winner, Sevaro × Rutgers Health Hack",
    impact:
      "Won the Sevaro / Rutgers Health Hack: detects breaching consults, demand surges, and coverage gaps up to 90 minutes ahead, then proposes the cheapest safe fix and runs it end to end with an append-only audit log.",
    links: [
      { type: "video", url: "https://youtu.be/FweJcTVSq0c" },
      { type: "source", url: "https://github.com/RishiiShah/Health-Hack" },
    ],
    metrics: [
      { label: "Lookahead", value: "90 min" },
      { label: "Roles", value: "3" },
      { label: "Engine", value: "Deterministic" },
      { label: "Pipeline", value: "Detect · Decide · Act" },
    ],
    problem:
      "Tele-neurology coordinators route consults across a network of hospitals in real time. A stroke consult left waiting or a shift that ends without credentialed cover is usually noticed only once it is already late.",
    architectureNotes: [
      "Rebuilds physician and consult state by replaying an event stream server-side, with an injected clock, so every decision is deterministic and explainable.",
      "Detect, decide, act: flags breaching time standards, demand surges, and coverage gaps; picks the cheapest safe fix (reassign, escalate, wait, or a short split shift) and names the approver.",
      "Act loop runs propose → clinical-lead approval → send → accept, decline, or 10-minute timeout → recompute coverage, with every step in an append-only PostgreSQL audit log.",
      "FastAPI backend with an OpenAPI contract that generates the React dashboard's types; a Flutter app gives the clinical lead and physicians their own role-based views.",
    ],
    challenges: [
      "The split-shift trap: a called-in physician can absorb every new call instead of relieving the gap, so a simulation guard checks each offer before it is sent.",
      "Explaining why each off-shift physician was or wasn't offered a shift, rule by rule, without any ML to hide behind.",
    ],
  },
  {
    slug: "planyt",
    caseStudy: {
      problem: "Days out in New York fall apart on logistics: zig-zag routes, peak crowds, closed doors.",
      built: "One sentence in, an ordered itinerary timed to travel, opening hours and subway crowds.",
      result: "Best Use of Backboard (MLH) at DivHacks 2026.",
    },
    year: "2026",
    title: "PlaNYt",
    tagline:
      "Plans a day in New York from one sentence, ordering the stops around travel time, opening hours, and how crowded each neighborhood is.",
    tech: ["Next.js", "Google Maps Platform", "OpenStreetMap", "MTA open data", "Open-Meteo", "Vercel"],
    tags: ["Full-stack"],
    award: "Best Use of Backboard (MLH), DivHacks 2026",
    impact:
      "Won Best Use of Backboard (MLH) at DivHacks 2026, built for the Move Smarter track: one sentence in, a whole day out, with each stop timed for its quiet hour and crowd levels drawn from MTA subway ridership.",
    links: [{ type: "demo", url: "https://planyt.tech" }],
    metrics: [
      { label: "Input", value: "1 sentence" },
      { label: "Data sources", value: "6" },
      { label: "Crowd signal", value: "MTA ridership" },
      { label: "Hackathon", value: "DivHacks '26" },
    ],
    problem:
      "A day out in New York usually falls apart on logistics: zig-zagging between boroughs, reaching a landmark at its busiest hour, or arriving after it has closed.",
    architectureNotes: [
      "Turns a free-text description of the day into an ordered itinerary, timed around travel between stops and each place's opening hours.",
      "Estimates crowds from MTA subway ridership near each stop, and schedules every stop for its quiet hour.",
      "Shows the plan on a 3D city from Google Maps Platform, with places and streets from OpenStreetMap, weather from Open-Meteo, and photos from Wikimedia Commons.",
    ],
  },
  {
    slug: "csegraph",
    caseStudy: {
      problem: "Coding agents burn tokens and tool calls hunting through a repository for context.",
      built: "A Tree-sitter symbol graph in SQLite, queried with BM25 and graph walks under a token budget.",
      result: "82.3% less context (1,540 → 273 tokens) over 364 tasks at 100% recall. Shipped to PyPI.",
    },
    year: "2026",
    title: "CseGraph",
    tagline:
      "Local-first code context engine and developer tooling: CLI, MCP server, SDK, SQLite graph index, and VS Code wrapper for coding agents.",
    tech: ["Python", "SQLite", "Tree-sitter", "FTS5", "MCP", "VS Code Extension"],
    tags: ["Systems", "Backend", "Developer Tools"],
    impact:
      "Adaptive FTS/BM25 and graph-proximity retrieval with token budgets and strict schemas, serving task-scoped context across 9 CLI commands and 6 MCP tools.",
    links: [
      { type: "source", url: "https://github.com/RishiiShah/Csegraph" },
      { type: "package", url: "https://pypi.org/project/csegraph/" },
    ],
    featured: true,
    metrics: [
      { label: "Median context", value: "−82.3%" },
      { label: "Target recall", value: "100%" },
      { label: "Agent tasks", value: "364" },
      { label: "Symbols indexed", value: "177K+" },
      { label: "Open-source repos", value: "12" },
      { label: "Tests, 76% coverage", value: "379" },
    ],
    problem:
      "Coding agents waste tool calls and prompt tokens searching repositories for context. Brute-force file reads miss dependencies, and embedding-only approaches lose structural relationships between symbols.",
    role: "Sole developer. Engineered a local-first Python developer tool spanning a CLI, MCP stdio server, SDK facade, SQLite graph index, and VS Code wrapper to generate compact repository context for coding agents.",
    architectureNotes: [
      "Tree-sitter indexing pipeline for Python, JavaScript, and TypeScript extracts files, symbols, imports, calls, inheritance, tests, and source references into a transactional SQLite graph.",
      "Adaptive retrieval combines FTS/BM25, graph proximity, token budgets, and strict schemas to return task-scoped context.",
      "Surfaces compact context through 9 CLI commands and 6 strict-schema MCP tools, shipped as a PyPI package.",
      "Crash-safe re-indexing: SHA-256 change detection re-parses only what changed, then swaps the index atomically so agents never read a half-built graph.",
      "Every release is gated on PR and nightly evaluation suites across 12 open-source repos (12,245 files), including Django, pandas, and Transformers.",
    ],
    challenges: [
      "Keeping a single retrieval pipeline accurate across Python, JavaScript, and TypeScript while preserving structural fidelity in the graph.",
      "Returning budget-safe context: too little misses critical dependencies, too much wastes agent tokens.",
      "Exposing the same index consistently through CLI, MCP, SDK, and a VS Code wrapper without drifting schemas.",
    ],
    lessons: [
      "Graph structure captures relationships that pure text search cannot. Even shallow graph proximity surfaces context keyword matching misses.",
      "Strict response schemas make agent tooling reliable; free-form dumps create brittle consumers.",
      "Local-first indexing keeps agent context fast and private without shipping whole repositories to a model.",
    ],
  },
  {
    slug: "devcode",
    year: "2026",
    title: "DevCode",
    tagline:
      "Agentic coding harness in Rust, in the class of Claude Code and OpenCode: ask, plan, and build profiles, with test, lint, and compiler gates before a change counts as done.",
    tech: ["Rust", "TUI", "OpenAI-compatible APIs", "NVIDIA NIM"],
    tags: ["Developer Tools", "Systems", "AI/ML"],
    links: [{ type: "source", url: "https://github.com/RishiiShah/DevCode" }],
    featured: true,
  },
  {
    slug: "composur",
    caseStudy: {
      problem: "Mock interview tools give vague feedback that drifts from one session to the next.",
      built: "RAG over a curated question corpus, Gemini strict-schema grading, and a Go verdict engine.",
      result: "Grades 8 interview types with exact-quote citations and server-side weighted verdicts.",
    },
    year: "2026",
    title: "Composur",
    tagline:
      "AI mock interview platform that grades like a panel would: grounded questions, cited evidence, and weighted verdicts computed on the server.",
    tech: ["Go", "TypeScript", "Next.js", "PostgreSQL", "pgvector", "Gemini", "AWS S3"],
    tags: ["Full-stack", "Backend", "AI/ML"],
    impact:
      "Live AI interviews grounded in a curated question corpus via pgvector RAG, graded on structure, clarity, depth, and ownership with exact-quote citations, and recorded straight to S3 in 5 MiB chunks.",
    links: [{ type: "demo", url: "https://composur.tech" }],
    featured: true,
    metrics: [
      { label: "Interview types", value: "8" },
      { label: "Prompt budget", value: "256 KiB" },
      { label: "Recording memory cap", value: "32 MiB" },
      { label: "Upload chunk", value: "5 MiB" },
      { label: "Rate-limited endpoint types", value: "4" },
    ],
    problem:
      "Interview practice tools either give generic AI feedback or none at all. Scores drift between sessions, and nothing ties a verdict back to what the candidate actually said.",
    architectureNotes: [
      "Questions come from a curated corpus through RAG over pgvector, with idempotent ingestion and a retrieval verification script, so interviews stay grounded instead of improvised.",
      "Gemini returns strict JSON Schema output with exact-quote citations; the Go server computes weighted verdicts across structure, clarity, depth, and ownership, and a cleanup job removes invalid scores.",
      "Recordings upload directly to S3 as 5 MiB multipart chunks with retry and part reconciliation, capping in-browser memory at 32 MiB per recording.",
      "Postgres-backed rate limits, CSRF checks, and per-user presigned S3 keys protect 4 endpoint types.",
    ],
    challenges: [
      "Long interviews overflow the model context. Fitting them into a 256 KiB prompt budget meant keeping current evidence, dropping whole older exchanges, and telling the model what was omitted.",
      "Model graders drift. Strict schemas plus a required exact quote for every claim made scores checkable rather than vibes.",
      "Browser recording of a long session can exhaust memory; streaming chunks straight to S3 kept the footprint flat.",
    ],
    lessons: [
      "Schema-enforced AI outputs are dramatically more reliable than parsing free-text prose.",
      "Citations make AI grading auditable: a quote either exists in the transcript or it doesn't.",
      "Drop whole exchanges, never half of one. A truncated answer is worse evidence than a missing one, as long as the model knows it is missing.",
    ],
  },
  {
    slug: "traffic-violation-detection",
    caseStudy: {
      problem: "Ticketing traffic violations by hand does not scale and leaves weak evidence.",
      built: "YOLO12-X and ByteTrack, firing checks only when a vehicle crosses a virtual line, with LLM plate OCR.",
      result: "93.76% end to end, with PDF challans sent by SMS. Published at IEEE ICICIS 2025.",
    },
    year: "2025",
    title: "Traffic Violation Detection & Automated Ticketing",
    tagline:
      "Computer vision backend pipeline for red-light, helmet, and speeding detection with OCR, PDF challans, cloud storage, and SMS delivery.",
    tech: [
      "Python",
      "YOLOv12x",
      "OpenCV",
      "Groq Llama-4",
      "Django",
      "Twilio",
      "AWS S3",
    ],
    tags: ["MLOps", "Systems", "Research"],
    impact:
      "Modular Python pipeline coordinating detection workflows through OCR, validation, PDF generation, AWS S3 storage, and Twilio SMS into an automated ticketing workflow.",
    links: [
      {
        type: "source",
        url: "https://github.com/RishiiShah/Traffic",
      },
      { type: "paper", url: "https://ieeexplore.ieee.org/document/11371065/" },
    ],
    featured: false,
    metrics: [
      { label: "End-to-End Accuracy", value: "93.76%" },
      { label: "Vehicle Detection", value: "97.56%" },
      { label: "Helmet Detection", value: "93.26%" },
      { label: "Plate Extraction", value: "92.7%" },
      { label: "Plate Detection", value: "98%" },
      { label: "YOLO12-X mAP@50-95", value: "90.61%" },
    ],
    problem:
      "Automate traffic violation detection and evidence-backed ticketing at scale by detecting multiple violation types from live video feeds and delivering verifiable digital challans.",
    role: "Co-author. Built the OCR step (Llama 4 Scout vision, a retry on the next sharpest frame, and regex checks for Indian plates) and helped fine-tune YOLO12-X, the best of 5 YOLO11/YOLO12 variants.",
    architectureNotes: [
      "Integrated Llama 4 Scout via Groq for license plate OCR, regex-based plate validation, vehicle registration verification, Jinja2/pdfkit document generation, AWS S3 storage, and Twilio messaging.",
      "Violation checks fire only when a tracked vehicle crosses a virtual line instead of on every frame of 60 fps video, cutting wasted compute and duplicate tickets. ByteTrack keeps per-vehicle state across frames.",
      "YOLOv12x fine-tuned on a custom traffic dataset covering red light jumping, speeding, helmet-less riding, missing insurance, and pollution non-compliance.",
    ],
    challenges: [
      "Real-time detection under uncontrolled lighting, weather variations, and diverse camera angles.",
      "Speed estimation from video alone required pixel-to-distance calibration across successive frames to convert tracked movement into real-world km/h.",
      "Vision-model plate reads are not deterministic; when Llama-4 Scout cannot return a definitive answer, the pipeline retries with the sharpest successive frame after the violation.",
    ],
    lessons: [
      "ANPR must validate through multiple stages (vision extraction, regex, and structural checks) because raw model predictions frequently contain errors.",
      "Evidence collection and notification are as important as detection accuracy; a perfect detector creates no value if frames are lost or SMS delivery is unreliable.",
      "Duplicate-ticket suppression and per-vehicle state are required for trustworthy automated enforcement over long video streams.",
    ],
  },
  {
    slug: "wgan-gp-financial-timeseries",
    caseStudy: {
      problem: "Financial series are scarce and noisy, so forecasters overfit and miss rare events.",
      built: "A 264K-parameter conditional WGAN-GP, causal TCN plus stacked LSTM, generating AAPL market series.",
      result: "Forecast error fell from 2.07% to 1.15% MAPE. First-author chapter, Wiley 2026.",
    },
    year: "2025",
    title: "Synthetic Financial Time Series via WGAN-GP",
    tagline:
      "Conditional WGAN-GP that synthesizes realistic stock market sequences, nearly halving a forecaster's error when mixed into its training set.",
    tech: ["Python", "PyTorch", "NumPy", "Pandas"],
    tags: ["MLOps", "Research"],
    links: [{ type: "paper", url: "https://onlinelibrary.wiley.com/doi/10.1002/9781394357789.ch34" }],
    impact:
      "Augmenting a real-data-only LSTM with GAN-generated OHLC, adjusted-close and volume sequences cut AAPL forecasting error from 2.07% to 1.15% MAPE, while matching the real series' Hurst exponent (0.7624 vs. 0.7626).",
    featured: false,
    metrics: [
      { label: "Forecast MAPE", value: "2.07% → 1.15%" },
      { label: "Hurst exponent, real 0.7626", value: "0.7624" },
      { label: "Correlation-matrix distance", value: "0.0107" },
      { label: "Generator parameters", value: "264K" },
      { label: "Pearson correlation", value: ">0.80" },
      { label: "Training epochs", value: "3,000" },
    ],
    problem:
      "Financial time-series datasets are scarce, noisy, and often proprietary. Training robust forecasters on limited historical data produces overfit models that miss regime changes and rare events.",
    role: "First author. Designed and implemented the full pipeline: WGAN-GP architecture, 3000-epoch training, synthetic-data filtering, and downstream prediction evaluation on unseen data.",
    architectureNotes: [
      "Conditional Wasserstein GAN with gradient penalty plus mean-variance matching, not a vanilla GAN. It stabilizes 3,000 epochs of adversarial training on high-variance series where vanilla GANs collapse.",
      "Causal TCN layers feed stacked LSTMs, so the generator never sees the future while still learning long-range structure across 6 market features modeled as conditional sequences.",
      "Generator concatenates past market windows with noise, then runs multi-head attention, temporal convolution blocks, two LSTM layers, and a GRU before a dense head. The critic is a Conv1D plus LeakyReLU stack trained 5 times per generator step with AdamW.",
      "Trained on AAPL daily data (Open, High, Low, Close, Adjusted Close, Volume) preprocessed with log returns and a hybrid standard plus min-max scaling scheme. Synthetic sequences are validated with Pearson, Spearman, and R-squared before being mixed into training sets.",
    ],
    challenges: [
      "Vanilla GAN training collapses on long financial time series. Wasserstein loss with gradient penalty was required for stable training over 3000 epochs.",
      "Validating synthetic quality needs multiple statistical measures. Visual plausibility alone is not sufficient; Pearson, Spearman, and R-squared were the real signal.",
      "Volume barely correlates with price features, making it the hardest series to synthesize; it had to be scaled and processed separately from the price columns.",
    ],
    lessons: [
      "Synthetic data augmentation is real and measurable: forecasting error fell from 2.07% to 1.15% MAPE with no change to the forecaster itself.",
      "GANs are temperamental. Training the critic 5 times per generator step with AdamW and Wasserstein loss made training dramatically more stable than the defaults.",
      "Spearman correlation exceeding Pearson was the tell that the generator produced varied scales while preserving trend, which is exactly what augmentation needs.",
    ],
  },
  {
    slug: "jarvis-voice-assistant",
    caseStudy: {
      problem: "Smart speakers fumble complex requests and are opaque about voice data.",
      built: "A wake-word pipeline, guarded Llama 3.1 8B on Groq, and Pi GPIO control over Azure IoT Hub.",
      result: "A four-module assistant that runs a home end to end, privacy-first. Published at ISTE 2025.",
    },
    year: "2025",
    title: "JARVIS: Voice Assistant & Smart Home Automation",
    tagline:
      "Voice assistant with smart home automation: wake-word speech pipeline, Groq-hosted Llama 3.1 8B query processing, and Azure IoT Hub device control through Raspberry Pi GPIO.",
    tech: [
      "Python",
      "Django",
      "Groq API",
      "SQLite",
      "Raspberry Pi",
      "Speech Recognition",
      "Azure IoT Hub",
    ],
    tags: ["Full-stack", "Systems", "Research"],
    impact:
      "End-to-end voice-controlled home automation across four modules with secure cloud-edge device messaging and privacy-first handling of voice commands.",
    links: [
      { type: "source", url: "https://github.com/RishiiShah/Jarvis" },
      {
        type: "paper",
        url: "https://www.researchgate.net/profile/Vijay-Shelake/publication/393335295_Next-Gen_Predictive_Maintenancepage310_320/links/686616a5e4632b045dc9754a/Next-Gen-Predictive-Maintenancepage310-320.pdf#page=141",
      },
    ],
    featured: true,
    metrics: [
      { label: "Modules", value: "4" },
      { label: "LLM", value: "Llama 3.1 8B" },
      { label: "IoT Platform", value: "Azure IoT Hub" },
      { label: "Edge Device", value: "Pi 3B+" },
    ],
    problem:
      "Commercial smart-home assistants handle simple commands well but their limited natural language understanding fails on complex requests, and they are opaque about how voice data is stored and handled.",
    role: "End-to-end build: Django backend with authentication via django-allauth, Groq API integration for LLM inference, Raspberry Pi 3B+ device control, Azure IoT Hub messaging, and the wake-word speech pipeline.",
    architectureNotes: [
      "Four modules: deterministic keyword tasks, multi-threaded math and reminder handling, LLM query processing, and home automation. The wake word JARVIS triggers the speech pipeline after noise filtering.",
      "LLM queries are forwarded with guard prompts to Llama 3.1 8B hosted on Groq; prompt engineering filters harmful context and prevents exposure of private data before responses reach the user.",
      "Home automation commands flow through Azure IoT Hub to a Raspberry Pi 3B+ that toggles appliances via GPIO pins, with device state mirrored in a database and voice commands never cached on device.",
    ],
    challenges: [
      "Latency between question and response directly affects how natural the interaction feels; preloading common tasks and keeping deterministic commands out of the LLM path were the key mitigations.",
      "Speech recognition degrades in noisy environments and with diverse accents; spectral filtering and noise gating before wake-word detection materially improved recognition.",
      "Securing the device control path required per-device Azure IoT Hub configuration and account-gated access so only trusted users can drive appliances.",
    ],
    lessons: [
      "Deterministic fast paths for common commands (calculations, reminders, app launches) keep the assistant responsive without paying LLM cost on every query.",
      "Privacy is a design constraint, not a feature. Deciding never to persist voice commands shaped the entire pipeline.",
      "A managed IoT message bus beats ad-hoc sockets for device control reliability, especially across flaky home networks.",
    ],
  },
  {
    slug: "discord-admin-bot",
    year: "2023",
    title: "Discord Bot with Admin Privileges",
    tagline:
      "Moderation-first Discord bot with role-scoped commands, audit trails, and reversible actions.",
    tech: ["Node.js", "discord.js"],
    tags: ["Systems", "Backend", "Open Source"],
    impact:
      "Reduces moderator workload by 70% through automated moderation signals, reversible actions with audit trails, and permission-scoped command routing.",
    links: [{ type: "source", url: "https://github.com/RishiiShah/Discord-Bot" }],
    featured: false,
  },
  {
    slug: "music-genre-detection",
    caseStudy: {
      problem: "Accurate genre models are usually too heavy to serve cheaply in real time.",
      built: "Librosa MFCC features into a 2-layer Bi-LSTM, then post-training quantization.",
      result: "98.73% accuracy, with a model 15% smaller and 22% faster at inference.",
    },
    year: "2024",
    title: "Music Genre Detection System",
    tagline:
      "Bi-LSTM ML pipeline using Librosa features achieving 98.73% accuracy with lightweight inference.",
    tech: ["Python", "TensorFlow", "Librosa", "NumPy", "Pandas", "Scikit-learn", "Streamlit"],
    tags: ["MLOps"],
    impact:
      "Production-grade audio genre classifier achieving 98.73% accuracy while reducing model size by 15% and improving inference speed by 22%.",
    links: [{ type: "source", url: "https://github.com/RishiiShah/Music" }],
    featured: false,
    metrics: [
      { label: "Accuracy", value: "98.73%" },
      { label: "Model Size", value: "-15%" },
      { label: "Inference Speed", value: "+22%" },
      { label: "Genres", value: "10" },
    ],
    problem:
      "Music genre classification needs fast inference for streaming apps, but most published research models are too large to deploy cheaply. The goal was a high-accuracy Bi-LSTM that could run in near-real-time on commodity hardware.",
    role: "Built the full pipeline: feature extraction (MFCC plus spectral features via Librosa), Bi-LSTM architecture in TensorFlow, training loop, post-training quantization, and a Streamlit demo app.",
    architectureNotes: [
      "Librosa extracts MFCC coefficients plus spectral centroid and rolloff. Features are normalized and fed into a 2-layer Bi-LSTM with dropout between layers.",
      "Post-training quantization shrinks the model by 15% and speeds inference by 22% at negligible accuracy cost. Deploy-time is materially better.",
      "Streamlit demo app uploads audio, extracts features on the fly, runs inference, and shows per-genre probability plus a confidence spark chart.",
    ],
    challenges: [
      "Audio lengths vary widely across the dataset. Fixed-window feature extraction drops information, but variable-length sequences were too slow for real-time use.",
      "Overlapping genres (pop versus rock, reggae versus ska) share spectral signatures. Rebalanced sampling and confusion-matrix-driven class reweighting were needed to classify reliably.",
      "Streamlit with a large Keras model has ugly cold-start UX. Post-training quantization plus lazy loading fixed it.",
    ],
    lessons: [
      "MFCC plus handcrafted spectral features beat raw spectrograms for this task and trained in a fraction of the time.",
      "Post-training quantization is almost free accuracy-wise and materially improves deployment UX. It should be the default, not an optimization.",
      "Data balance matters more than model capacity for overlapping-class classification. Spend time on sampling before spending it on architecture.",
    ],
  },
  {
    slug: "movie-recommendation-system",
    year: "2023",
    title: "Movie Recommendation System",
    tagline:
      "TMDB-based recommendation engine using cosine similarity across 5000+ films.",
    tech: ["Python", "Streamlit", "NumPy", "Pandas", "Scikit-learn"],
    tags: ["MLOps"],
    impact:
      "Content-based recommendation system enabling discovery from 5000+ films with zero cold-start and interpretable similarity reasoning.",
    links: [
      { type: "source", url: "https://github.com/RishiiShah/Movie-Recommendation-System" },
    ],
    featured: false,
  },
  {
    slug: "ar-interaction-platform",
    year: "2023",
    title: "AR Product Visualization Platform",
    tagline:
      "Augmented reality platform with Google PaLM 2 chatbot for product visualization and support.",
    tech: ["Python", "Streamlit", "Bootstrap", "Google PaLM 2", "Google Model Renderer"],
    tags: ["Full-stack", "Systems"],
    impact:
      "Unified product discovery platform enabling customers to visualize 3D products in AR while receiving real-time AI-driven support.",
    links: [{ type: "source", url: "https://github.com/RishiiShah/InteractiQ" }],
    featured: false,
  },
  {
    slug: "banking-system-bluej",
    year: "2022",
    title: "Banking System (Early Project)",
    tagline:
      "Java OOP banking simulator with runtime accounts, auth, and core banking operations.",
    tech: ["Java", "BlueJ"],
    tags: ["Systems", "Backend"],
    impact:
      "Learner-focused banking simulator supporting account lifecycle in-memory with age-based restrictions and validation-first UX.",
    featured: false,
  },
];

// ─── AI/ML lab ────────────────────────────────────────────────────────────────

export type PipelineStage = { label: string; detail: string };

/** How data moves through a project, stage by stage. Keyed by project slug. */
export const pipelines: Partial<Record<Project["slug"], PipelineStage[]>> = {
  "traffic-violation-detection": [
    { label: "Live video", detail: "60 fps feeds; checks fire only when a vehicle crosses a virtual line" },
    { label: "YOLO12-X", detail: "Best of 5 YOLO11/12 variants for red lights, helmets and speeding" },
    { label: "ByteTrack", detail: "Per-vehicle state and duplicate-ticket suppression" },
    { label: "Llama 4 Scout", detail: "Plate OCR, retried on the next sharpest frame, regex-checked" },
    { label: "Challan", detail: "PDF evidence to S3, delivered by Twilio SMS" },
  ],
  "wgan-gp-financial-timeseries": [
    { label: "Market windows", detail: "6 AAPL features modeled as conditional sequences" },
    { label: "Causal TCN", detail: "Temporal convolutions that never see the future" },
    { label: "Stacked LSTM", detail: "Long-range structure in a 264K-parameter generator" },
    { label: "WGAN-GP critic", detail: "Gradient penalty plus mean-variance matching" },
    { label: "Augment", detail: "Synthetic sequences join the LSTM forecaster's training" },
  ],
  "music-genre-detection": [
    { label: "Audio clip", detail: "Uploaded track, features extracted on the fly" },
    { label: "Librosa", detail: "MFCCs plus spectral centroid and rolloff" },
    { label: "Bi-LSTM", detail: "Two bidirectional layers with dropout" },
    { label: "Quantize", detail: "Post-training quantization for cheap serving" },
    { label: "Streamlit", detail: "Per-genre probabilities and confidence" },
  ],
  "jarvis-voice-assistant": [
    { label: "Wake word", detail: "“JARVIS”, after noise filtering" },
    { label: "Speech to text", detail: "Spectral filtering for accents and noisy rooms" },
    { label: "Fast path", detail: "Math, reminders and apps skip the LLM entirely" },
    { label: "Llama 3.1 8B", detail: "On Groq, behind guard prompts for privacy" },
    { label: "Home", detail: "Azure IoT Hub to Raspberry Pi GPIO" },
  ],
  "csegraph": [
    { label: "Repository", detail: "Python, JavaScript and TypeScript sources" },
    { label: "Tree-sitter", detail: "Symbols, imports, calls and tests into a SQLite graph" },
    { label: "FTS5 · BM25", detail: "Keyword search fused with graph proximity" },
    { label: "Token budget", detail: "Only the context the task actually needs" },
    { label: "MCP tools", detail: "Served to coding agents over 6 tools and a CLI" },
  ],
  "composur": [
    { label: "Question corpus", detail: "Curated questions, ingested idempotently into pgvector" },
    { label: "RAG", detail: "Grounded questions retrieved per interview type" },
    { label: "Live interview", detail: "Recorded in 5 MiB chunks straight to S3" },
    { label: "Prompt budget", detail: "Older exchanges dropped whole to fit 256 KiB" },
    { label: "Verdict", detail: "Gemini strict schema, exact quotes, weighted in Go" },
  ],
};

// ─── Publications ─────────────────────────────────────────────────────────────

export interface PublicationLink {
  type: "paper" | "journal" | "source" | "demo";
  url: string;
}

export interface Publication {
  title: string;
  venue: string;
  publisher?: string;
  year: number;
  publishedAt?: string;
  authors: string[];
  links?: PublicationLink[];
  projectSlug?: Project["slug"];
  abstract?: string;
  featured?: boolean;
}

export const publications: Publication[] = [
  {
    title:
      "Intelligent Traffic Surveillance: A Vision-Based System for Detecting Traffic Rule Violations",
    venue: "2nd International Conference on Integration of Computational Intelligent System (ICICIS)",
    publisher: "IEEE",
    year: 2025,
    publishedAt: "September 2025",
    authors: [
      "Harsh Samant",
      "Kush Doshi",
      "Rishabh Shah",
      "Shreevardhan Bhosale",
      "Dashrath Kale",
    ],
    abstract:
      "This paper proposes an intelligent, vision-based traffic surveillance system designed to automatically detect, classify and report violations like red light jumping, speeding, helmet-less riding, lack of valid insurance, and non-compliance of pollution control. The system utilizes a custom-trained YOLOv12 object detection algorithm, integrating real-time object tracking with license plate extraction via vision-based models and OCR. Experimental evaluation achieves 93.76% overall accuracy across multiple test cases.",
    projectSlug: "traffic-violation-detection",
    featured: false,
    links: [{ type: "paper", url: "https://ieeexplore.ieee.org/document/11371065/" }],
  },
  {
    title:
      "Bridging Financial Data Gaps with WGAN-GP: Generating Synthetic Time Series for Robust Models",
    venue:
      "Explainable Artificial Intelligence, Volume 2: Bridging Concepts, Applications, and Future Challenges (Ch. 34, pp. 739-754)",
    publisher: "Wiley · Scrivener Publishing",
    year: 2026,
    publishedAt: "2026",
    authors: [
      "Rishabh Shah",
      "Fayed Hakim",
      "Armaan Attar",
      "Harsh Samant",
      "Nilesh Patil",
      "Chinmay Raut",
    ],
    abstract:
      "We propose a methodology to synthesize financial time series data using a Wasserstein Generative Adversarial Network with Gradient Penalty (WGAN-GP), demonstrating the ability to recreate real-world data and augment available datasets. The framework enhances predictive model capabilities by 0.9% in accuracy, leading to more reliable forecasting and improved event classification, including identification of rare events such as recessions or pandemics.",
    projectSlug: "wgan-gp-financial-timeseries",
    featured: true,
    links: [{ type: "paper", url: "https://onlinelibrary.wiley.com/doi/10.1002/9781394357789.ch34" }],
  },
  {
    title: "JARVIS: Voice Assistant with Smart Home Automation",
    venue: "ISTE Journal, Vol. 48 (2025), p. 130 · International Conference on STEM for Sustainable Development",
    year: 2025,
    publishedAt: "June 2025",
    authors: ["Rishabh Shah", "Alan George", "Yukta Saraf", "Rujuta Jariwala"],
    abstract:
      "This paper explores the integration of virtual assistant technology with home automation systems. JARVIS leverages NLP to understand user requests and perform tasks such as information retrieval, media control, and mathematical calculations. We utilize AI and NLP libraries for improving speech recognition, utilizing Raspberry Pi 3B+ for IoT device control. The system prioritizes user security by ensuring data privacy and is deployed over the Internet for home automation.",
    projectSlug: "jarvis-voice-assistant",
    featured: false,
    links: [
      {
        type: "paper",
        url: "https://www.researchgate.net/profile/Vijay-Shelake/publication/393335295_Next-Gen_Predictive_Maintenancepage310_320/links/686616a5e4632b045dc9754a/Next-Gen-Predictive-Maintenancepage310-320.pdf#page=141",
      },
      {
        type: "journal",
        url: "https://www.researchgate.net/profile/Vijay-Shelake/publication/393335295_Next-Gen_Predictive_Maintenancepage310_320/links/686616a5e4632b045dc9754a/Next-Gen-Predictive-Maintenancepage310-320.pdf",
      },
    ],
  },
];
