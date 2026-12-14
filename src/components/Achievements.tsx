const achievements = [
  ["Academic record", "Earned a 9.43/10 CGPA in Computer Science Engineering at K L University."],
  ["Smart Interviews Program", "Selected for training in algorithms, data structures, and problem-solving."],
  ["University hackathons", "Worked with student teams to build applications during timed development sprints."],
  ["Coding contests", "Participated in monthly algorithmic problem-solving contests."],
];

export default function Achievements() {
  return (
    <section id="achievements" className="section soft" aria-labelledby="achievements-heading">
      <div className="shell grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <span aria-hidden="true" className="mb-4 block h-px w-10 bg-accent" />
          <h2 id="achievements-heading">Achievements</h2>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {achievements.map(([title, detail]) => (
            <li key={title} className="border-t border-border py-6">
              <h3 className="text-2xl leading-tight">{title}</h3>
              <p className="mt-3 max-w-prose leading-7 text-foreground">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
