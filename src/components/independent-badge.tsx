/**
 * Brand emblem stating that the service is independent. It deliberately avoids
 * shields, stars and ticks, which would suggest a certification or an award.
 */
function Headset() {
  return (
    <>
      <path d="M-20 6V0a20 20 0 0 1 40 0v6" stroke="#000" strokeWidth="5" strokeLinecap="round" />
      <rect x="-26" y="2" width="12" height="20" rx="5" fill="#000" />
      <rect x="14" y="2" width="12" height="20" rx="5" fill="#000" />
      <path d="M20 21c0 8-7 11-14 11" stroke="#000" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="3" cy="32" r="4" fill="#000" />
    </>
  );
}

/** Full emblem with its wording around the rim. */
export function IndependentBadge({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Independent support. Not affiliated with any retailer."
      className={`motion scene-art aspect-square ${className}`}
    >
      <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
        <defs>
          <path id="badge-rim" d="M120 120m-92 0a92 92 0 1 1 184 0a92 92 0 1 1-184 0" />
        </defs>
        <circle cx="120" cy="120" r="116" fill="#000" stroke="#FFCC00" strokeWidth="4" />
        <g className="m-orbit">
          <text fill="#F7F7F5" fontSize="17" fontWeight="600">
            <textPath href="#badge-rim" textLength="570" lengthAdjust="spacing">
              Independent support • Not affiliated with any retailer •{" "}
            </textPath>
          </text>
        </g>
        <circle cx="120" cy="120" r="79" fill="#FFCC00" />
        <circle cx="120" cy="120" r="72" stroke="#000" strokeWidth="2" />
        <g transform="translate(120 88)">
          <Headset />
        </g>
        <text textAnchor="middle" fill="#000" fontWeight="700">
          <tspan x="120" y="148" fontSize="18">Independent</tspan>
          <tspan x="120" y="168" fontSize="18">Support</tspan>
        </text>
      </svg>
    </div>
  );
}

/** Small emblem for use beside text that already says the same thing. */
export function IndependentMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="47" fill="#000" stroke="#FFCC00" strokeWidth="4" />
      <circle cx="50" cy="50" r="38" fill="#FFCC00" />
      <g transform="translate(50 45) scale(.9)">
        <Headset />
      </g>
    </svg>
  );
}
