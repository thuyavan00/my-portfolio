import React, { useState } from "react";
import { Palette } from "lucide-react";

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

// Renders a 20-char proficiency bar for the Skills tab.
const makeBar = (pct) => {
  const filled = Math.round(pct / 5);
  return "█".repeat(filled) + "░".repeat(20 - filled);
};
const skillLine = (name, pct) => `  ${name.padEnd(22)} ${makeBar(pct)} ${pct}%`;

const rule =
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";

// Projects tab renders as text + a clickable preview card per entry.
// Swap `image` for a real screenshot in public/projects/ and `href` for the
// project's live link when available.
const projects = [
  {
    title: "[1] Full-Stack E-Commerce Platform",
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
    title: "[2] Real-Time Document Collaboration Tool",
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
    title: "[3] AI-Powered Job Agent Builder",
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

const TerminalPortfolio = () => {
  const [activeTab, setActiveTab] = useState("About");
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

  const tabs = ["About", "Skills", "Projects", "Experience", "Contact"];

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
      "  Full-Stack Engineer | Backend",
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
      "  Full-stack engineer focused on building scalable backend systems",
      "  and APIs with NestJS, Node.js, and Spring Boot. Experienced in",
      "  designing microservices, search platforms, and AI-driven features,",
      "  with a strong emphasis on performance, reliability, and clean",
      "  architecture.",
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
      rule,
      "  PROGRAMMING LANGUAGES",
      rule,
      "",
      skillLine("TypeScript/JavaScript", 95),
      skillLine("Python", 85),
      skillLine("Java", 80),
      skillLine("C", 70),
      "",
      rule,
      "  WEB DEVELOPMENT & FRAMEWORKS",
      rule,
      "",
      skillLine("Node.js", 90),
      skillLine("NestJS", 90),
      skillLine("Spring Boot", 85),
      skillLine("HTML/CSS", 90),
      "",
      rule,
      "  DATABASES",
      rule,
      "",
      skillLine("PostgreSQL", 90),
      skillLine("Redis", 80),
      "",
      rule,
      "  TOOLS & TECHNOLOGIES",
      rule,
      "",
      skillLine("Git", 95),
      skillLine("Docker", 90),
      skillLine("Linux", 85),
      skillLine("GitHub Actions", 80),
      skillLine("AWS", 75),
      skillLine("Claude / GitHub Copilot", 90),
      "",
    ],
    Experience: [
      "",
      rule,
      "  FULL-STACK ENGINEER",
      "  Fractorize Software Inc. | Jul 2025 - Present | Chennai, TN",
      rule,
      "",
      "  Patient Management System:",
      "    • Developed scalable NestJS microservices handling 100+ daily",
      "      patient registrations with 99.9% uptime",
      "    • Delivered RESTful APIs handling 500+ requests/day, boosting",
      "      performance by 30% under peak load",
      "    • Integrated JWT authentication with RBAC, reducing login",
      "      latency from 150ms to 60ms",
      "    • Designed a Backend-for-Frontend (BFF) layer that lowered",
      "      frontend integration effort by 40%",
      "    • Devised a notification service with RabbitMQ & webhooks,",
      "      improving scheduling efficiency by 25%",
      "    • Containerized infrastructure with Docker, cutting environment",
      "      setup from 3 hours to 20 minutes",
      "",
      "  Product Search Platform:",
      "    • Built a hybrid semantic + keyword search engine integrating",
      "      OpenAI embeddings with OpenSearch to deliver contextual",
      "      product results across 90k+ documents",
      "    • Implemented a NestJS API layer supporting pagination,",
      "      cursor-based navigation, and LLM-driven query interpretation",
      "    • Optimized index mappings and ingestion pipelines, reducing",
      "      OpenSearch bulk ingestion time by 60%",
      "",
      rule,
      "  BACKEND ENGINEER",
      "  IIT Bombay | Nov 2019 - Jun 2020 | Chennai, TN",
      rule,
      "",
      "  Responsibilities & Achievements:",
      "    • Engineered a document-sharing platform using Spring Boot",
      "      microservices, supporting 200+ active users",
      "    • Applied Spring Security + JWT, securing 100% of API endpoints",
      "      with role-based access control",
      "    • Refined PostgreSQL schema with indexing and partitioning,",
      "      reducing query execution time by 50%",
      "    • Automated CI/CD pipelines with Jenkins, shortening deployment",
      "      cycles by 60% with zero downtime",
      "    • Delivered weekly sprints on schedule with fewer than 2",
      "      rollback incidents in 8 months",
      "    • Established REST API documentation with Swagger/OpenAPI,",
      "      reducing onboarding time for new devs by 40%",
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
    // URLs and email addresses
    if (/https?:\/\//.test(trimmed) || trimmed.includes("@")) {
      return <span className="term-link">{line}</span>;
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
              {tabs.map((tab, index) => (
                <React.Fragment key={tab}>
                  <button
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 transition-all ${
                      activeTab === tab ? "term-tab-active" : "term-tab"
                    }`}
                  >
                    {tab}
                  </button>
                  {index < tabs.length - 1 && (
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
        <div className="border term-panel p-8 mt-8 flex-1 min-h-0 overflow-y-auto terminal-scroll">
          {activeTab === "Projects" ? (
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
