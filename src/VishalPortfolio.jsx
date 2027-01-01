import React from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, Download, Moon, SunMedium, ArrowRight, ExternalLink,
  LineChart, Database, BarChart3, Cpu, FlaskConical, Workflow, BadgeCheck, MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ---- Helper data ----
const LINKS = {
  github: "https://github.com/vishalaradhya-12",
  linkedin: "https://www.linkedin.com/in/vishal-aradhya/",
  email: "mailto:vishalaradhya12@gmail.com",
  resume: "/Vishal_Aradhya_JC_Resume.pdf",
};

const skills = [
  {
    group: "Analytics & BI",
    icon: <BarChart3 className="h-5 w-5" />,
    items: [
      "Power BI (DAX), Tableau, AWS QuickSight",
      "Advanced Excel (Pivot Tables, VBA)",
      "KPI reporting & dashboard automation",
      "A/B testing & experimentation",
    ],
  },
  {
    group: "Data & Engineering",
    icon: <Database className="h-5 w-5" />,
    items: [
      "SQL, Python (pandas, NumPy)",
      "AWS Redshift, S3",
      "Azure Data Lake, Azure SQL, MySQL",
      "Data modelling & ETL",
    ],
  },
  {
    group: "ML & GenAI",
    icon: <Cpu className="h-5 w-5" />,
    items: [
      "scikit-learn, XGBoost, forecasting",
      "NLP (spaCy, NLTK, LSTM)",
      "LangChain, OpenAI API, Gemini",
      "LLM analytics & AI products",
    ],
  },
  {
    group: "Retail Domain",
    icon: <Workflow className="h-5 w-5" />,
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
    company: "Titan Company Ltd (Jewellery Division)",
    period: "Nov 2025 – Present",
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
    period: "Nov 2023 – Nov 2025",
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
    period: "Aug 2022 – Jul 2023",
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
    period: "2021 – 2022",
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
    summary:
      "LLM-powered analytics copilot (Lead Architect & Developer) that converts executive natural-language prompts into optimised SQL over 500K+ transactions, with XGBoost demand forecasting and dynamic replenishment triggers.",
    impact: [
      "Reduced ad-hoc reporting turnaround by 65%",
      "Improved stock availability by 14% across 30K+ SKUs",
    ],
    stack: ["Python", "LangChain", "OpenAI API", "SQL", "AWS", "Power BI", "XGBoost"],
    link: null,
  },
  {
    name: "RDR Delivery Failure Prediction (Amazon, internal)",
    summary:
      "Classification model to flag likely repeat delivery failures caused by business-hour mismatches, enabling proactive outreach before the delivery attempt.",
    impact: ["Early warning for high-risk routes", "Fed QuickSight monitoring for Last Mile quality"],
    stack: ["Python", "XGBoost", "Redshift", "QuickSight"],
    link: null,
  },
  {
    name: "Music Popularity Prediction",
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

// ---- Small UI helpers ----
const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24 py-16">
    <div className="max-w-6xl mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-semibold tracking-tight"
      >
        {title}
      </motion.h2>
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

function TopNav() {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  const items = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#impact", label: "Impact" },
    { href: "#certs", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-950/60 bg-white/80 dark:bg-neutral-950/80 border-b border-neutral-200 dark:border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <a href="#top" className="font-bold text-lg">Vishal<span className="text-primary">.ai</span></a>
        <nav className="hidden md:flex gap-6 text-sm">
          {items.map(({ href, label }) => (
            <a key={href} href={href} className="hover:text-primary transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <a href={LINKS.resume} target="_blank" rel="noreferrer">
            <Button className="gap-2"><Download className="h-4 w-4" /> Resume</Button>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-100 via-white to-transparent dark:from-neutral-900 dark:via-neutral-950" />
      <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs md:text-sm bg-white/70 dark:bg-neutral-900/70 border-neutral-200 dark:border-neutral-800">
            <BadgeCheck className="h-4 w-4" /> Senior Executive – Analytics @ Titan · Microsoft Certified (PL-300)
          </div>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            Vishal Aradhya JC
          </h1>
          <p className="mt-4 text-lg md:text-xl text-neutral-700 dark:text-neutral-300">
            Business / Data Analyst with 3+ years in retail and e-commerce analytics at Titan and Amazon,
            specialising in inventory, merchandising and sales analytics. I turn SKU-level data into
            working-capital, availability and growth decisions — with SQL, Python, Power BI and GenAI.
          </p>
          <p className="mt-3 text-sm md:text-base font-medium text-teal-700 dark:text-teal-400">
            Open to Senior Data Analyst, Business Analyst and Analytics roles.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={LINKS.github} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Github className="h-4 w-4"/> GitHub</Button></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Linkedin className="h-4 w-4"/> LinkedIn</Button></a>
            <a href="#projects"><Button className="gap-2">See Projects <ArrowRight className="h-4 w-4" /></Button></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              I currently lead analytics for jewellery merchandising at <span className="font-medium">Titan Company Ltd</span>,
              after two years as a Data Analyst at <span className="font-medium">Amazon</span> and a data science internship at Altair Engineering.
              My sweet spot is <span className="font-medium">inventory and merchandising analytics — sales velocity, stock ageing,
              sell-through and demand analysis</span> — backed by automated KPI reporting, dashboards teams actually use,
              and practical ML/GenAI when it unlocks value quickly. I also build and ship my own AI product, ResuCraft AI.
            </p>
            <ul className="mt-4 list-disc pl-5 text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>₹1.2 Cr excess-inventory opportunity and ₹2 Cr potential sales identified at Titan.</li>
              <li>Inventory turnover up 12%; excess inventory exposure down 15%.</li>
              <li>25% data-accuracy lift from automated SQL validations at Amazon; 15% operational efficiency gain.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Quick Stats</CardTitle></CardHeader>
          <CardContent className="p-6 pt-2">
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2"><LineChart className="h-4 w-4"/> 3+ years · Titan, Amazon, Altair</div>
              <div className="flex items-center gap-2"><FlaskConical className="h-4 w-4"/> ML/GenAI: XGBoost, LangChain, LLM apps</div>
              <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4"/> BI: Power BI, QuickSight, Tableau</div>
              <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4"/> M.Tech Big Data Analytics · PL-300</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((s) => (
          <Card key={s.group} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2 flex items-center gap-2">
              <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800">{s.icon}</div>
              <CardTitle className="text-base">{s.group}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-2">
              <ul className="text-sm space-y-2 text-neutral-700 dark:text-neutral-300">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-teal-500"/> {it}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-6">
        {experience.map((exp) => (
          <Card key={exp.title + exp.company} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl flex flex-wrap items-center gap-2">
                {exp.title} <span className="text-teal-600">@ {exp.company}</span>
              </CardTitle>
              <p className="text-sm text-neutral-500">{exp.period}</p>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="list-disc pl-5 space-y-2 text-neutral-700 dark:text-neutral-300">
                {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                {exp.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <Card key={p.name} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{p.name}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <p className="text-neutral-700 dark:text-neutral-300">{p.summary}</p>
              <ul className="list-disc pl-5 text-sm space-y-1 text-neutral-700 dark:text-neutral-300">
                {p.impact.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
              </div>
              {p.link && (
                <div className="pt-1">
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-teal-700 hover:underline">
                    <ExternalLink className="h-4 w-4"/> {p.linkLabel || "View details"}
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Impact() {
  return (
    <Section id="impact" title="Impact Highlights">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {impact.map((m) => (
          <Card key={m.label} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-teal-600">{m.value}</div>
              <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{m.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Certs() {
  return (
    <Section id="certs" title="Certifications & Education">
      <div className="grid md:grid-cols-2 gap-6">
        {certs.map((c) => (
          <Card key={c.name}>
            <CardContent className="p-6 flex items-center justify-between gap-3">
              <div className="text-sm md:text-base">{c.name}</div>
              <Badge variant="secondary">{c.badge}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <p className="text-neutral-700 dark:text-neutral-300">
            Hiring for a Senior Data Analyst, Business Analyst or Analytics role — or have a project where
            inventory, merchandising or sales analytics can move the number? I’d love to talk.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={LINKS.email}><Button className="gap-2"><Mail className="h-4 w-4"/> Email Me</Button></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Linkedin className="h-4 w-4"/> LinkedIn</Button></a>
            <a href={LINKS.github} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Github className="h-4 w-4"/> GitHub</Button></a>
            <a href={LINKS.resume} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Download className="h-4 w-4"/> Resume</Button></a>
          </div>
        </div>
        <Card className="border-dashed">
          <CardContent className="p-6 text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-0.5"/>
              <p>
                Bengaluru, India · Currently Senior Executive – Analytics at Titan Company Ltd (Jewellery Division).
                Best reached by email or LinkedIn — I usually reply within a day.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

export default function VishalPortfolio() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <TopNav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Impact />
      <Certs />
      <Contact />
      <footer className="py-10 border-t border-neutral-200 dark:border-neutral-800 mt-10">
        <div className="max-w-6xl mx-auto px-4 text-sm text-neutral-500">
          © {new Date().getFullYear()} Vishal Aradhya JC • Built with React, Tailwind & shadcn/ui
        </div>
      </footer>
    </div>
  );
}
