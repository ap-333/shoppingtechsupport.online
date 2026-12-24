import type { ReactNode } from "react";

const Y = "#FFCC00"; // bumblebee yellow
const YD = "#C79A00"; // yellow in shade
const G = "#39FF14"; // neon green
const W = "#F7F7F5";
const D = "#1C1C1C"; // device body
const L = "#4A4A4A"; // quiet line
const K = "#000000";

const dark = { fill: D, stroke: L, strokeWidth: 2 };

export function Parcel() {
  return (
    <>
      <path d="M0 9 22 0l22 9-22 9z" fill={Y} />
      <path d="M0 9v24l22 9V18z" fill={YD} />
      <path d="M44 9v24l-22 9V18z" fill="#E0B100" />
      <path d="m10 4.9 22 9v9l5-2v-9l-22-9z" fill={K} opacity=".8" />
    </>
  );
}

export function MapPin() {
  return (
    <>
      <path d="M15 0a15 15 0 0 1 15 15c0 11-15 25-15 25S0 26 0 15A15 15 0 0 1 15 0z" fill={G} />
      <circle cx="15" cy="15" r="6" fill={K} />
    </>
  );
}

function Cursor() {
  return <path d="M0 0v22l6-5 4 9 5-2-4-9h8z" fill={W} stroke={K} strokeWidth="2" strokeLinejoin="round" />;
}

