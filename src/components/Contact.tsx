import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section section--tint contact">
      <Reveal>
        <p className="eyebrow">06 — contact</p>
        <h2 className="section-title">Let's work together</h2>
        <p className="contact__lead">
          Open to fullstack development, backend, and IT infrastructure opportunities. Feel
          free to reach out — I usually reply within a day.
        </p>
      </Reveal>

      <Reveal delay={100} className="contact__grid">
        <a className="contact__card" href={`mailto:${profile.email}`}>
          <Mail size={18} />
          <div>
            <span className="contact__card-label">Email</span>
            <span className="contact__card-value">{profile.email}</span>
          </div>
        </a>
        <a className="contact__card" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
          <Phone size={18} />
          <div>
            <span className="contact__card-label">Phone</span>
            <span className="contact__card-value">{profile.phone}</span>
          </div>
        </a>
        <a className="contact__card" href={profile.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon size={18} />
          <div>
            <span className="contact__card-label">LinkedIn</span>
            <span className="contact__card-value">/in/{profile.handle}</span>
          </div>
        </a>
        <a className="contact__card" href={profile.github} target="_blank" rel="noreferrer">
          <GithubIcon size={18} />
          <div>
            <span className="contact__card-label">GitHub</span>
            <span className="contact__card-value">@{profile.handle}</span>
          </div>
        </a>
      </Reveal>
    </section>
  );
}
