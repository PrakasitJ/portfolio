import styles from "./planet.module.css";

const RADIUS = 100;
const CELL = 7;

// Half-tone sphere: one square per grid cell, sized by how much light it catches.
function shadePlanet() {
  let path = "";
  for (let y = -RADIUS; y <= RADIUS; y += CELL) {
    for (let x = -RADIUS; x <= RADIUS; x += CELL) {
      const nx = x / RADIUS;
      const ny = y / RADIUS;
      const depth = 1 - nx * nx - ny * ny;
      if (depth < 0) continue;
      const light = nx * -0.55 + ny * -0.5 + Math.sqrt(depth) * 0.67;
      const size = Math.max(light, 0.12) * (CELL - 1);
      const s = size.toFixed(1);
      path += `M${(x - size / 2).toFixed(1)} ${(y - size / 2).toFixed(1)}h${s}v${s}h-${s}z`;
    }
  }
  return path;
}

const PLANET = shadePlanet();

function Satellite({ className }: { className: string }) {
  return (
    <g className={className}>
      <g className={styles.x}>
        <g className={styles.y}>
          <rect x="-6.5" y="-6.5" width="13" height="13" className="fill-star-dust-white" />
        </g>
      </g>
    </g>
  );
}

export function Planet({ className }: { className?: string }) {
  return (
    <svg data-planet viewBox="-180 -130 360 260" className={className} aria-hidden="true">
      <g transform="rotate(-18)">
        <path
          d="M-168 0A168 44 0 0 1 168 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="2 6"
          opacity="0.5"
        />
        <Satellite className={styles.behind} />
      </g>
      <circle r={RADIUS + 3} className="fill-void-black" />
      <path d={PLANET} fill="currentColor" />
      <g transform="rotate(-18)">
        <path d="M-168 0A168 44 0 0 0 168 0" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 6" />
        <Satellite className={styles.front} />
      </g>
    </svg>
  );
}
