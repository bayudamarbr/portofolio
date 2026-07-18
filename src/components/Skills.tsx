import Reveal from "./Reveal";
import { skillGroups } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section section--tint">
      <Reveal>
        <p className="eyebrow">04 — skills</p>
        <h2 className="section-title">Toolbox</h2>
      </Reveal>

      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={i * 70} className="skill-card">
            <h3 className="skill-card__label">{group.label}</h3>
            <div className="skill-card__chips">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
