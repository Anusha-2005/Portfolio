import { Braces, ChartColumn, Brain, Server, Layout, Database, GitBranch, Cloud } from "lucide-react";

const categories = [
  {title:"Programming", icon:Braces, skills:["Python","C++","C","JavaScript","SQL"]},
  {title:"Data analytics", icon:ChartColumn, skills:["Pandas","NumPy","Excel","Power BI","DAX","EDA","Data visualization"]},
  {title:"AI & machine learning", icon:Brain, skills:["Scikit-learn","Machine learning","Predictive modelling","Feature engineering","Model evaluation","SHAP","LLM APIs"]},
  {title:"Backend", icon:Server, skills:["Python","Flask","FastAPI","Node.js","Express.js","REST APIs"]},
  {title:"Frontend", icon:Layout, skills:["React","Next.js","HTML5","CSS3"]},
  {title:"Databases", icon:Database, skills:["MySQL","MongoDB","SQLite"]},
  {title:"DevOps", icon:GitBranch, skills:["Git","GitHub","Docker","GitHub Actions","Postman"]},
  {title:"Cloud", icon:Cloud, skills:["AWS","Microsoft Azure"]},
];

export default function Skills() {
  return <section id="skills" className="section soft"><div className="shell">
    <h2>Technical skills</h2>
    <div className="skill-grid">{categories.map(({title, icon:Icon, skills}) => <article className="skill-card" key={title}>
      <Icon size={21} aria-hidden="true"/><h3>{title}</h3><ul className="tags">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
    </article>)}</div>
  </div></section>;
}
