// Project category filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// PT / EN toggle
const i18nEn = {
  nav_cases: 'Cases',
  nav_projects: 'Projects',
  nav_stack: 'Stack',
  nav_creds: 'Education',
  nav_contact: 'Contact',
  hero_pill: 'Available immediately · Remote, Hybrid or On-site (immediate relocation)',
  hero_role: 'Software & Generative AI Engineer',
  hero_sub: 'I build <strong>production Generative AI systems</strong> with <strong>Python, RAG, AI Agents, MCP &amp; SQL</strong>, alongside enterprise <strong>Microsoft solutions (Azure OpenAI, Copilot Studio &amp; Power Platform)</strong> — with governance (RBAC/LGPD), automated Evals and FinOps cost control.',
  cta_projects: 'Explore GitHub Projects',
  m1_label: 'Operational cost reduction in B2B GenAI platform (Databricks + RAG + MCP)',
  m2_label: 'Software & Data Engineering (~2 years focused on production GenAI)',
  m3_label: 'Nationwide corporate deployment (Copilot Studio + Power Platform + Azure OpenAI)',
  m4_label: 'Award-winning hackathons (1st Corp. Governance, 1st HackaSUN, 3rd Hackabee, 4th AgroHub)',
  cases_eyebrow: 'PRODUCTION IMPACT',
  cases_title: 'Real-World Cases Delivered',
  cases_desc: 'Systems running in production — from business discovery to governance, testing and observability.',
  c1_title: 'B2B Field Operations GenAI Platform',
  c1_role: 'Construction Sector · AI & Solutions Engineer',
  c1_text: 'Replaced manual WhatsApp and spreadsheet workflows with a centralized platform featuring RBAC/LGPD governance, chat connected to <strong>Databricks + SQL + RAG + Azure OpenAI</strong>, and custom <strong>MCP (Model Context Protocol) servers</strong> connecting corporate data to multiple AI clients — cutting operational costs by <strong>75%</strong>.',
  c2_title: 'Nationwide Corporate Platform (4 Brands · Hundreds of Users)',
  c2_role: 'Consumer Goods & Beauty Sector · Software Engineer',
  c2_text: 'Built and managed a nationwide governance and allocation platform for hundreds of users using <strong>Power Platform, Copilot Studio, Azure OpenAI, Power BI &amp; Teams</strong> (role-based RBAC), replacing dozens of spreadsheets.',
  c3_title: 'Automated Inventory & Analytics System',
  c3_role: 'B2B Retail Sector · Data & Solutions Developer',
  c3_text: 'On-site discovery and end-to-end delivery of an automated retail inventory system in <strong>Python, SQL, REST APIs &amp; Power BI</strong> — still running in production.',
  proj_eyebrow: 'VERIFIABLE CODE',
  proj_title: 'Public GitHub Projects',
  proj_desc: 'Repositories with Docker, automated tests, green GitHub Actions CI, Mermaid diagrams and ADRs.',
  f_all: 'All (6)',
  f_ai: 'AI, RAG & Agents',
  f_eng: 'Engineering & Tools',
  p1_text: 'Reference architecture for enterprise <strong>RAG + SQL Copilot</strong> with deterministic edge PII masking (<strong>LGPD</strong>), least-privilege <strong>RBAC</strong>, prompt-injection defense, <strong>FinOps Evals</strong> and JSONL audit trail.',
  p1_tradeoff: '<strong>Documented trade-off (ADR):</strong> deterministic pre-LLM masking guarantees zero PII leakage at &lt;3ms latency vs. LLM-based anonymization.',
  p2_text: '<strong>FinOps &amp; 12-month TCO/ROI studio</strong> comparing <strong>Azure AI Foundry / OpenAI, AWS Bedrock &amp; GCP Vertex AI</strong> (<em>Build vs. Managed LLMs</em>) with Mermaid architecture generation.',
  p2_tradeoff: '<strong>Documented trade-off (ADR):</strong> break-even analysis between managed token APIs vs. dedicated GPU hosting by daily volume and SLA.',
  p3_text: 'Local-first <strong>Prompt Engineering</strong> manager in Markdown (Git/Obsidian compatible) with background indexing, atomic writes, tests, Ruff and <strong>performance benchmarks</strong>.',
  p4_text: '<strong>Observability &amp; auditing tool</strong> that parses local AI agent sessions, strips internal metadata and exports clean Markdown — strictly typed (Pyright) with <strong>7 Pytest suites</strong>.',
  p5_text: 'High-performance financial ledger API in <strong>Go</strong> using Clean Architecture, PostgreSQL, versioned migrations, Docker, <strong>E2E and stress tests</strong>.',
  p6_text: 'Real-time interactive <strong>Mermaid.js architecture diagram editor</strong> (RAG/LGPD, FinOps, MCP and C4 templates) with 2x PNG/SVG export, zoom/pan and URL sharing.',
  stack_eyebrow: 'TECHNICAL STACK',
  stack_title: '4 Core Pillars',
  s1_title: 'Generative AI & Agents',
  s2_title: 'Engineering & Data',
  s3_title: 'Microsoft & Automation',
  s4_title: 'Governance, FinOps & Business',
  creds_eyebrow: 'EDUCATION & AWARDS',
  creds_title: 'Academic Background & Competitions',
  edu_title: 'Education',
  edu_msc: 'Flexible asynchronous format, 100% compatible with full-time work.',
  edu_tcc: 'Thesis: 14-step Structured Prompt Authoring Tool for LLMs.',
  awards_title: 'Hackathons & Certificates',
  contact_eyebrow: "LET'S TALK",
  contact_title: 'Open to Software Engineering, Generative AI & Microsoft Roles',
  contact_desc: 'Available immediately for full-time roles — Remote, Hybrid or On-site with immediate relocation.',
};

const i18nPt = {};
document.querySelectorAll('[data-i18n]').forEach((el) => {
  i18nPt[el.dataset.i18n] = el.innerHTML;
});

let currentLang = 'pt';
const langToggle = document.getElementById('langToggle');

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'pt' ? 'en' : 'pt';
  langToggle.textContent = currentLang === 'pt' ? 'EN' : 'PT';
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
  const dict = currentLang === 'pt' ? i18nPt : i18nEn;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });
});

// Capture ?v=<company>, clean URL bar, and send lightweight telemetry to Cloudflare Worker
const METRICS_ENDPOINT = 'https://gabrielcau-metrics.gabrieldepvc.workers.dev/track';
const params = new URLSearchParams(window.location.search);
const paramVaga = params.get('v');
if (paramVaga) {
  sessionStorage.setItem('ref_vaga', paramVaga);
  try {
    const cleanUrl = window.location.pathname + window.location.hash;
    window.history.replaceState({}, '', cleanUrl);
  } catch {}
}

function sendMetric(target) {
  try {
    const vaga = sessionStorage.getItem('ref_vaga') || 'direto';
    fetch(METRICS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vaga, target }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

sendMetric('pageview');
document.querySelectorAll('[data-track]').forEach((el) => {
  el.addEventListener('click', () => sendMetric(el.getAttribute('data-track') || 'click'));
});
