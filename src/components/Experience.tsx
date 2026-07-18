import Reveal from "./Reveal";
import { experiences } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section section--tint">
      <Reveal>
        <p className="eyebrow">02 — experience</p>
        <h2 className="section-title">Where I've worked</h2>
      </Reveal>

      <div className="timeline">
        {experiences.map((exp, i) => (
          <Reveal key={exp.company} delay={i * 90} className="timeline__item">
            <div className="timeline__marker">
              <span className="timeline__dot" />
              {i !== experiences.length - 1 && <span className="timeline__line" />}
            </div>
            <div className="timeline__content">
              <span className="timeline__period">{exp.period}</span>
              <h3 className="timeline__role">{exp.role}</h3>
              <p className="timeline__company">
                {exp.company} <span className="timeline__location">· {exp.location}</span>
              </p>
              <ul className="timeline__points">
                {exp.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
