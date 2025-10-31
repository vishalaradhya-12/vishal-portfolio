import React from "react";
import { motion } from "framer-motion";
import { 
  Github, Linkedin, Mail, Download, Moon, SunMedium, ArrowRight, ExternalLink, 
  LineChart, Database, BarChart3, Cpu, FlaskConical, Workflow, BadgeCheck, Link2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ---- Helper data (edit these) ----
const LINKS = {
  github: "https://github.com/vishal-aradhya", // TODO: replace
  linkedin: "https://www.linkedin.com/in/vishal-aradhya/", // TODO: replace
  email: "mailto:vishalaradhya12@gmail.com",
  resume: "#", // TODO: replace with your resume file link
};

const skills = [
  {
    group: "Data Engineering",
    icon: <Database className="h-5 w-5" />,
    items: [
      "SQL (MySQL, PostgreSQL)",
      "AWS Redshift, S3, Glue",
      "Airflow (ETL orchestration)",
      "Apache Spark",
      "Snowflake",
    ],
  },
  {
    group: "Analytics & BI",
    icon: <BarChart3 className="h-5 w-5" />,
    items: [
      "Power BI, Tableau, AWS QuickSight",
      "Excel (Pivot, VBA)",
      "A/B Testing & Experimentation",
      "KPI Design & Dashboards",
    ],
  },
  {
    group: "Data Science / ML",
    icon: <Cpu className="h-5 w-5" />,
    items: [
      "Python (pandas, NumPy, scikit-learn)",
      "XGBoost, Forecasting",
      "NLP (spaCy, NLTK)",
      "Statistics & Hypothesis Testing",
    ],
  },
  {
    group: "Process & Collaboration",
    icon: <Workflow className="h-5 w-5" />,
    items: ["Agile, Jira", "Stakeholder Management", "SOPs & Audits", "Root Cause Analysis"],
  },
];

const experience = [
  {
    title: "Analytics & Quality Specialist – LMAQ (RDR Program)",
    company: "Amazon",
    period: "Nov 2023 – Present",
    bullets: [
      "Built QuickSight dashboards on Redshift/S3 to track delivery failures due to business-hour mismatches; exceeded SLA, productivity, and quality by ~20%.",
      "Automated SQL checks that boosted data accuracy by ~25% and surfaced exceptions within SOPs, improving workflow efficiency by 15%.",
      "Conducted 500+ manual audits with a 95% resolution rate for outliers and exceptions; proactively flagged process gaps for product/ops teams.",
    ],
    tags: ["AWS", "Redshift", "QuickSight", "SQL", "Ops Analytics"],
  },
  {
    title: "Data Analyst Intern",
    company: "Altair Engineering",
    period: "Aug 2022 – Aug 2023",
    bullets: [
      "Extracted sentiment from 200K+ customer reviews using NLP; helped sellers identify improvements, lifting CSAT by ~15% and cutting negative feedback by ~10%.",
      "Enabled 30% faster decision-making via word-cloud dashboards and real-time KPI views; built a KPI dashboard saving ~30 hours of manual reporting.",
      "Led cross‑team requirement gathering and delivered robust analytics pipelines for insights at scale.",
    ],
    tags: ["Python", "NLP", "Power BI", "pandas"],
  },
  {
    title: "Process Assistant",
    company: "Gallagher",
    period: "2021 – 2022",
    bullets: [
      "Created and distributed RFP packages; analyzed proposals/rejections to inform decisions.",
      "Cross‑trained in Contract Requesting; ensured error‑free submissions to the market.",
    ],
    tags: ["Operations", "Documentation", "Quality"],
  },
];

const projects = [
  {
    name: "Music Popularity Prediction",
    summary:
      "Built a model to predict song success using audio/meta features; delivered insights on feature importance to guide content strategy.",
    impact: ["Improved hit-rate prediction vs baseline", "Actionable factors identified"],
    stack: ["Python", "pandas", "scikit-learn", "Matplotlib"],
    link: "#",
  },
  {
    name: "AI Image Caption Recommendation",
    summary:
      "CNN + NLP pipeline for image-based captioning; generated relevant, context-aware captions for social content.",
    impact: ["Automated caption suggestions", "Higher engagement potential"],
    stack: ["TensorFlow", "Keras", "OpenCV", "NLP"],
    link: "#",
  },
  {
    name: "RDR Delivery Failure Prediction (Internal)",
    summary:
      "Prototyped classification model (XGBoost) to flag likely delivery failures due to business-hour mismatches to enable proactive outreach.",
    impact: ["Early-warning for high-risk stops", "Foundation for rule-based mitigation"],
    stack: ["Python", "XGBoost", "Redshift", "QuickSight"],
    link: "#", // keep private if needed
  },
];

const certs = [
  { name: "Microsoft Certified: Power BI Data Analyst Associate (PL‑300)" },
  { name: "RapidMiner Data Engineering Associate – Professional Certificate" },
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
    { href: "#dashboards", label: "Dashboards" },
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
            <BadgeCheck className="h-4 w-4" /> Microsoft Certified (PL‑300)
          </div>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            Vishal Aradhya
          </h1>
          <p className="mt-4 text-lg md:text-xl text-neutral-700 dark:text-neutral-300">
            Data Analyst/Engineer who turns messy data into clear decisions. I build reliable pipelines, insightful dashboards, and practical ML models.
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
              I’ve worked across analytics, quality, and data engineering in fast‑moving ops at Amazon and analytics at Altair. My sweet spot is
              <span className="font-medium"> building clean data models, automated quality checks, and dashboards</span> that answer business questions right away.
              I also enjoy prototyping ML (classification/forecasting) when it unlocks value quickly.
            </p>
            <ul className="mt-4 list-disc pl-5 text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>20%+ above benchmarks on SLA, productivity, and quality in LMAQ (RDR).</li>
              <li>25% accuracy lift from automated SQL validations; 15% workflow efficiency gain.</li>
              <li>95% resolution rate on 500+ manual audits of outliers & exceptions.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Quick Stats</CardTitle></CardHeader>
          <CardContent className="p-6 pt-2">
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2"><LineChart className="h-4 w-4"/> 3+ years across Analytics/DE</div>
              <div className="flex items-center gap-2"><FlaskConical className="h-4 w-4"/> ML: XGBoost, scikit‑learn</div>
              <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4"/> BI: QuickSight, Power BI, Tableau</div>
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
          <Card key={exp.title} className="hover:shadow-lg transition-shadow">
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
              <div className="pt-1">
                <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-teal-700 hover:underline">
                  <ExternalLink className="h-4 w-4"/> View details
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Dashboards() {
  return (
    <Section id="dashboards" title="Live Dashboards">
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">RDR Program – Delivery Failures Overview</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="aspect-video w-full rounded-xl overflow-hidden border">
              {/* Replace src with a public embed (Tableau Public / Power BI / QuickSight SPICE via public URL if available) */}
              <iframe title="Dashboard placeholder" className="w-full h-full" srcDoc={`<html><body style='margin:0;display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif'><div>Embed your dashboard here</div></body></html>`} />
            </div>
            <p className="mt-3 text-sm text-neutral-500">Tip: Publish to Tableau Public / Power BI Public and paste the embed link here.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sales & Forecasting – Demo</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="aspect-video w-full rounded-xl overflow-hidden border">
              <iframe title="Forecast placeholder" className="w-full h-full" srcDoc={`<html><body style='margin:0;display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif'><div>Embed another dashboard</div></body></html>`} />
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

function Certs() {
  return (
    <Section id="certs" title="Certifications">
      <div className="grid md:grid-cols-2 gap-6">
        {certs.map((c) => (
          <Card key={c.name}>
            <CardContent className="p-6 flex items-center justify-between gap-3">
              <div className="text-sm md:text-base">{c.name}</div>
              <Badge variant="secondary">Verified</Badge>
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
            Have a role or project where data accuracy and clarity matter? I’d love to help.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={LINKS.email}><Button className="gap-2"><Mail className="h-4 w-4"/> Email Me</Button></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Linkedin className="h-4 w-4"/> LinkedIn</Button></a>
            <a href={LINKS.github} target="_blank" rel="noreferrer"><Button variant="outline" className="gap-2"><Github className="h-4 w-4"/> GitHub</Button></a>
          </div>
        </div>
        <Card className="border-dashed">
          <CardContent className="p-6 text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex items-start gap-3">
              <Link2 className="h-5 w-5 mt-0.5"/>
              <p>
                Want a custom domain? Point <code>vishal.dev</code> (example) to your hosting and deploy this page via Vercel/Netlify.
                Add analytics (Plausible/GA4) to track resume downloads and recruiter visits.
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
      <Dashboards />
      <Certs />
      <Contact />
      <footer className="py-10 border-t border-neutral-200 dark:border-neutral-800 mt-10">
        <div className="max-w-6xl mx-auto px-4 text-sm text-neutral-500">
          © {new Date().getFullYear()} Vishal Aradhya • Built with React, Tailwind & shadcn/ui
        </div>
      </footer>
    </div>
  );
}
