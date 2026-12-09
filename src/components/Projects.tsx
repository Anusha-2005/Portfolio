import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { GithubIcon } from "./Icons";

const projects = [
  { name: "Shoplytics", image: "/projects/shoplytics.png", alt: "Shoplytics executive overview of retail sales", category: "AI-powered retail analytics", repo: "Shoplytics-",
    problem: "Order, payment, and delivery records sit in separate tables, making retail trends hard to see.",
    solution: "I built a Python and SQL pipeline that cleans and joins Olist records to show sales patterns and customer retention.",
    features: ["Exploratory sales analysis", "Customer segmentation", "Power BI and Excel reporting"],
    stack: ["Python", "SQL", "FastAPI", "Power BI"] },
  { name: "LearnPulse", image: "/projects/learnpulse.png", alt: "LearnPulse faculty overview showing student risk and attendance for a demo cohort", category: "Student performance analytics", repo: "LearnPulse",
    problem: "Faculty need to identify students at academic risk and understand the reasons behind each prediction.",
    solution: "I trained a Random Forest model on academic features and built a dashboard that pairs each risk score with SHAP explanations.",
    features: ["CSV preprocessing and feature engineering", "Scikit-learn classification", "Faculty risk dashboard"],
    stack: ["Scikit-learn", "FastAPI", "React", "SHAP"], demo: "https://learn-pulse-mu.vercel.app" },
  { name: "FlowForge", image: "/projects/flowforge.png", alt: "FlowForge workspace with project statistics and task priorities", category: "Task and project management system", repo: "Arbeit-Task-Manager",
    problem: "Teams need a shared view of priorities and progress as tasks move between stages.",
    solution: "I connected a React board to Express REST APIs and MySQL to keep tasks, priorities, and project status in sync.",
    features: ["Task tracking and prioritization", "Containerized services with Docker", "GitHub Actions checks for tests and builds"],
    stack: ["React", "Express.js", "MySQL", "Docker"] },
];

export default function Projects() {
  return <section id="projects" className="section projects"><div className="shell">
    <h2>Featured projects<span className="name-dot">.</span></h2>
    <div className="project-grid">{projects.map(project => <article key={project.name} className="project-card">
      <Image className="project-screenshot" src={project.image} alt={project.alt} width={1440} height={900} sizes="(max-width: 700px) 90vw, (max-width: 990px) 45vw, 380px" />
      <div className="project-body"><h3>{project.name}</h3><p className="eyebrow">{project.category}</p>
        <p>{project.solution}</p>
        <details><summary>Project details <ChevronDown size={15}/></summary><p>{project.problem}</p><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>
        <ul className="tags">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <div className="project-links"><a href={"https://github.com/Anusha-2005/" + project.repo} aria-label={project.name + " on GitHub"} target="_blank" rel="noopener noreferrer"><GithubIcon className="w-4 h-4"/> GitHub <ArrowUpRight size={14}/></a>
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={14}/></a>}</div>
      </div>
    </article>)}</div>
    <details className="more-work"><summary>Additional projects <ChevronDown size={16}/></summary>
      <article className="record">
        <h3>
          <a href="https://github.com/Anusha-2005/Alzheimers-Early-Rist-Prediction">
            Alzheimer’s Early-Risk Prediction <ArrowUpRight size={14} className="inline" aria-hidden="true" />
          </a>
        </h3>
        <p>This research prototype classifies a proxy for risk using cognitive and functional measures from the same record. It does not diagnose Alzheimer’s disease or predict who will develop it.</p>
        <p>The research dashboard shows how features influence the classification, how well scores are calibrated against the proxy, and how results vary across subgroups.</p>
        <p><strong>Stack</strong> · Python, LightGBM, SHAP, Plotly, Dash, SQLite</p>
      </article>
      <article className="record">
        <h3>
          <a href="https://github.com/Anusha-2005/Employee-Attrition-Workforce-Analytics">
            Employee Attrition &amp; Workforce Analytics <ArrowUpRight size={14} className="inline" aria-hidden="true" />
          </a>
        </h3>
        <p>An interactive Power BI report lets readers filter workforce KPIs, explore attrition patterns, and compare turnover across departments.</p>
        <p><strong>Stack</strong> · Power BI, DAX, Data Analytics, Data Visualization</p>
      </article>
      <p><strong>Contact management system</strong> — A C++ application for storing, searching, and editing contacts.</p>
    </details>
  </div></section>;
}
