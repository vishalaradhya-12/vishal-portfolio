import React from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import {
  Github, Linkedin, Mail, Download, Moon, SunMedium, ArrowRight, ArrowUpRight,
  Database, BarChart3, Cpu, Workflow, BadgeCheck, MapPin, Menu, X, Copy, Check, Sparkles,
} from "lucide-react";

/* ---------------------------------- data ---------------------------------- */

const LINKS = {
  github: "https://github.com/vishalaradhya-12",
  linkedin: "https://www.linkedin.com/in/vishal-aradhya/",
  email: "mailto:vishalaradhya12@gmail.com",
  emailText: "vishalaradhya12@gmail.com",
  resume: "/Vishal_Aradhya_JC_Resume.pdf",
};

const NAV = [
  { href: "#about", id: "about", label: "About" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#impact", id: "impact", label: "Impact" },
  { href: "#certs", id: "certs", label: "Credentials" },
  { href: "#contact", id: "contact", label: "Contact" },
];

const HERO_STATS = [
  { value: "3+", label: "Years in retail &\ne-commerce analytics" },
  { value: "₹3.2 Cr+", label: "Inventory & sales value\nidentified at Titan" },
  { value: "25K+", label: "SKUs analysed at\nSKU level" },
  { value: "−65%", label: "Ad-hoc reporting\nturnaround, GenAI copilot" },
];

const MARQUEE = [
  "SQL", "Python", "Power BI", "Inventory Analytics", "Merchandising",
  "Sales Velocity", "Sell-Through", "XGBoost", "LangChain", "GenAI Products",
  "KPI Reporting", "AWS Redshift", "QuickSight", "Demand Forecasting",
];

const skills = [
  {
    group: "Analytics & BI",
    note: "Dashboards executives actually open.",
    icon: BarChart3,
    items: [
      "Power BI (DAX), Tableau, AWS QuickSight",
      "Advanced Excel (Pivot Tables, VBA)",
      "KPI reporting & dashboard automation",
      "A/B testing & experimentation",
    ],
  },
  {
    group: "Data & Engineering",
    note: "Clean data, modelled once, trusted everywhere.",
    icon: Database,
    items: [
      "SQL, Python (pandas, NumPy)",
      "AWS Redshift, S3",
      "Azure Data Lake, Azure SQL, MySQL",
      "Data modelling & ETL",
    ],
  },
  {
    group: "ML & GenAI",
    note: "Models and AI products, shipped to production.",
    icon: Cpu,
    items: [
      "scikit-learn, XGBoost, forecasting",
      "NLP (spaCy, NLTK, LSTM)",
      "LangChain, OpenAI API, Gemini",
      "LLM analytics & AI products",
    ],
  },
  {
    group: "Retail Domain",
    note: "The merchandising questions behind the numbers.",
    icon: Workflow,
    items: [
      "Inventory & merchandising analytics",
      "Sales velocity, stock ageing, sell-through",
      "Demand analysis & assortment gaps",
      "Root cause analysis, stakeholder management",
    ],
  },
];

const experience = [
  {
    title: "Senior Executive – Analytics",
    company: "Titan Company Ltd · Jewellery Division",
    period: "Nov 2025 — Present",
    current: true,
    bullets: [
      "Identified ₹1.2 Cr of excess inventory and working-capital opportunities through SKU-level sales velocity, ageing and stock-cover analysis across 25K+ SKUs, helping merchandising teams prioritise liquidation and stock redistribution.",
      "Improved inventory turnover by 12% by identifying slow-moving jewellery designs, analysing demand patterns and recommending data-driven replenishment and stock allocation strategies.",
      "Uncovered ₹2 Cr in potential sales by identifying high-demand designs with recurring stock shortages and assortment gaps, lifting top-design availability by 10%.",
      "Reduced excess inventory exposure by 15% through product-level sell-through and ageing analysis, supporting assortment rationalisation and better alignment between inventory investment and customer demand.",
    ],
    tags: ["Inventory Analytics", "Merchandising", "SQL", "Power BI", "Python"],
  },
  {
    title: "Data Analyst",
    company: "Amazon",
    period: "Nov 2023 — Nov 2025",
    bullets: [
      "Analysed Repeat Defect Rate (RDR) trends to identify inefficiencies in business hours and SOPs, driving a 15% improvement in operational efficiency.",
      "Built predictive models using scikit-learn and XGBoost to forecast repeat delivery failures, reducing delays by proactively flagging high-risk routes.",
      "Designed and deployed Amazon QuickSight dashboards on AWS Redshift and S3 for real-time monitoring of Last Mile delivery quality and audit outcomes.",
      "Automated SQL-based data validation and anomaly detection checks, improving data accuracy, consistency and reporting reliability by 25%.",
    ],
    tags: ["AWS", "Redshift", "QuickSight", "SQL", "XGBoost", "Ops Analytics"],
  },
  {
    title: "Data Science Intern",
    company: "Altair Engineering",
    period: "Aug 2022 — Jul 2023",
    bullets: [
      "Performed sentiment analysis on 200K+ customer reviews using NLP (NLTK, spaCy, LSTM) and built word-cloud dashboards to surface pain points, helping reduce negative feedback by 10%.",
      "Ran root cause analysis and correlation modelling using statistical methods, leading to a 15% increase in customer satisfaction scores.",
      "Built Python (pandas, NumPy) and Power BI analytics pipelines for reliable, repeatable reporting.",
    ],
    tags: ["Python", "NLP", "Power BI", "pandas"],
  },
  {
    title: "Process Assistant",
    company: "Gallagher",
    period: "2021 — 2022",
    bullets: [
      "Created and distributed RFP packages; analysed proposals and rejections to inform decisions.",
      "Cross-trained in Contract Requesting; ensured error-free submissions to the market.",
    ],
    tags: ["Operations", "Documentation", "Quality"],
  },
];

const projects = [
  {
    name: "ResuCraft AI",
    featured: true,
    kicker: "Flagship product · Live",
    summary:
      "An ATS resume builder, parser and job-description tailoring product I built and shipped end to end — upload a resume in any format, edit it inline like a document, tailor it honestly to a JD, and export a clean ATS-ready PDF/DOCX. Includes cover letters, saved versions, application tracking and interview prep.",
    impact: [
      "Live product with AI-assisted parsing and JD tailoring",
      "Benchmark-tested parser, editor shell and export quality",
    ],
    stack: ["JavaScript", "Gemini AI", "ATS Parsing", "Vercel"],
    link: "https://resucraftai.vercel.app",
    linkLabel: "Visit live product",
  },
  {
    name: "GenAI Retail Analytics & Autonomous Demand Forecasting Engine",
    kicker: "Lead Architect & Developer",
    summary:
      "LLM-powered analytics copilot that converts executive natural-language prompts into optimised SQL over 500K+ transactions, with XGBoost demand forecasting and dynamic replenishment triggers.",
    impact: [
      "Reduced ad-hoc reporting turnaround by 65%",
      "Improved stock availability by 14% across 30K+ SKUs",
    ],
    stack: ["Python", "LangChain", "OpenAI API", "SQL", "AWS", "Power BI", "XGBoost"],
    link: null,
  },
  {
    name: "RDR Delivery Failure Prediction",
    kicker: "Amazon · Internal",
    summary:
      "Classification model to flag likely repeat delivery failures caused by business-hour mismatches, enabling proactive outreach before the delivery attempt.",
    impact: ["Early warning for high-risk routes", "Fed QuickSight monitoring for Last Mile quality"],
    stack: ["Python", "XGBoost", "Redshift", "QuickSight"],
    link: null,
  },
  {
    name: "Music Popularity Prediction",
    kicker: "Machine learning",
    summary:
      "Model to predict song success from audio and metadata features, with feature-importance insights to guide content strategy.",
    impact: ["Improved hit-rate prediction vs baseline", "Actionable success factors identified"],
    stack: ["Python", "pandas", "scikit-learn", "Matplotlib"],
    link: "https://github.com/vishalaradhya-12/music-popularity-prediction",
    linkLabel: "View on GitHub",
  },
];

const impact = [
  { value: "₹1.2 Cr", label: "Excess inventory & working-capital opportunities identified at Titan across 25K+ SKUs" },
  { value: "₹2 Cr", label: "Potential sales uncovered from stock shortages and assortment gaps; top-design availability up 10%" },
  { value: "+12%", label: "Inventory turnover improvement from slow-mover and demand-pattern analysis" },
  { value: "−15%", label: "Excess inventory exposure through sell-through and ageing analysis" },
  { value: "+25%", label: "Data accuracy and reporting reliability from automated SQL validation at Amazon" },
  { value: "−65%", label: "Ad-hoc reporting turnaround with the GenAI retail analytics copilot" },
];

const certs = [
  { name: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)", badge: "Certified" },
  { name: "M.Tech in Big Data Analytics", badge: "Education" },
  { name: "RapidMiner Data Engineering Associate – Professional Certificate", badge: "Certified" },
];

/* --------------------------------- helpers --------------------------------- */

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

function Reveal({ children, delay = 0, className }) {
  return (
    <Motion.div
      {...fadeUp}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

function Section({ id, index, eyebrow, title, children }) {
  return (
    <section id={id} className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-serif text-sm italic text-[var(--gold)]">{index}</span>
            <span className="h-px w-12 bg-[var(--gold)] opacity-60" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight md:text-5xl">{title}</h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

const btnPrimary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b98f45] via-[#d9b878] to-[#b98f45] px-6 py-3 text-sm font-semibold text-[#1a1408] shadow-[0_14px_36px_-12px_rgba(198,161,91,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-12px_rgba(198,161,91,0.9)]";
const btnGhost =
  "group inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--ink)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-[var(--gold)]";

function Tag({ children }) {
  return (
    <span className="rounded-full border border-[var(--line)] bg-[var(--gold-soft)] px-3 py-1 text-[11px] font-medium tracking-wide text-[var(--muted)]">
      {children}
    </span>
  );
}

/* ----------------------------------- nav ----------------------------------- */

function TopNav() {
  const [dark, setDark] = React.useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
  );
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState("");
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("va-theme", dark ? "dark" : "light");
    } catch { /* private mode */ }
  }, [dark]);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 240) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? "border-b border-[var(--line)] shadow-[0_12px_40px_-20px_rgba(0,0,0,0.45)]" : ""
      }`}
      style={{ background: "var(--nav)" }}
    >
      <Motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#b98f45] via-[#e6cd92] to-[#b98f45]"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[72px] md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Vishal Aradhya JC — home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)] font-serif text-sm font-semibold tracking-wide text-[var(--gold)]">
            VA
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold tracking-wide">Vishal Aradhya JC</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Analytics · Titan
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map(({ href, id, label }) => (
            <a
              key={id}
              href={href}
              className={`relative py-2 text-[13px] font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[var(--gold)] after:transition-transform after:duration-300 ${
                active === id
                  ? "text-[var(--gold)] after:scale-x-100"
                  : "text-[var(--muted)] after:scale-x-0 hover:text-[var(--ink)] hover:after:scale-x-100"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            {dark ? <SunMedium className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className={`${btnPrimary} hidden !px-5 !py-2.5 sm:inline-flex`}>
            <Download className="h-4 w-4" /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[var(--line)] px-5 pb-6 pt-3 lg:hidden" aria-label="Mobile">
          {NAV.map(({ href, id, label }) => (
            <a
              key={id}
              href={href}
              onClick={() => setOpen(false)}
              className={`block border-b border-[var(--line)] py-3.5 font-serif text-xl last:border-0 ${
                active === id ? "text-[var(--gold)]" : "text-[var(--ink)]"
              }`}
            >
              {label}
            </a>
          ))}
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-5 w-full`}>
            <Download className="h-4 w-4" /> Download Resume
          </a>
        </nav>
      )}
    </header>
  );
}

/* ---------------------------------- hero ----------------------------------- */

function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      {/* ambient glows + grid */}
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-gold), transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-30%] left-[-12%] h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-emerald), transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-medium tracking-wide backdrop-blur"
            >
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#3d9a7c]" aria-hidden="true" />
              Senior Executive – Analytics @ Titan
              <span className="text-[var(--gold)]">·</span>
              <span className="text-[var(--muted)]">Microsoft PL-300</span>
            </Motion.div>

            <Motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 whitespace-nowrap font-serif text-[clamp(2.15rem,6.2vw,4.4rem)] font-medium leading-[1.05] tracking-tight"
            >
              Vishal <span className="gold-text italic">Aradhya</span> JC
            </Motion.h1>
            <Motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex items-center gap-4 font-serif text-xl italic text-[var(--muted)] md:text-2xl"
            >
              <span className="h-px w-12 shrink-0 bg-[var(--gold)]" aria-hidden="true" />
              Business / Data Analyst — Retail &amp; E-commerce
            </Motion.p>

            <Motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
            >
              Business / Data Analyst with <strong className="font-semibold text-[var(--ink)]">3+ years</strong> in
              retail and e-commerce analytics at <strong className="font-semibold text-[var(--ink)]">Titan</strong> and{" "}
              <strong className="font-semibold text-[var(--ink)]">Amazon</strong>, specialising in inventory,
              merchandising and sales analytics. I turn SKU-level data into working-capital, availability and
              growth decisions — with SQL, Python, Power BI and GenAI.
            </Motion.p>

            <Motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-[var(--gold)]"
            >
              <Sparkles className="h-4 w-4" />
              Open to Senior Data Analyst, Business Analyst & Analytics roles
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className={btnPrimary}>
                View my work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className={btnGhost}>
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className={btnGhost}>
                <Github className="h-4 w-4" /> GitHub
              </a>
            </Motion.div>
          </div>

          {/* profile card */}
          <Motion.aside
            initial={{ opacity: 0, y: 32, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative overflow-hidden rounded-[1.75rem] p-7 shadow-[var(--shadow)]"
            aria-label="Current role summary"
          >
            <div
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-2xl"
              style={{ background: "radial-gradient(circle, var(--glow-gold), transparent 65%)" }}
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-start justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--gold)] font-serif text-xl font-semibold text-[var(--gold)]">
                  VA
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3d9a7c]" aria-hidden="true" />
                  Available
                </span>
              </div>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">Currently</p>
              <p className="mt-2 font-serif text-2xl font-medium leading-snug">
                Senior Executive – Analytics
                <span className="block text-lg italic text-[var(--muted)]">Titan Company Ltd · Jewellery Division</span>
              </p>
              <dl className="mt-6 space-y-3.5 border-t border-[var(--line)] pt-6 text-sm">
                {[
                  ["Focus", "Inventory · Merchandising · Sales"],
                  ["Stack", "SQL · Python · Power BI · GenAI"],
                  ["Credentials", "M.Tech Big Data · PL-300"],
                  ["Base", "Bengaluru, India"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={LINKS.resume}
                target="_blank"
                rel="noreferrer"
                className="mt-7 flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--gold-soft)] px-5 py-4 text-sm font-semibold transition-colors hover:border-[var(--gold)]"
              >
                Download resume
                <ArrowUpRight className="h-4 w-4 text-[var(--gold)]" />
              </a>
            </div>
          </Motion.aside>
        </div>

        {/* stats */}
        <Motion.dl
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 gap-y-10 border-t border-[var(--line)] pt-10 lg:grid-cols-4"
        >
          {HERO_STATS.map((s, i) => (
            <div
              key={s.label}
              className={`pr-6 ${i > 0 ? "lg:border-l lg:border-[var(--line)] lg:pl-8" : ""}`}
            >
              <dd className="gold-text font-serif text-4xl font-semibold md:text-5xl">{s.value}</dd>
              <dt className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-[var(--muted)]">{s.label}</dt>
            </div>
          ))}
        </Motion.dl>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div
      className="relative overflow-hidden border-y border-[var(--line)] py-5"
      style={{ background: "var(--bg-2)" }}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center gap-10 pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-serif text-lg italic text-[var(--muted)]">{item}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent" />
    </div>
  );
}

/* --------------------------------- sections -------------------------------- */

function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={<>Analytics with a <span className="gold-text italic">commercial</span> edge</>}>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <p className="font-serif text-2xl font-normal leading-relaxed md:text-[1.7rem]">
            I lead analytics for jewellery merchandising at <em className="text-[var(--gold)]">Titan</em>, after two
            years as a Data Analyst at <em className="text-[var(--gold)]">Amazon</em> — finding the crores hiding in
            slow-moving stock, and the sales lost to empty shelves.
          </p>
          <p className="mt-6 max-w-2xl leading-relaxed text-[var(--muted)]">
            My sweet spot is inventory and merchandising analytics — sales velocity, stock ageing, sell-through and
            demand analysis — backed by automated KPI reporting, dashboards teams actually use, and practical ML/GenAI
            when it unlocks value quickly. Outside work, I build and ship my own AI product, ResuCraft AI.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              "₹1.2 Cr excess-inventory opportunity and ₹2 Cr potential sales identified at Titan",
              "Inventory turnover up 12%; excess inventory exposure down 15%",
              "25% data-accuracy lift from automated SQL validations at Amazon; 15% operational efficiency gain",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3.5 leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold)]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="glass card-hover rounded-[1.75rem] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">At a glance</p>
            <dl className="mt-6 space-y-5">
              {[
                ["Experience", "3+ years · Titan, Amazon, Altair"],
                ["Specialism", "Inventory & merchandising analytics"],
                ["ML / GenAI", "XGBoost · LangChain · LLM products"],
                ["BI", "Power BI · QuickSight · Tableau"],
                ["Education", "M.Tech, Big Data Analytics"],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-[var(--line)] pb-4 last:border-0 last:pb-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{k}</dt>
                  <dd className="mt-1.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" index="02" eyebrow="Skills" title={<>The <span className="gold-text italic">toolkit</span></>}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.08} className="h-full">
            <article className="glass card-hover flex h-full flex-col rounded-[1.5rem] p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--gold-soft)] text-[var(--gold)]">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-medium">{s.group}</h3>
              <ul className="mt-4 flex-1 space-y-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-[var(--gold)]" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[var(--line)] pt-4 font-serif text-[15px] italic text-[var(--gold)]">
                {s.note}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" index="03" eyebrow="Experience" title={<>Where I've <span className="gold-text italic">delivered</span></>}>
      <div className="relative ml-2 border-l border-[var(--line)] pl-8 md:ml-4 md:pl-14">
        {experience.map((exp, i) => (
          <Reveal key={exp.title + exp.company} delay={Math.min(i * 0.06, 0.18)}>
            <article className="relative pb-12 last:pb-2">
              <span
                className={`absolute top-2 h-3 w-3 rotate-45 border ${
                  exp.current
                    ? "border-[var(--gold)] bg-[var(--gold)] shadow-[0_0_0_6px_var(--gold-soft)]"
                    : "border-[var(--gold)] bg-[var(--bg)]"
                } -left-[38px] md:-left-[62px]`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="rounded-full border border-[var(--line)] bg-[var(--gold-soft)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  {exp.period}
                </span>
                {exp.current && (
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3d9a7c]">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3d9a7c]" aria-hidden="true" />
                    Current role
                  </span>
                )}
              </div>
              <div className="mt-4 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
                <div>
                  <h3 className="font-serif text-2xl font-medium leading-snug md:text-3xl">{exp.title}</h3>
                  <p className="mt-2 font-serif text-lg italic text-[var(--gold)]">@ {exp.company}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
                <ul className="space-y-3.5 leading-relaxed text-[var(--muted)] lg:pt-1.5">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold)]" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" index="04" eyebrow="Projects" title={<>Built, shipped, <span className="gold-text italic">measured</span></>}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const card = (
            <article
              className={`glass card-hover relative h-full overflow-hidden rounded-[1.5rem] p-7 ${
                p.featured ? "border-transparent" : ""
              }`}
            >
              {p.featured && (
                <div
                  className="absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
                  style={{ background: "radial-gradient(circle, var(--glow-gold), transparent 65%)" }}
                  aria-hidden="true"
                />
              )}
              <div className={`relative ${p.featured ? "grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14" : ""}`}>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">{p.kicker}</p>
                  <h3 className={`mt-3 font-serif font-medium leading-snug ${p.featured ? "text-3xl md:text-4xl" : "text-[1.35rem]"}`}>
                    {p.name}
                  </h3>
                  <p className="mt-3.5 leading-relaxed text-[var(--muted)]">{p.summary}</p>
                  {p.featured && p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-8`}>
                      {p.linkLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <div className={p.featured ? "rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 backdrop-blur" : ""}>
                  <ul className={`${p.featured ? "" : "mt-5"} space-y-2.5 text-sm`}>
                    {p.impact.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]" />
                        <span className="font-medium">{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                  {!p.featured && p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)]"
                    >
                      {p.linkLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
          return (
            <Reveal key={p.name} delay={Math.min(i * 0.08, 0.24)} className={p.featured ? "md:col-span-2 lg:col-span-3" : "h-full"}>
              {p.featured ? (
                <div className="h-full rounded-[1.6rem] bg-gradient-to-br from-[#b98f45] via-[var(--line)] to-[#17473a] p-[1.5px]">
                  {card}
                </div>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function Impact() {
  return (
    <Section id="impact" index="05" eyebrow="Impact" title={<>Numbers that <span className="gold-text italic">moved</span></>}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {impact.map((m, i) => (
          <Reveal key={m.label} delay={Math.min(i * 0.07, 0.35)} className="h-full">
            <article className="glass card-hover relative h-full overflow-hidden rounded-[1.5rem] p-7">
              <span className="absolute right-6 top-5 font-serif text-sm italic text-[var(--muted)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="gold-text font-serif text-5xl font-semibold tracking-tight">{m.value}</p>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--muted)]">{m.label}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Certs() {
  return (
    <Section id="certs" index="06" eyebrow="Credentials" title={<>Certified & <span className="gold-text italic">qualified</span></>}>
      <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)]">
        {certs.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.07}>
            <div
              className={`flex flex-wrap items-center justify-between gap-3 px-6 py-6 md:px-8 ${
                i > 0 ? "border-t border-[var(--line)]" : ""
              } bg-[var(--surface)] backdrop-blur transition-colors hover:bg-[var(--gold-soft)]`}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--gold)] text-[var(--gold)]">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <p className="font-serif text-lg font-medium leading-snug md:text-xl">{c.name}</p>
              </div>
              <span className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                {c.badge}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [copied, setCopied] = React.useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.emailText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = LINKS.email;
    }
  };

  return (
    <section id="contact" className="grain relative overflow-hidden py-24 md:py-32">
      <div
        className="absolute left-1/2 top-0 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-gold), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <div className="flex items-center justify-center gap-4">
            <span className="font-serif text-sm italic text-[var(--gold)]">07</span>
            <span className="h-px w-12 bg-[var(--gold)] opacity-60" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">Contact</span>
          </div>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Let's turn your data into
            <span className="gold-text block italic">decisions that pay.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-[var(--muted)]">
            Hiring for a Senior Data Analyst, Business Analyst or Analytics role — or have a project where inventory,
            merchandising or sales analytics can move the number? I'd love to talk.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={LINKS.email} className={btnPrimary}>
              <Mail className="h-4 w-4" /> Email me
            </a>
            <button type="button" onClick={copyEmail} className={btnGhost} aria-live="polite">
              {copied ? <Check className="h-4 w-4 text-[#3d9a7c]" /> : <Copy className="h-4 w-4" />}
              {copied ? "Email copied" : LINKS.emailText}
            </button>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className={btnGhost}>
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className={btnGhost}>
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
          <p className="mt-10 flex items-center justify-center gap-2 text-sm text-[var(--muted)]">
            <MapPin className="h-4 w-4 text-[var(--gold)]" />
            Bengaluru, India · Usually replies within a day
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- page ---------------------------------- */

export default function VishalPortfolio() {
  return (
    <div className="min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] transition-colors duration-500">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--gold-bright)] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <TopNav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <div style={{ background: "var(--bg-2)" }} className="border-y border-[var(--line)]">
          <Skills />
        </div>
        <Experience />
        <div style={{ background: "var(--bg-2)" }} className="border-y border-[var(--line)]">
          <Projects />
        </div>
        <Impact />
        <Certs />
        <Contact />
      </main>
      <footer className="border-t border-[var(--line)] py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-[var(--muted)] md:px-8">
          <p>
            © {new Date().getFullYear()} <span className="font-serif italic text-[var(--ink)]">Vishal Aradhya JC</span>
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em]">Retail analytics · ML · GenAI</p>
          <a href="#top" className="font-semibold text-[var(--gold)] transition-opacity hover:opacity-75">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
