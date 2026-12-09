export default function About() {
  return (
    <section id="about" className="section shell">
      <div className="about-grid">
        <div><p className="eyebrow">About me</p><h2>From data to decisions.</h2>
          <p className="body-copy">I’m a Computer Science Engineering student at K L University specializing in Data Engineering for AI. I enjoy the work between a messy dataset and a useful answer, from cleaning records in Python and SQL to explaining what drives a model’s prediction.</p>
          <p className="body-copy">My projects connect analytics and machine learning with backend APIs and full-stack applications. I’m interested in analyst, data engineering, software development, and AI engineering roles, including generative AI.</p>
        </div>
        <dl className="profile-facts">{[["University","K L University"],["Degree","B.Tech CSE"],["Graduation","2027"],["CGPA","9.43 / 10"]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>
  );
}
