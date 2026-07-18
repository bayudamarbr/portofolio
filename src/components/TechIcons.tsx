import type { CSSProperties, ReactElement } from "react";
import { Cloud } from "lucide-react";

type IconProps = { size?: number };

/** Generic atom-style glyph, commonly used to informally represent React. */
function AtomGlyph({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
      <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="currentColor" strokeWidth="2" />
      <ellipse
        cx="16"
        cy="16"
        rx="13"
        ry="5.2"
        stroke="currentColor"
        strokeWidth="2"
        transform="rotate(60 16 16)"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="13"
        ry="5.2"
        stroke="currentColor"
        strokeWidth="2"
        transform="rotate(120 16 16)"
      />
    </svg>
  );
}

function MonogramGlyph({ text, size = 16 }: { text: string } & IconProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        fontSize: size * 0.52,
        fontFamily: "var(--font-mono)",
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      {text}
    </span>
  );
}

export type TechKey = "react" | "typescript" | "laravel" | "php" | "mysql" | "gcp" | "docker";

export const TECH_META: Record<
  TechKey,
  { label: string; color: string; bg: string; icon: (size?: number) => ReactElement }
> = {
  react: {
    label: "React",
    color: "#7ecbff",
    bg: "rgba(126, 203, 255, 0.12)",
    icon: (size) => <AtomGlyph size={size} />,
  },
  typescript: {
    label: "TypeScript",
    color: "#4a8fe0",
    bg: "rgba(74, 143, 224, 0.14)",
    icon: (size) => <MonogramGlyph text="TS" size={size} />,
  },
  laravel: {
    label: "Laravel",
    color: "#ff8a6b",
    bg: "rgba(255, 138, 107, 0.12)",
    icon: (size) => <MonogramGlyph text="La" size={size} />,
  },
  php: {
    label: "PHP",
    color: "#b79bff",
    bg: "rgba(183, 155, 255, 0.12)",
    icon: (size) => <MonogramGlyph text="php" size={size} />,
  },
  mysql: {
    label: "MySQL",
    color: "#6bc9e0",
    bg: "rgba(107, 201, 224, 0.12)",
    icon: (size) => <MonogramGlyph text="My" size={size} />,
  },
  gcp: {
    label: "GCP",
    color: "#7ad1a0",
    bg: "rgba(122, 209, 160, 0.12)",
    icon: (size) => <Cloud size={size} />,
  },
  docker: {
    label: "Docker",
    color: "#5fb0e8",
    bg: "rgba(95, 176, 232, 0.12)",
    icon: (size) => <MonogramGlyph text="Do" size={size} />,
  },
};

export function TechBadge({
  tech,
  size = "md",
  style,
}: {
  tech: TechKey;
  size?: "sm" | "md";
  style?: CSSProperties;
}) {
  const meta = TECH_META[tech];
  const iconSize = size === "sm" ? 14 : 16;
  return (
    <span className={`tech-badge tech-badge--${size}`} style={style}>
      <span
        className="tech-badge__icon"
        style={{ color: meta.color, background: meta.bg }}
      >
        {meta.icon(iconSize)}
      </span>
      {meta.label}
    </span>
  );
}
