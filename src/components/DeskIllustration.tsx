export default function DeskIllustration() {
  return (
    <svg
      viewBox="0 0 320 200"
      className="desk-illustration"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* desk surface */}
      <line x1="10" y1="168" x2="310" y2="168" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />

      {/* lamp */}
      <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 168 L60 150" />
        <path d="M60 150 L95 118" />
        <path d="M95 118 L128 132" />
        <path d="M100 124 L124 136" />
        <circle cx="112" cy="128" r="3" fill="currentColor" stroke="none" opacity="0.9" />
      </g>
      <ellipse cx="112" cy="128" rx="22" ry="10" fill="currentColor" opacity="0.08" />

      {/* plant */}
      <g stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M158 168 L158 140" />
        <path d="M158 148 C148 138, 142 130, 146 118" />
        <path d="M158 144 C168 132, 174 126, 172 112" />
        <path d="M158 152 C150 146, 146 142, 148 134" />
        <rect x="146" y="152" width="24" height="16" rx="2" />
      </g>

      {/* stacked books */}
      <g stroke="currentColor" strokeWidth="1.4" fill="none">
        <rect x="188" y="156" width="46" height="10" rx="1.5" />
        <rect x="192" y="146" width="40" height="10" rx="1.5" />
        <rect x="188" y="136" width="34" height="10" rx="1.5" />
      </g>

      {/* code bracket accent */}
      <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
        <path d="M242 92 L226 108 L242 124" />
        <path d="M262 92 L278 108 L262 124" />
      </g>

      {/* dotted ambience */}
      <g fill="currentColor" opacity="0.35">
        <circle cx="30" cy="60" r="1.6" />
        <circle cx="270" cy="50" r="1.6" />
        <circle cx="300" cy="100" r="1.6" />
        <circle cx="20" cy="120" r="1.6" />
      </g>
    </svg>
  );
}
