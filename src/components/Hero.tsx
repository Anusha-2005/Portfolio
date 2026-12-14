
import { ArrowDown, ArrowUpRight, Mail, GraduationCap, MapPin } from "lucide-react";
import { GithubIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="shell grid gap-10 py-12 text-left sm:py-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-12 lg:gap-20 lg:py-24">
        <div>
          <p className="flex items-center gap-3 text-sm font-medium text-secondary">
            <span aria-hidden="true" className="h-px w-9 bg-accent" />
            Open to internships
          </p>

          <h1 className="my-6 font-serif text-[clamp(3.5rem,8.6vw,7.5rem)] leading-[1.03]">
            <span className="hero-name-mask"><span className="hero-name-line">Palaparthi</span></span>{" "}
            <span className="hero-name-mask"><span className="hero-name-line"><em>Anusha</em><span className="name-dot">.</span></span></span>
          </h1>

          <p className="text-sm font-medium leading-relaxed text-secondary">
            AI &amp; Data Engineering <span aria-hidden="true">·</span> Computer Science Engineering
          </p>
          <div className="hero-meta">
            <span><MapPin aria-hidden="true" /> Vijayawada, India</span>
            <span><GraduationCap aria-hidden="true" /> K L University · 2027</span>
          </div>
        </div>

        <div data-hero-copy className="max-w-[42ch] border-t border-border pt-6">
          <p className="font-serif text-3xl leading-tight text-[var(--accent-text)] lg:text-4xl">
            Data Engineering for AI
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
        </div>
      </div>
    </section>
  );
}
