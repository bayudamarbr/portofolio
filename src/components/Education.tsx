import Reveal from "./Reveal";
import { education } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal>
        <p className="eyebrow">03 — education</p>
        <h2 className="section-title">Academic background</h2>
      </Reveal>

      <div className="edu-grid">
        {education.map((ed, i) => (
          <Reveal key={ed.school} delay={i * 100} className="edu-card">
            <span className="edu-card__period">{ed.period}</span>
            <h3>{ed.school}</h3>
            <p className="edu-card__degree">{ed.degree}</p>
            <p className="edu-card__location">{ed.location}</p>
            {ed.points.length > 0 && (
              <ul>
                {ed.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
