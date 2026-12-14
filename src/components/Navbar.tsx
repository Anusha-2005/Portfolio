"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = ["Projects", "About", "Skills", "Experience", "Certifications", "Achievements", "Leadership", "Resume"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-10% 0px -65% 0px" });
    document.querySelectorAll("main section[id]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <header className="site-header" onKeyDown={event => {
    if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <div className="shell nav-row">
      <a href="#home" className="brand" onClick={() => setOpen(false)}><span className="monogram">pa</span> Palaparthi Anusha</a>
      <button ref={toggle} className="menu-button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="section-links" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="section-links" aria-label="Sections" className={open ? "section-links expanded" : "section-links"}>
        {links.map(label => <a key={label} href={"#" + label.toLowerCase()} aria-current={active === label.toLowerCase() ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={15}/></a>
    </div>
    <span className="reading-progress" aria-hidden="true" />
  </header>;
}
