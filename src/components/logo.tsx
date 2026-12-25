import { businessConfig } from "@/config/business";

/*
 * Drawn on a 64-unit grid. The bag body runs from y=18 to y=60 and is
 * symmetrical around x=32. The handle continues down the front as a headset.
 */
export const logoShapes = {
  handle: "M20 19v-1a12 12 0 0 1 24 0v1",
  bag: "M12.6 18h38.8a3 3 0 0 1 3 2.72l3.2 35.84A3.2 3.2 0 0 1 54.4 60H9.6a3.2 3.2 0 0 1-3.2-3.44l3.2-35.84A3 3 0 0 1 12.6 18z",
  band: "M20 17.5V30M44 17.5V30",
  cups: "M20 27.5a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-9 0v-6a4.5 4.5 0 0 1 4.5-4.5zM44 27.5a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-9 0v-6a4.5 4.5 0 0 1 4.5-4.5z",
  boom: "M44 41c0 6.5-4 9.5-12 9.5",
};

function Mark() {
  const { handle, bag, band, cups, boom } = logoShapes;
  return (
    <>
      <path d={handle} stroke="#FFCC00" strokeWidth="4.5" />
      <path d={bag} fill="#FFCC00" />
      <path d={band} stroke="#000" strokeWidth="4" />
      <path d={cups} fill="#000" />
      <path d={boom} stroke="#000" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="32" cy="50.5" r="3.6" fill="#000" />
    </>
  );
}

/**
 * Icon and name as one unit. The first line's capitals start level with the
 * top of the bag, and the second line sits level with its base.
 */
export function Logo({ className = "h-11" }: { className?: string }) {
  const [first, ...rest] = businessConfig.brandName.split(" ");
  return (
    <svg
      viewBox="6.4 2 206 62"
      fill="none"
      role="img"
      aria-label={businessConfig.brandName}
      className={`w-auto overflow-visible ${className}`}
    >
      <Mark />
      <text
        fill="currentColor"
        fontSize="25.5"
        fontWeight="700"
        letterSpacing="-0.4"
        style={{ fontStretch: "88%" }}
      >
        <tspan x="72" y="36.36">{first}</tspan>
        <tspan x="72" y="60">{rest.join(" ")}</tspan>
      </text>
    </svg>
  );
}
