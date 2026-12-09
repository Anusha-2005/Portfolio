const achievements = [
  ["Academic record", "Earned a 9.43/10 CGPA in Computer Science Engineering at K L University."],
  ["Smart Interviews Program", "Selected for training in algorithms, data structures, and problem-solving."],
  ["University hackathons", "Worked with student teams to build applications during timed development sprints."],
  ["Coding contests", "Participated in monthly algorithmic problem-solving contests."],
];
export default function Achievements() {
  return <section id="achievements" className="section soft"><div className="shell split-heading"><h2>Achievements</h2><div>{achievements.map(([title, detail]) => <article className="record" key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div></div></section>;
}
