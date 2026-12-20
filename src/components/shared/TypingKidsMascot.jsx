import React from "react";

export const TypingKidsMascot = ({ size = 96, mood = "happy", className = "" }) => {
  const eyeY = mood === "sad" ? 46 : 44;
  const mouth =
    mood === "sad"
      ? "M38 62 Q48 56 58 62"
      : mood === "focus"
      ? "M40 60 H56"
      : "M38 58 Q48 68 58 58";

  return (
    <svg
      className={`typingKidsMascot ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      role="img"
      aria-label="Mascote da Digitação Kids"
    >
      <ellipse cx="48" cy="88" rx="22" ry="5" fill="rgba(15,23,42,0.18)" />
      <rect x="30" y="68" width="12" height="16" rx="5" fill="#f59e0b" />
      <rect x="54" y="68" width="12" height="16" rx="5" fill="#f59e0b" />
      <rect x="28" y="80" width="16" height="7" rx="3" fill="#334155" />
      <rect x="52" y="80" width="16" height="7" rx="3" fill="#334155" />
      <rect x="24" y="42" width="48" height="32" rx="16" fill="#e2e8f0" />
      <rect x="38" y="50" width="20" height="14" rx="4" fill="#14b8a6" />
      <rect x="41" y="53" width="6" height="8" rx="1" fill="#fff" />
      <rect x="49" y="53" width="6" height="8" rx="1" fill="#fff" />
      <circle cx="48" cy="34" r="24" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
      <circle cx="48" cy="36" r="17" fill="#2dd4bf" />
      <circle cx="41" cy={eyeY} r="4.2" fill="#0f172a" />
      <circle cx="55" cy={eyeY} r="4.2" fill="#0f172a" />
      <circle cx="42.4" cy={eyeY - 1.4} r="1.3" fill="#fff" />
      <circle cx="56.4" cy={eyeY - 1.4} r="1.3" fill="#fff" />
      <path d={mouth} fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="18" y="30" width="8" height="14" rx="4" fill="#cbd5e1" />
      <rect x="70" y="30" width="8" height="14" rx="4" fill="#cbd5e1" />
      <rect x="46" y="8" width="4" height="10" rx="2" fill="#64748b" />
      <polygon
        points="48,2 50.2,7.2 56,7.4 51.6,11 53.2,16.6 48,13.4 42.8,16.6 44.4,11 40,7.4 45.8,7.2"
        fill="#facc15"
      />
      <rect x="66" y="46" width="16" height="20" rx="5" fill="#f59e0b" />
      <rect x="69" y="50" width="10" height="6" rx="2" fill="#fde68a" />
    </svg>
  );
};

export default TypingKidsMascot;
