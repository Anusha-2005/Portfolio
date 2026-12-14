const education = [
  ["University", "K L University"],
  ["Degree", "B.Tech CSE"],
  ["Graduation", "2027"],
  ["CGPA", "9.43 / 10"],
];

export default function About() {
  return (
    <section id="about" className="section shell" aria-labelledby="about-heading">
      <p className="eyebrow">About me</p>
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-24">
        <div className="max-w-[62ch]">
          <h2 id="about-heading">From data to decisions.</h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground">
            I’m a Computer Science Engineering student at K L University specializing in Data Engineering for AI. I enjoy the work between a messy dataset and a useful answer, from cleaning records in Python and SQL to explaining what drives a model’s prediction.
          </p>
          <p className="mt-4 leading-7 text-secondary">
            My projects connect analytics and machine learning with backend APIs and full-stack applications. I’m interested in analyst, data engineering, software development, and AI engineering roles, including generative AI.
          </p>
        </div>
        <dl aria-label="Education details" className="divide-y divide-border border-y border-border">
          {education.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[auto_1fr] items-baseline gap-4 py-4">
              <dt className="text-sm text-secondary">{label}</dt>
              <dd className="text-right font-serif text-xl text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