function Tick() {
  return (
    <>
      <circle r="13" fill={G} />
      <path d="m-5.5 0 4 4 7-8" stroke={K} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** Speech bubble; the caller draws its contents. */
function Bubble({ fill, stroke }: { fill: string; stroke?: string }) {
  return (
    <path
      d="M8 0h44a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H24L12 48V38H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z"
      fill={fill}
      stroke={stroke}
      strokeWidth="2"
    />
  );
}

function Window({ children }: { children?: ReactNode }) {
  return (
    <>
      <rect x="35" y="28" width="130" height="94" rx="9" {...dark} />
      <path d="M35 47h130" stroke={L} strokeWidth="2" />
      <circle cx="46" cy="38" r="3" fill={Y} />
      <circle cx="56" cy="38" r="3" fill={L} />
      <circle cx="66" cy="38" r="3" fill={L} />
      {children}
    </>
  );
}

const line = (x: number, y: number, w: number, fill = L) => (
  <rect x={x} y={y} width={w} height="6" rx="3" fill={fill} />
);

const scenes = {
  /** A highlight moves down an account menu to the right section. */
  account: (
    <>
      <rect x="28" y="22" width="144" height="106" rx="11" {...dark} />
      <circle cx="62" cy="60" r="19" fill={Y} />
      <circle cx="62" cy="54" r="6.5" fill={K} />
      <path d="M50 70a12 9 0 0 1 24 0z" fill={K} />
      {line(44, 92, 36)}
      {line(50, 104, 24)}
      <path d="M96 22v106" stroke={L} strokeWidth="2" />
      {line(116, 45, 40)}
      {line(116, 65, 30)}
      {line(116, 85, 36)}
      {line(116, 105, 26)}
      <g className="m-step">
        <rect x="106" y="39" width="58" height="18" rx="6" fill="none" stroke={G} strokeWidth="2.5" />
        <g transform="translate(150 50)"><Cursor /></g>
      </g>
    </>
  ),
  /** A scan line reads down a receipt to pick out the details. */
  order: (
    <>
      <g className="m-float-slow">
        <path d="M58 14h76v112l-9.5-8-9.5 8-9.5-8-9.5 8-9.5-8-9.5 8-9.5-8-9.5 8z" fill={W} />
        <rect x="70" y="26" width="28" height="8" rx="2" fill={K} />
        {line(70, 46, 34, "#B8B8B4")}
        {line(110, 46, 13, "#B8B8B4")}
        {line(70, 60, 26, "#B8B8B4")}
        {line(110, 60, 13, "#B8B8B4")}
        {line(70, 74, 30, "#B8B8B4")}
        {line(110, 74, 13, "#B8B8B4")}
        {line(70, 94, 20, K)}
        {line(104, 94, 19, K)}
        <rect className="m-scan" x="64" y="41" width="64" height="16" rx="5" fill={G} fillOpacity=".3" stroke={G} strokeWidth="2.5" />
      </g>
      <g className="m-tilt">
        <path d="m152 106 15 16" stroke={YD} strokeWidth="9" strokeLinecap="round" />
        <circle cx="140" cy="93" r="18" fill={K} fillOpacity=".25" stroke={Y} strokeWidth="6" />
      </g>
    </>
  ),
  /** A delivery truck drives toward its destination. */
  delivery: (
    <>
      <path className="m-dash" d="M8 118h184" stroke={L} strokeWidth="3" strokeDasharray="12 8" />
      <g stroke={G} strokeWidth="3" strokeLinecap="round">
        <path className="m-dash" d="M10 66h24" strokeDasharray="14 6" />
        <path className="m-dash" d="M4 82h24" strokeDasharray="8 12" />
      </g>
      <g className="m-drive">
        <rect x="40" y="48" width="66" height="54" rx="5" fill={Y} />
        <path d="M110 62h20l16 18v22h-36z" fill={YD} />
        <path d="M117 68h11l10 12h-21z" fill={K} />
        <path d="M62 66h22M62 76h14" stroke={K} strokeWidth="4" strokeLinecap="round" />
      </g>
      {[64, 126].map((x) => (
        <g key={x}>
          <circle cx={x} cy="104" r="11" fill={K} stroke={W} strokeWidth="4" />
          <circle cx={x} cy="104" r="2.5" fill={W} />
        </g>
      ))}
      <ellipse className="m-pulse" cx="172" cy="74" rx="14" ry="6" fill="none" stroke={G} strokeWidth="2" />
      <g className="m-float"><g transform="translate(157 32)"><MapPin /></g></g>
    </>
  ),
  /** A page that is still loading, and the tool for checking it. */
  technical: (
    <>
      <Window>
        <circle cx="100" cy="82" r="18" fill="none" stroke={L} strokeWidth="5" />
        <path className="m-spin" d="M100 64a18 18 0 1 1-18 18" fill="none" stroke={G} strokeWidth="5" strokeLinecap="round" />
        {line(80, 108, 40)}
      </Window>
      <g className="m-tilt">
        <path
          transform="translate(128 74) scale(2.7)"
          d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
          fill={Y}
          stroke={K}
          strokeWidth="1"
        />
      </g>
    </>
  ),
  /** Items drop into a cart, then the order is confirmed. */
  purchase: (
    <>
      <g className="m-drop"><g transform="translate(66 30) scale(.85)"><Parcel /></g></g>
      <g className="m-drop-late">
        <rect x="110" y="34" width="26" height="32" rx="4" fill={W} />
        <path d="M117 40a6 6 0 0 0 12 0" stroke={K} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      <path d="M26 42h16l18 62h74" fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 58h102l-12 36H58z" fill={Y} />
      <path d="M78 66l3 20M100 66v20M122 66l-3 20" stroke={K} strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="120" r="8" fill={K} stroke={W} strokeWidth="4" />
      <circle cx="126" cy="120" r="8" fill={K} stroke={W} strokeWidth="4" />
      <g className="m-float"><g transform="translate(166 44)"><Tick /></g></g>
    </>
  ),
  /** A headset between a question and an answer. */
  helpdesk: (
    <>
      <circle className="m-pulse" cx="100" cy="84" r="46" fill="none" stroke={G} strokeWidth="2" />
      <circle className="m-pulse-late" cx="100" cy="84" r="46" fill="none" stroke={G} strokeWidth="2" />
      <path d="M66 88V76a34 34 0 0 1 68 0v12" fill="none" stroke={Y} strokeWidth="8" strokeLinecap="round" />
      <rect x="56" y="80" width="20" height="34" rx="8" fill={Y} />
      <rect x="124" y="80" width="20" height="34" rx="8" fill={Y} />
      <path d="M134 112c0 14-12 18-24 18" fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" />
      <circle cx="106" cy="130" r="6" fill={G} />
      <g className="m-float">
        <g transform="translate(6 14) scale(.8)">
          <Bubble fill={W} />
          <path d="M24 14a6.5 6.5 0 1 1 9 6c-2 1-3 2-3 4" stroke={K} strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="30" cy="31" r="2.6" fill={K} />
        </g>
      </g>
      <g className="m-float-slow">
        <g transform="translate(144 24) scale(.8)">
          <Bubble fill={D} stroke={G} />
          {line(12, 11, 36, G)}
          {line(12, 22, 22, G)}
        </g>
      </g>
    </>
  ),
  /** A route across a page, from the cursor to the right place. */
  guide: (
    <>
      <Window>
        <path className="m-dash" d="M58 104c24 0 16-36 44-36s18 24 42 18" fill="none" stroke={G} strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
        {line(48, 58, 34)}
        {line(98, 106, 50)}
      </Window>
      <g className="m-float"><g transform="translate(130 44)"><MapPin /></g></g>
      <g className="m-tilt"><g transform="translate(44 96) scale(1.3)"><Cursor /></g></g>
      <g className="m-float-slow">
        <circle cx="34" cy="34" r="19" fill={Y} />
        <path d="m42 26-5 12-11 5 5-12z" fill={K} />
      </g>
    </>
  ),
  /** A question answered. */
  question: (
    <>
      <g className="m-float">
        <g transform="translate(22 18) scale(1.75)">
          <Bubble fill={Y} />
          <path d="M23 13.5a7 7 0 1 1 10 6.3c-2.3 1.1-3 2.2-3 4.2" stroke={K} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <circle cx="30" cy="31" r="2.8" fill={K} />
        </g>
      </g>
      <g className="m-float-slow">
        <g transform="translate(180 72) scale(-1.3 1.3)"><Bubble fill={D} stroke={L} /></g>
        <g transform="translate(118 97)"><Tick /></g>
        {line(138, 87, 30)}
        {line(138, 99, 20)}
      </g>
    </>
  ),
  /** A ringing phone. */
  phone: (
    <>
      <circle className="m-pulse" cx="100" cy="75" r="56" fill="none" stroke={G} strokeWidth="2" />
      <circle className="m-pulse-late" cx="100" cy="75" r="56" fill="none" stroke={G} strokeWidth="2" />
      <g className="m-ring">
        <rect x="68" y="12" width="64" height="124" rx="12" fill={D} stroke={W} strokeWidth="3" />
        <rect x="90" y="20" width="20" height="4" rx="2" fill={L} />
        <circle cx="100" cy="68" r="23" fill={Y} />
        <path
          transform="translate(87.5 55.5) scale(1.04)"
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
          fill={K}
        />
        {line(84, 106, 32)}
        {line(90, 118, 20)}
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type SceneName = keyof typeof scenes;

/** Decorative animated artwork. The page text always carries the meaning. */
export function Scene({
  name,
  className = "",
}: {
  name: SceneName;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`motion scene-art ${className}`}>
      <svg viewBox="0 0 200 150" fill="none" className="h-full w-full">
        {scenes[name]}
      </svg>
    </div>
  );
}

/** Hero artwork: a parcel's route running along the top of the example screen. */
export function DeliveryRoute({ className = "" }: { className?: string }) {
  const route = "M58 74C150 4 330 4 424 62";
  return (
    <div aria-hidden="true" className={`motion scene-art aspect-[48/11] ${className}`}>
      <svg viewBox="0 0 480 110" fill="none" className="w-full">
        <path d={route} className="m-dash" stroke={L} strokeWidth="3" strokeDasharray="10 10" strokeLinecap="round" />
        <circle r="7" fill={G} className="m-travel" style={{ "--route": `path("${route}")` } as React.CSSProperties} />
        <g className="m-float"><g transform="translate(14 46) scale(1.45)"><Parcel /></g></g>
        <ellipse className="m-pulse" cx="430" cy="100" rx="24" ry="7" stroke={G} strokeWidth="2" />
        <g className="m-float-slow"><g transform="translate(408 40) scale(1.45)"><MapPin /></g></g>
      </svg>
    </div>
  );
}
