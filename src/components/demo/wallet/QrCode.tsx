"use client";

/**
 * Deterministic QR-style matrix (decorative — encodes nothing).
 * Renders realistic finder patterns + pseudo-random modules from a seed.
 */
export function QrCode({
  seed = "TPAM",
  size = 25,
  className,
}: {
  seed?: string;
  size?: number;
  className?: string;
}) {
  // simple string hash
  const hash = (x: number, y: number) => {
    let h = 2166136261;
    const s = `${seed}:${x}:${y}`;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  };

  const inFinder = (x: number, y: number) => {
    const regions = [
      [0, 0],
      [size - 7, 0],
      [0, size - 7],
    ];
    return regions.some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  };

  const inSeparator = (x: number, y: number) => {
    const regions = [
      [-1, -1],
      [size - 8, -1],
      [-1, size - 8],
    ];
    return regions.some(([fx, fy]) => x >= fx && x < fx + 9 && y >= fy && y < fy + 9);
  };

  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (inSeparator(x, y) && !inFinder(x, y)) continue;
      if (inFinder(x, y)) continue;
      if (hash(x, y) > 0.55) cells.push({ x, y });
    }
  }

  const Finder = ({ fx, fy }: { fx: number; fy: number }) => (
    <>
      <rect x={fx} y={fy} width={7} height={7} rx={1.4} fill="currentColor" />
      <rect x={fx + 1} y={fy + 1} width={5} height={5} rx={1} fill="#ffffff" />
      <rect x={fx + 2} y={fy + 2} width={3} height={3} rx={0.6} fill="currentColor" />
    </>
  );

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} shapeRendering="crispEdges" aria-hidden>
      <rect x={0} y={0} width={size} height={size} fill="#ffffff" rx={1} />
      <g className="text-bg">
        {cells.map((c) => (
          <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={1} height={1} fill="currentColor" />
        ))}
        <Finder fx={0} fy={0} />
        <Finder fx={size - 7} fy={0} />
        <Finder fx={0} fy={size - 7} />
      </g>
    </svg>
  );
}
