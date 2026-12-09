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
  return <section id="experience" className="section shell split-heading"><h2>Experience</h2><div>
    {experiences.map(exp => <article key={exp.company} className="record">
      <small>{exp.duration}</small><h3>{exp.role}</h3><p><strong>{exp.company}</strong></p>
      <ul>{exp.description.map(line => <li key={line}>{line}</li>)}</ul>
      <ul className="tags">{exp.skillsLearned.map(skill => <li key={skill}>{skill}</li>)}</ul>
      {exp.certificateLink && <a href={exp.certificateLink} target="_blank" rel="noopener noreferrer">Internship certificate ↗</a>}
    </article>)}
  </div></section>;
}