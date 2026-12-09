
import { ArrowDown, ArrowUpRight, Mail, GraduationCap, MapPin } from "lucide-react";
import { GithubIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="shell hero-intro">
        <span className="availability"><i /> Open to internships</span>

        <h1>
          Palaparthi <em>Anusha</em><span className="name-dot">.</span>
        </h1>

        <p className="headline">
          AI &amp; Data Engineering <span>|</span> Computer Science Engineering
        </p>

        <p className="intro">
          I like starting with a question. What brings a customer back?
          Which students could use more support? At K L University, I build
          dashboards and models that help people explore those questions.
        </p>

        <div className="actions">
          <a className="button primary" href="#projects">
            Explore My Work <ArrowDown size={16} />
          </a>
          <a
            className="button secondary"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="hero-social">
          <a className="text-link" href="mailto:2300032684cseh1@gmail.com">
            <Mail size={15} /> Email me
          </a>
          <a
            className="text-link"
            href="https://github.com/Anusha-2005"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon className="w-4 h-4" /> GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="hero-meta">
          <span><MapPin /> Vijayawada, India</span>
          <span><GraduationCap /> K L University · 2027</span>
        </div>
      </div>
    </section>
  );
}
