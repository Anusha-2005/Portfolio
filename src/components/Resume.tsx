import { Download, FileText } from "lucide-react";

export default function Resume() {
  return <section id="resume" className="shell resume-panel"><div><p className="eyebrow">Education &amp; résumé</p><h2>Palaparthi Anusha</h2>
    <p>B.Tech in Computer Science Engineering · K L University · Class of 2027</p>
    <details><summary>Earlier education</summary><p>Sarla Higher Secondary School · CBSE<br />Class XII, 2023 · 80.3%<br />Class X, 2021 · 85%</p></details>
  </div><a className="button secondary" href="/resume.pdf" download><FileText size={16} /> Download Resume <Download size={15} /></a></section>;
}
