import React, { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import { BlogList, BlogPost } from "./Blog";
import { findPost, rule } from "./blog";

// Color themes. Each drives the CSS variables set on the root element.
//   accent = ALL-CAPS section/job/project headings
//   label  = sub-labels ending in ":" (Description:, Tech Stack:, ...)
//   meta   = subtitle lines with " | " (company/date/location)
//   link   = URLs and email addresses
//   tabActiveBg/tabActiveText = the highlighted tab
const THEMES = {
  "Catppuccin Mocha": {
    bg: "#1e1e2e",
    border: "#313244",
    text: "#cdd6f4",
    muted: "#6c7086",
    accent: "#a6e3a1",
    label: "#89b4fa",
    meta: "#fab387",
    link: "#89dceb",
    tabActiveBg: "#cba6f7",
    tabActiveText: "#1e1e2e",
  },
  "Catppuccin Latte": {
    bg: "#eff1f5",
    border: "#ccd0da",
    text: "#4c4f69",
    muted: "#8c8fa1",
    accent: "#40a02b",
    label: "#1e66f5",
    meta: "#fe640b",
    link: "#04a5e5",
    tabActiveBg: "#8839ef",
    tabActiveText: "#eff1f5",
  },
  Classic: {
    bg: "#000000",
    border: "#374151",
    text: "#d1d5db",
    muted: "#6b7280",
    accent: "#4ade80",
    label: "#60a5fa",
    meta: "#fbbf24",
    link: "#22d3ee",
    tabActiveBg: "#ffffff",
    tabActiveText: "#000000",
  },
  Dracula: {
    bg: "#282a36",
    border: "#44475a",
    text: "#f8f8f2",
    muted: "#6272a4",
    accent: "#50fa7b",
    label: "#ff79c6",
    meta: "#ffb86c",
    link: "#8be9fd",
    tabActiveBg: "#bd93f9",
    tabActiveText: "#282a36",
  },
  "Gruvbox Dark": {
    bg: "#282828",
    border: "#504945",
    text: "#ebdbb2",
    muted: "#928374",
    accent: "#b8bb26",
    label: "#83a598",
    meta: "#fe8019",
    link: "#8ec07c",
    tabActiveBg: "#fabd2f",
    tabActiveText: "#282828",
  },
  Nord: {
    bg: "#2e3440",
    border: "#434c5e",
    text: "#d8dee9",
    muted: "#616e88",
    accent: "#a3be8c",
    label: "#81a1c1",
    meta: "#ebcb8b",
    link: "#8fbcbb",
    tabActiveBg: "#88c0d0",
    tabActiveText: "#2e3440",
  },
  "Tokyo Night": {
    bg: "#1a1b26",
    border: "#292e42",
    text: "#c0caf5",
    muted: "#565f89",
    accent: "#9ece6a",
    label: "#bb9af7",
    meta: "#e0af68",
    link: "#7dcfff",
    tabActiveBg: "#7aa2f7",
    tabActiveText: "#1a1b26",
  },
};
const THEME_NAMES = Object.keys(THEMES);
const DEFAULT_THEME = "Catppuccin Mocha";

// Renders a skill category as `tree`-style output for the Skills tab:
//   [["group", "tool, tool"], ...] -> "├── group      tool, tool"
const skillTree = (items) =>
  items.map(([group, tools], i) => {
    const branch = i === items.length - 1 ? "└──" : "├──";
    return `  ${branch} ${group.padEnd(14)} ${tools}`;
  });

// Emails, http(s) URLs, and bare domains like linkedin.com/in/... in content
// lines. One capture group so String.split() keeps the matches.
const LINK_RE =
  /([\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/[^\s]+|\b(?:www\.)?[\w-]+\.(?:com|io|dev|org|net|ai)(?:\/[^\s]*)?)/;


// Projects tab renders as text + a clickable preview card per entry.
// Swap `image` for a real screenshot in public/projects/ and `href` for the
// project's live link when available.
const projects = [
  {
    title: "[1] Codebase RAG - AST-Aware Hybrid Code Q&A",
    href: "https://codebase-rag-609251500413.us-central1.run.app",
    image: "/projects/codebase-rag.svg",
    lines: [
      "Description:",
      "  LLM Q&A system over a real codebase (Flask) with AST-aware",
      "  chunking, hybrid retrieval, and a measured eval harness.",
      "",
      "Tech Stack:",
      "  Python, tree-sitter, Qdrant, BM25, Ollama",
      "",
      "Highlights:",
      "  • AST-aware chunking (tree-sitter) raised whole-unit",
      "    containment (contain@5) from 33% to 82%",
      "  • Fused dense embeddings (Qdrant) with BM25 via RRF, lifting",
      "    recall@5 from 84% to 92%",
      "  • Measured with a 51-question, commit-pinned eval harness",
    ],
  },
  {
    title: "[2] Full-Stack E-Commerce Platform",
    href: "https://github.com/thuyavan00",
    image: "/projects/ecommerce.svg",
    lines: [
      "Description:",
      "  E-commerce platform with an optimized storefront and secure",
      "  checkout, integrating PayPal for transactions.",
      "",
      "Tech Stack:",
      "  React, Node, Express, MongoDB",
      "",
      "Highlights:",
      "  • Improved page load times by 40%",
      "  • Enabled transactions via PayPal API at a 1% failure rate",
      "  • Cut checkout/authentication errors by 30%",
    ],
  },
  {
    title: "[3] Real-Time Document Collaboration Tool",
    href: "https://github.com/thuyavan00",
    image: "/projects/doc-collab.svg",
    lines: [
      "Description:",
      "  Collaborative document editor with real-time multi-user",
      "  editing powered by WebSockets and Operational Transform.",
      "",
      "Tech Stack:",
      "  NestJS, WebSockets, PostgreSQL, Redis",
      "",
      "Highlights:",
      "  • Supports 50+ concurrent users with WebSockets",
      "  • Reduced edit conflicts by 70% using Operational Transform",
    ],
  },
  {
    title: "[4] AI-Powered Job Agent Builder",
    href: "https://github.com/thuyavan00",
    image: "/projects/job-agent.svg",
    lines: [
      "Description:",
      "  AI-driven career assistant that generates resumes and cover",
      "  letters tailored to specific job postings.",
      "",
      "Tech Stack:",
      "  NestJS, React, OpenAI, PostgreSQL",
      "",
      "Highlights:",
      "  • Generates tailored resumes and cover letters from postings",
      "  • Reduced drafting time by 80% for end-users",
    ],
  },
];

const TABS = ["About", "Skills", "Projects", "Experience", "Blog", "Contact"];
const SITE_TITLE = "Thuyavan K Manoharan";

// URL routing: "/" is About, "/skills" etc. are the other tabs, and
// "/blog/<slug>" is a single post. Unknown paths fall back to About.
const tabPath = (tab) => (tab === "About" ? "/" : `/${tab.toLowerCase()}`);
const parsePath = (pathname) => {
  const [first = "", slug] = pathname.split("/").filter(Boolean);
  const tab = TABS.find((t) => t.toLowerCase() === first.toLowerCase());
  if (tab === "Blog") return { tab, slug: slug ? decodeURIComponent(slug) : null };
  return { tab: tab || "About", slug: null };
};

const TerminalPortfolio = () => {
  const [path, setPath] = useState(() => window.location.pathname);
  const { tab: activeTab, slug } = parsePath(path);
  const contentRef = useRef(null);

  // Back/forward buttons
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const post = slug && findPost(slug);
    document.title = post
      ? `${post.title} | ${SITE_TITLE}`
      : activeTab === "About"
        ? SITE_TITLE
        : `${activeTab} | ${SITE_TITLE}`;
  }, [activeTab, slug]);

  const navigate = (to) => {
    if (to !== window.location.pathname) {
      window.history.pushState(null, "", to);
      setPath(to);
    }
    contentRef.current?.scrollTo(0, 0);
  };
  const [themeName, setThemeName] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved && THEMES[saved]) return saved;
    } catch {
      // localStorage unavailable (e.g. private mode) — fall back to default
    }
    return DEFAULT_THEME;
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const theme = THEMES[themeName] || THEMES[DEFAULT_THEME];

  const selectTheme = (name) => {
    setThemeName(name);
    setMenuOpen(false);
    try {
      localStorage.setItem("portfolio-theme", name);
    } catch {
      // ignore persistence failure
    }
  };

  // CSS variables consumed by the theme-aware classes in index.css.
  const themeVars = {
    "--bg": theme.bg,
    "--border": theme.border,
    "--text": theme.text,
    "--muted": theme.muted,
    "--accent": theme.accent,
    "--label": theme.label,
    "--meta": theme.meta,
    "--link": theme.link,
    "--tab-active-bg": theme.tabActiveBg,
    "--tab-active-text": theme.tabActiveText,
  };

  const tabContent = {
    About: [
      "",
      "  ████████╗██╗  ██╗██╗   ██╗██╗   ██╗ █████╗ ██╗   ██╗ █████╗ ███╗   ██╗",
      "  ╚══██╔══╝██║  ██║██║   ██║╚██╗ ██╔╝██╔══██╗██║   ██║██╔══██╗████╗  ██║",
      "     ██║   ███████║██║   ██║ ╚████╔╝ ███████║██║   ██║███████║██╔██╗ ██║",
      "     ██║   ██╔══██║██║   ██║  ╚██╔╝  ██╔══██║╚██╗ ██╔╝██╔══██║██║╚██╗██║",
      "     ██║   ██║  ██║╚██████╔╝   ██║   ██║  ██║ ╚████╔╝ ██║  ██║██║ ╚████║",
      "     ╚═╝   ╚═╝  ╚═╝ ╚═════╝    ╚═╝   ╚═╝  ╚═╝  ╚═══╝  ╚═╝  ╚═╝╚═╝  ╚═══╝",
      "",
      "  Thuyavan K Manoharan",
      "  AI Engineer | Agentic LLM & RAG Systems | Production Backend & Infra",
      "  https://github.com/thuyavan00",
      "",
      rule,
      "",
      "  location:       Chennai, TN, India",
      "  email:          kannanthuyavan@gmail.com",
      "  phone:          +91 8825930117",
      "  linkedin:       linkedin.com/in/thuyavankannan",
      "",
      rule,
      "  about:",
      "  AI engineer who builds agentic LLM and RAG systems with",
      "  production-grade engineering behind them: grounded citations,",
      "  deterministic safety gates, and quality enforced by evaluation",
      "  harnesses in CI, not demos. Backed by experience running a 20+",
      "  microservice healthcare platform in production at 99.9% uptime.",
      rule,
      "",
      "  education:",
      "  • Master of Science, Computer Science - The University of Western Ontario (Sep 2022 - Apr 2024)",
      "  • GPA: 4.0/4.0",
      "  • Bachelor of Engineering, Computer Science - Loyola ICAM College of Engineering and Technology (Sep 2017 - Apr 2021)",
      "  • GPA: 8.1/10",
      "",
      rule,
    ],
    Skills: [
      "",
      "  $ tree ~/skills",
      "",
      "  AI / LLM",
      ...skillTree([
        ["agents", "LangGraph, agentic workflows, structured output"],
        ["retrieval", "RAG, pgvector, Qdrant, BM25, Reciprocal Rank Fusion"],
        ["serving", "LiteLLM, vLLM, Ollama"],
        ["providers", "OpenAI & Anthropic APIs"],
        ["quality", "LLM evaluation & guardrails, Langfuse"],
      ]),
      "",
      "  BACKEND",
      ...skillTree([
        ["python", "FastAPI, Pydantic"],
        ["typescript", "NestJS, React"],
        ["java", "Spring Boot"],
      ]),
      "",
      "  DATA & MESSAGING",
      ...skillTree([
        ["databases", "PostgreSQL, Redis / Valkey"],
        ["messaging", "RabbitMQ"],
        ["healthcare", "FHIR R4, SNOMED CT, ICD-10, LOINC"],
      ]),
      "",
      "  INFRA & QUALITY",
      ...skillTree([
        ["containers", "Docker"],
        ["cloud / iac", "AWS, Terraform"],
        ["ci/cd", "GitHub Actions"],
        ["observability", "OpenTelemetry, Prometheus, Langfuse"],
        ["security", "JWT / JWKS, RBAC"],
        ["os", "Linux"],
      ]),
      "",
    ],
    Experience: [
      "",
      rule,
      "  FULL-STACK ENGINEER",
      "  Fractorize Software Inc. | Jul 2025 - Present | Chennai, TN",
      rule,
      "",
      "  CDS Agent - agentic AI clinical decision support (pilot):",
      "    • Built a LangGraph + FastAPI agent that reads a patient's",
      "      FHIR R4 history and the doctor's note, then streams cited",
      "      treatment suggestions into the EHR for clinician review",
      "      (human-in-the-loop)",
      "    • Built hybrid RAG (Postgres full-text + pgvector, RRF) with",
      "      anti-hallucination guards: citation grounding, clinical-code",
      "      constraints, an entailment verifier and abstention",
      "    • Gated every suggestion through a deterministic safety engine",
      "      (allergy, drug-drug interaction, dose-range, contraindication",
      "      checks) and an on-prem de-identification layer so only",
      "      de-identified text reaches hosted LLMs",
      "    • Built a config-only LiteLLM gateway (Ollama, self-hosted vLLM",
      "      on GPU, Claude) with large/small model routing, structured",
      "      JSON output and fallback",
      "    • Built an eval harness (golden + red-team cases) with a CI",
      "      release gate requiring 100% safety recall and >=90% citation",
      "      validity; 294 tests, strict mypy, OpenTelemetry + Langfuse",
      "",
      "  Hospital Management Platform - microservices in production:",
      "    • Built and operated 20+ backend microservices (records,",
      "      scheduling, lab, notifications) serving multiple hospital",
      "      locations at 99.9% uptime, with a Redis cache-aside layer",
      "      on hot read paths",
      "    • Built event-driven pipelines on RabbitMQ with an HMAC-chained",
      "      audit trail, recovering 6,000+ stranded events",
      "    • Secured APIs with JWT/JWKS and facility-scoped RBAC",
      "      (390+ permissions, 70 roles)",
      "    • Provisioned AWS as code with Terraform for prod + cold-DR,",
      "      and containerized 20+ services with GitHub Actions CI,",
      "      cutting environment setup from 3h to 20min",
      "",
      rule,
      "  BACKEND ENGINEER",
      "  IIT Bombay | Nov 2019 - Jun 2020 | Chennai, TN",
      rule,
      "",
      "  Document-Sharing Platform:",
      "    • Engineered a Spring Boot document-sharing platform for",
      "      200+ users",
      "    • PostgreSQL indexing and partitioning cut query time by 50%",
      "    • Jenkins CI/CD with zero-downtime releases",
      "",
    ],
    Contact: [
      "",
      rule,
      "  CONTACT INFORMATION",
      rule,
      "",
      "  Email:",
      "      kannanthuyavan@gmail.com",
      "",
      "  GitHub:",
      "      https://github.com/thuyavan00",
      "",
      "  LinkedIn:",
      "      https://linkedin.com/in/thuyavankannan",
      "",
      "  Phone:",
      "      +91 8825930117",
      "",
      "  Location:",
      "      Chennai, TN, India",
      "",
      rule,
      "  AVAILABILITY",
      rule,
      "",
      "  Status:              Available for opportunities",
      "  Work Type:           Full-time, Contract, Freelance",
      "  Location:            Chennai (Open to remote)",
      "  Response Time:       Usually within 24 hours",
      "  Time Zone:           IST (UTC+5:30)",
      "",
      "  Feel free to reach out! I'm always happy to discuss new",
      "  projects, opportunities, or just chat about technology.",
      "",
    ],
  };

  const currentContent = tabContent[activeTab];

  // Colorize a content line based on its shape. Order matters: the first
  // matching rule wins.
  const renderLine = (line) => {
    const trimmed = line.trim();
    // ━━━ separator rules
    if (trimmed && /^━+$/.test(trimmed)) {
      return <span className="term-rule">{line}</span>;
    }
    // URLs and email addresses become real links; surrounding text is kept
    if (LINK_RE.test(line)) {
      return line.split(LINK_RE).map((part, i) => {
        // split() with one capture group puts the matches at odd indexes
        if (i % 2 === 0) return part;
        const href = part.includes("@")
          ? `mailto:${part}`
          : /^https?:\/\//.test(part)
            ? part
            : `https://${part}`;
        const external = !href.startsWith("mailto:");
        return (
          <a
            key={i}
            href={href}
            className="term-link"
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {part}
          </a>
        );
      });
    }
    // sub-labels ending in a colon (Description:, Tech Stack:, education:, ...)
    if (trimmed.endsWith(":")) {
      return <span className="term-label">{line}</span>;
    }
    // ALL-CAPS headings — no lowercase letters, not a bullet or a skill bar
    const hasLetter = /[A-Za-z]/.test(trimmed);
    const hasLower = /[a-z]/.test(trimmed);
    const hasBlock = /[█░]/.test(line);
    if (hasLetter && !hasLower && !hasBlock && !trimmed.startsWith("•")) {
      return <span className="term-heading">{line}</span>;
    }
    // subtitle lines: "Company | Dates | Location"
    if (trimmed.includes(" | ")) {
      return <span className="term-meta">{line}</span>;
    }
    return line;
  };

  return (
    <div
      className="h-screen font-mono text-sm p-8 term-root"
      style={themeVars}
    >
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Top Navigation Bar */}
        <div className="border term-panel flex-shrink-0">
          <div className="flex items-center px-4 py-2 border-b term-divider">
            {/* Theme picker */}
            <div className="relative mr-3">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className={`term-icon-btn p-1 flex items-center${
                  menuOpen ? " is-open" : ""
                }`}
                aria-label="Change color theme"
                aria-haspopup="true"
                aria-expanded={menuOpen}
                title="Change theme"
              >
                <Palette size={16} />
              </button>
              {menuOpen && (
                <>
                  {/* click-away backdrop */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div
                    className="term-menu absolute left-0 mt-2 z-20 border py-1"
                    style={{ minWidth: "190px" }}
                    role="menu"
                  >
                    {THEME_NAMES.map((name) => {
                      const t = THEMES[name];
                      const active = name === themeName;
                      return (
                        <button
                          key={name}
                          onClick={() => selectTheme(name)}
                          className="term-menu-item w-full flex items-center gap-2 px-3 py-1.5 text-left"
                          role="menuitem"
                          style={active ? { color: t.accent } : undefined}
                        >
                          <span
                            className="inline-block w-3 h-3 border"
                            style={{
                              backgroundColor: t.accent,
                              borderColor: t.border,
                            }}
                          />
                          <span>{name}</span>
                          {active && <span className="ml-auto">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center gap-1">
              {TABS.map((tab, index) => (
                <React.Fragment key={tab}>
                  <button
                    onClick={() => navigate(tabPath(tab))}
                    className={`px-3 py-1 transition-all ${
                      activeTab === tab ? "term-tab-active" : "term-tab"
                    }`}
                  >
                    {tab}
                  </button>
                  {index < TABS.length - 1 && (
                    <span className="term-muted px-1">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex-1"></div>
            <div className="term-muted text-xs">/usr/bin/portfolio</div>
          </div>
        </div>

        {/* Content Area */}
        <div
          ref={contentRef}
          className="border term-panel p-8 mt-8 flex-1 min-h-0 overflow-y-auto terminal-scroll"
        >
          {activeTab === "Blog" ? (
            slug ? (
              <BlogPost slug={slug} navigate={navigate} />
            ) : (
              <BlogList navigate={navigate} />
            )
          ) : activeTab === "Projects" ? (
            <div className="space-y-10">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="flex flex-col md:flex-row md:items-start gap-6"
                >
                  {/* Text details */}
                  <div className="flex-1 min-w-0 leading-relaxed">
                    <div className="whitespace-pre term-heading mb-1">
                      {project.title}
                    </div>
                    {project.lines.map((line, i) => (
                      <div key={i} className="whitespace-pre">
                        {renderLine(line)}
                      </div>
                    ))}
                  </div>

                  {/* Clickable preview card */}
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="term-card block flex-shrink-0 w-full md:w-60 border overflow-hidden"
                    title={`Open ${project.title.replace(/^\[\d+\]\s*/, "")}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-32 object-cover block"
                      style={{ backgroundColor: "var(--border)" }}
                    />
                    <div
                      className="flex items-center justify-between px-3 py-2 text-xs"
                      style={{ borderTop: "1px solid var(--border)" }}
                    >
                      <span className="term-muted">preview</span>
                      <span className="term-accent">open ↗</span>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-0 leading-relaxed">
              {currentContent.map((line, index) => (
                <div key={index} className="whitespace-pre">
                  {renderLine(line)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TerminalPortfolio;
