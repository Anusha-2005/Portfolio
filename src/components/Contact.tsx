"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

const email = "2300032684cseh1@gmail.com";
const fieldClass = "mt-2 block w-full min-w-0 rounded-none border-b border-secondary bg-card px-3 py-3 text-base font-normal text-foreground focus:border-accent";
const linkClass = "inline-flex min-h-11 items-center gap-2 underline decoration-accent underline-offset-4";

export default function Contact() {
  const [draftRequested, setDraftRequested] = useState(false);
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = data.get("message") + "\r\n\r\n" + data.get("name") + "\r\n" + data.get("email");
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(String(data.get("subject"))) + "&body=" + encodeURIComponent(body);
    setDraftRequested(true);
  }
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section shell grid items-start gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading">Let’s work together.</h2>
        <p className="body-copy">For internship opportunities and conversations about data, AI, and software engineering, reach me by email or LinkedIn.</p>
        <address className="mt-7 grid justify-items-start border-t border-border pt-4 not-italic">
          <a href={"mailto:" + email} className={linkClass}>
            <Mail size={17} aria-hidden="true" className="shrink-0 text-accent" />
            <span className="break-all">{email}</span>
          </a>
          <a href="tel:+919727599438" className={linkClass}>
            <Phone size={17} aria-hidden="true" className="text-accent" /> +91 97275 99438
          </a>
          <div className="flex flex-wrap gap-x-6 text-sm font-medium">
            <a href="https://www.linkedin.com/in/anusha-palaparthi-5517a034b/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="https://github.com/Anusha-2005" target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <span className="mt-3 text-sm text-secondary">Vijayawada, Andhra Pradesh, India</span>
        </address>
      </div>
      <form onSubmit={compose} className="grid min-w-0 gap-5 border-t border-border pt-6 text-sm font-medium">
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          <label>Your name<input className={fieldClass} name="name" autoComplete="name" required /></label>
          <label>Your email<input className={fieldClass} name="email" type="email" autoComplete="email" required /></label>
        </div>
        <label>Subject<input className={fieldClass} name="subject" required maxLength={160} /></label>
        <label>Message<textarea className={fieldClass} name="message" rows={4} required maxLength={2500} /></label>
        <button type="submit" className="button primary justify-self-start">
          Open email draft <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p role="status" className="text-sm font-normal leading-relaxed text-secondary">
          {draftRequested ? "Send the draft from your email app. If it didn’t open, email me directly at " + email + "." : "Your email app opens with your message ready to review and send."}
        </p>
      </form>
    </section>
  );
}
