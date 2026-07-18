import Reveal from "./Reveal";
import { profile, languages, certifications } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section about">
      <Reveal>
        <p className="eyebrow">01 — about</p>
        <h2 className="section-title">A closer look</h2>
      </Reveal>

      <div className="about__grid">
        <Reveal className="about__text">
          <p>
            I'm an Information System graduate from Universitas Negeri Semarang, currently working as
            IT Staff at Bank Rakyat Indonesia's Majalengka branch office — keeping infrastructure,
            e‑channels, and application systems running for 34 work units. Before that, I built
            web applications and internal tools with Laravel and React, and explored cloud
            deployment through Google's Bangkit Academy.
          </p>
          <p>
            What I enjoy most is the overlap between the two sides of my experience: understanding how
            systems break (and keeping them from breaking) as IT support, and building the systems
            themselves as a developer. That combination is what I bring to every project.
          </p>
        </Reveal>

        <Reveal className="about__side" delay={120}>
          <div className="info-card">
            <h3>Languages</h3>
            <ul className="info-list">
              {languages.map((l) => (
                <li key={l.label}>
                  <span>{l.label}</span>
                  <span className="info-list__meta">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="info-card">
            <h3>Certifications</h3>
            <ul className="info-list info-list--stack">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={80}>
        <div className="about__meta">
          <span>{profile.location}</span>
          <span className="dot" />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span className="dot" />
          <span>{profile.phone}</span>
        </div>
      </Reveal>
    </section>
  );
}
