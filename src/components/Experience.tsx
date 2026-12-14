interface TimelineItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
  skillsLearned: string[];
  certificateLink?: string;
}

const experiences: TimelineItem[] = [
  {
    role: "ServiceNow Platform Intern",
    company: "ServiceNow University Virtual Internship",
    duration: "Apr 2026",
    description: [
      "Completed training in ServiceNow fundamentals, workflows, reporting, Agentic AI, and platform administration.",
      "Gained hands-on exposure to Automated Test Framework and workflow automation concepts.",
    ],
    skillsLearned: ["ServiceNow Platform", "Workflows", "Reporting", "Agentic AI", "Automated Test Framework"],
    certificateLink: "https://drive.google.com/file/d/1gXhkq2cneVs8YmVO4P_7dQt1D_mHdcwb/view?usp=sharing",
  },
  {
    role: "Machine Learning Intern",
    company: "Google AI Virtual Internship (via Eduskills)",
    duration: "Apr – Jun 2025",
    description: [
      "Developed machine learning models using Python and Scikit-learn for supervised learning tasks.",
      "Performed data preprocessing and model evaluation on practical datasets.",
    ],
    skillsLearned: ["Python", "Scikit-learn", "Machine Learning", "Data Preprocessing", "Model Evaluation"],
    certificateLink: "https://drive.google.com/file/d/1ZT2xn4WU3Z3V1DzxsJTebD44ejzpOgeo/view?usp=sharing",
  },
  {
    role: "Networking & Cybersecurity Intern",
    company: "Cisco AICTE Virtual Internship",
    duration: "May – Jul 2024",
    description: [
      "Completed hands-on training in networking fundamentals and cybersecurity using Cisco Packet Tracer and Cisco Networking Academy tools.",
    ],
    skillsLearned: ["Networking Fundamentals", "Cybersecurity", "Cisco Packet Tracer", "Network Security"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section shell" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {experiences.map(exp => (
          <article key={exp.company} className="grid items-baseline gap-3 py-8 sm:grid-cols-[minmax(8rem,0.32fr)_minmax(0,1fr)] sm:gap-8 lg:py-10">
            <p className="text-sm font-medium tabular-nums text-[var(--accent-text)]">{exp.duration}</p>
            <div className="max-w-prose">
              <h3 className="text-2xl leading-tight text-foreground lg:text-3xl">{exp.role}</h3>
              <p className="mt-2 font-medium">{exp.company}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 marker:text-accent">
                {exp.description.map(line => <li key={line}>{line}</li>)}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-secondary">{exp.skillsLearned.join(" · ")}</p>
              {exp.certificateLink && (
                <a
                  href={exp.certificateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Internship certificate for ${exp.role}`}
                  className="mt-4 inline-block py-1 text-sm font-medium underline decoration-accent underline-offset-4"
                >
                  Internship certificate <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
