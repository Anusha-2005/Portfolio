"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

const email = "2300032684cseh1@gmail.com";

export default function Contact() {
  const [draftRequested, setDraftRequested] = useState(false);
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = data.get("message") + "\r\n\r\n" + data.get("name") + "\r\n" + data.get("email");
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(String(data.get("subject"))) + "&body=" + encodeURIComponent(body);
    setDraftRequested(true);
  }
  return <section id="contact" className="section shell"><div className="about-grid"><div>
    <p className="eyebrow">Contact</p><h2>Let’s work together.</h2>
    <p className="body-copy">For internship opportunities and conversations about data, AI, and software engineering, reach me by email or LinkedIn.</p>
    <address className="contact-details"><a href={"mailto:" + email}><Mail size={17}/> {email}</a>
      <a href="https://www.linkedin.com/in/anusha-palaparthi-5517a034b/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15}/></a>
      <a href="https://github.com/Anusha-2005" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15}/></a>
      <a href="tel:+919727599438">+91 97275 99438</a><span>Vijayawada, Andhra Pradesh, India</span>
    </address>
  </div><form onSubmit={compose} className="contact-form">
    <div className="form-pair"><label>Your name<input name="name" autoComplete="name" required /></label><label>Your email<input name="email" type="email" autoComplete="email" required /></label></div>
    <label>Subject<input name="subject" required maxLength={160}/></label><label>Message<textarea name="message" rows={4} required maxLength={2500}/></label>
    <button className="button primary">Open email draft <ArrowUpRight size={16}/></button>
    <p role="status">{draftRequested ? "Send the draft from your email app. If it didn’t open, email me directly at " + email + "." : "Your email app opens with your message ready to review and send."}</p>
  </form></div></section>;
}
