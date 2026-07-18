import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight, ChevronRight, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { TechBadge, type TechKey } from "./TechIcons";
import DeskIllustration from "./DeskIllustration";

const CORE_TECH: TechKey[] = ["react", "typescript", "laravel", "php", "mysql", "docker", "gcp"];

// Floating badges along the sides of the terminal (desktop layout).
const LEFT_BADGES: { tech: TechKey; style: CSSProperties }[] = [
  { tech: "react", style: { top: "6%" } },
  { tech: "typescript", style: { top: "42%" } },
  { tech: "php", style: { top: "78%" } },
];

const RIGHT_BADGES: { tech: TechKey; style: CSSProperties }[] = [
  { tech: "laravel", style: { top: "2%" } },
  { tech: "docker", style: { top: "32%" } },
  { tech: "mysql", style: { top: "62%" } },
  { tech: "gcp", style: { top: "88%" } },
];

const TERMINAL_LINES: { cmd: string; out: string | string[] }[] = [
  { cmd: "whoami", out: profile.name },
  { cmd: "current_role", out: "IT Support @ Bank Rakyat Indonesia" },
  { cmd: "education", out: "B.Sc. Information Systems" },
  { cmd: "currently_learning", out: ["React", "TypeScript", "Cloud Architecture"] },
  { cmd: "career_goal", out: "Fullstack Developer" },
];

function Terminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showOutput, setShowOutput] = useState<boolean[]>(TERMINAL_LINES.map(() => false));
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= TERMINAL_LINES.length) {
      setDone(true);
      return;
    }
    const current = TERMINAL_LINES[lineIndex].cmd;

    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 32);
      return () => clearTimeout(t);
    }

    const revealTimer = setTimeout(() => {
      setShowOutput((prev) => {
        const next = [...prev];
        next[lineIndex] = true;
        return next;
      });
      const nextLineTimer = setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 280);
      return () => clearTimeout(nextLineTimer);
    }, 160);

    return () => clearTimeout(revealTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charIndex, lineIndex]);

  return (
    <div
      className="terminal"
      role="img"
      aria-label={`${profile.name}, ${profile.role}, based in ${profile.location}`}
    >
      <div className="terminal__bar">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__path">bayu@portfolio: ~</span>
      </div>
      <div className="terminal__body">
        {TERMINAL_LINES.map((line, i) => {
          const isCurrentTyping = i === lineIndex && !done;
          const alreadyPassed = i < lineIndex || done;
          if (!alreadyPassed && !isCurrentTyping) return null;

          const text = alreadyPassed ? line.cmd : line.cmd.slice(0, charIndex);

          return (
            <div key={line.cmd} className="terminal__line">
              <div className="terminal__row">
                <span className="terminal__prompt">$</span>
                <span className="terminal__cmd">{text}</span>
                {isCurrentTyping && <span className="terminal__cursor" />}
              </div>
              {showOutput[i] &&
                (Array.isArray(line.out) ? (
                  <div className="terminal__tags">
                    {line.out.map((tag) => (
                      <span key={tag} className="terminal__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="terminal__output">{line.out}</div>
                ))}
            </div>
          );
        })}
        {done && (
          <div className="terminal__row">
            <span className="terminal__prompt">$</span>
            <span className="terminal__cursor" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__layout">
        {/* ---------- Left: intro ---------- */}
        <div className="hero__intro">
          <p className="eyebrow eyebrow--plain">Hi, I&apos;m</p>

          <h1 className="hero__title">
            {profile.name}
            <span className="hero__title-cursor" aria-hidden="true" />
          </h1>

          <p className="hero__tagline">
            Fullstack <span className="hero__accent">Web Developer</span> &amp;{" "}
            <span className="hero__accent">IT Support</span> Specialist
          </p>

          <p className="hero__summary">
            Information Systems graduate with experience in enterprise IT support and modern
            web development. Passionate about building scalable applications, backend APIs,
            and cloud-based solutions that solve real business problems.
          </p>

          <div className="hero__badges">
            <span className="pill">
              <MapPin size={14} />
              {profile.location}
            </span>
            <span className="pill pill--status">
              <span className="status-dot" />
              Open to Opportunities
            </span>
          </div>

          <div className="hero__actions">
            <a
              className="btn btn--primary"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get In Touch
              <ArrowRight size={15} />
            </a>
            <a
              className="btn btn--ghost"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Projects
              <ChevronRight size={15} />
            </a>
          </div>

          <div className="hero__stack">
            <p className="hero__stack-label">Core Technologies</p>
            <div className="hero__stack-grid">
              {CORE_TECH.map((tech) => (
                <TechBadge key={tech} tech={tech} size="sm" />
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Right: visual ---------- */}
        <div className="hero__visual">
          <div className="hero__illustration">
            <DeskIllustration />
          </div>

          <div className="hero__terminal-row">
            <div className="hero__side-badges hero__side-badges--left">
              {LEFT_BADGES.map((b) => (
                <span key={b.tech} className="hero__floating-badge" style={b.style}>
                  <TechBadge tech={b.tech} />
                </span>
              ))}
            </div>

            <Terminal />

            <div className="hero__side-badges hero__side-badges--right">
              {RIGHT_BADGES.map((b) => (
                <span key={b.tech} className="hero__floating-badge" style={b.style}>
                  <TechBadge tech={b.tech} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
