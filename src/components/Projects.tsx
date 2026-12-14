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
  return (
    <section id="projects" className="section shell" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Featured projects<span className="name-dot">.</span></h2>
      <div className="mt-8 grid gap-x-10 gap-y-12 lg:grid-cols-2">
        {projects.map(project => {
          const featured = project.name === "Shoplytics";
          return (
            <article
              key={project.name}
              className={featured
                ? "grid items-center gap-7 border-y border-border py-8 lg:col-span-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12 lg:py-12"
                : "min-w-0"}
            >
              <a
                href={project.image}
                aria-label={`View full-size ${project.name} screenshot`}
                className="project-preview block cursor-zoom-in border border-border bg-card p-1 hover:border-accent sm:p-2"
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  width={1440}
                  height={900}
                  sizes={featured
                    ? "(min-width: 1316px) 758px, (min-width: 1024px) 60vw, 90vw"
                    : "(min-width: 1316px) 572px, (min-width: 1024px) 45vw, 90vw"}
                  className="block h-auto w-full"
                />
              </a>
              <div className={featured ? "" : "mt-6"}>
                <p className="text-sm font-medium text-[var(--accent-text)]">{project.category}</p>
                <h3 className={featured ? "mt-2 text-4xl lg:text-5xl" : "mt-2 text-3xl"}>{project.name}</h3>
                <p className="mt-4 max-w-prose leading-relaxed text-secondary">{project.solution}</p>
                <details>
                  <summary>Project details <ChevronDown size={15} aria-hidden="true" /></summary>
                  <p>{project.problem}</p>
                  <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                </details>
                <p className="mt-5 text-sm leading-relaxed text-secondary">{project.stack.join(" · ")}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-sm font-semibold">
                  <a
                    href={`https://github.com/Anusha-2005/${project.repo}`}
                    aria-label={`${project.name} on GitHub`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                      Live demo <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <details className="mt-12 border-t border-border pt-6">
        <summary>Additional projects <ChevronDown size={16} aria-hidden="true" /></summary>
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
    </section>
  );
}
