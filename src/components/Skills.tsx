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
  return (
    <section id="skills" className="section soft" aria-labelledby="skills-heading">
      <div className="shell grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] lg:gap-14">
        <h2 id="skills-heading">Technical skills</h2>
        <dl className="divide-y divide-border border-y border-border">
          {categories.map(({ title, icon: Icon, skills }) => (
            <div key={title} className="grid items-baseline gap-2 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-5">
              <dt className="flex items-baseline gap-3 font-serif text-xl leading-snug text-foreground">
                <Icon size={16} aria-hidden="true" className="shrink-0 self-center text-accent" />
                {title}
              </dt>
              <dd className="pl-7 leading-7 text-foreground sm:pl-0">{skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
