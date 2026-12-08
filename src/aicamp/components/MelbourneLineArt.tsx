import { motion } from 'framer-motion';
import { useReduced, EASE } from '../motion';

/**
 * Subtle Melbourne skyline in single-weight line art (original drawing):
 * Bolte Bridge pylons · observation wheel · CBD towers · Eureka-style tower ·
 * Arts Centre spire · Flinders Street Station dome & clock tower ·
 * Federation Square shards · the Yarra.
 *
 * viewBox is 1920 × 360 so it spans the stage width.
 */

const G = 320; // ground line

function rect(x: number, top: number, w: number) {
  return `M${x} ${G} V${top} H${x + w} V${G}`;
}
function windows(x: number, top: number, w: number, step = 22) {
  let d = '';
  for (let y = top + step; y < G - 6; y += step) d += `M${x + 8} ${y} H${x + w - 8}`;
  return d;
}
function wheel(cx: number, cy: number, r: number) {
  let d = `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy}`;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    d += `M${cx} ${cy} L${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }
  d += `M${cx} ${cy} L${cx - 40} ${G} M${cx} ${cy} L${cx + 40} ${G}`;
  return d;
}
function flindersArches(x0: number, x1: number, y: number) {
  let d = '';
  for (let x = x0; x + 18 <= x1; x += 26) d += `M${x} ${y + 26} V${y + 10} A9 9 0 0 1 ${x + 18} ${y + 10} V${y + 26}`;
  return d;
}

const base = [
  // Ground + Yarra river
  `M0 ${G} H1920`,
  'M0 342 C160 334 320 350 480 342 S800 334 960 342 S1280 350 1440 342 S1760 334 1920 342',
];

const structures = [
  // Bolte Bridge
  `${rect(120, 70, 12)} ${rect(176, 70, 12)} M120 150 H188 M20 290 H330 M126 92 L40 290 M182 92 L300 290`,
  // Observation wheel
  wheel(380, 196, 96),
  // CBD towers (left)
  `${rect(520, 190, 58)}${windows(520, 190, 58)} ${rect(588, 128, 48)} ${rect(646, 168, 66)}${windows(646, 168, 66, 26)} ${rect(722, 98, 52)}`,
  // Eureka-style tower
  `${rect(796, 34, 58)} ${windows(796, 34, 58, 30)}`,
  // CBD towers (right) incl. curved-crown tower
  `${rect(876, 116, 56)} ${rect(942, 156, 44)}${windows(942, 156, 44, 24)} M996 ${G} V96 Q1022 54 1048 96 V${G}`,
  // Arts Centre spire
  `M1100 ${G} V262 Q1140 244 1180 262 V${G} M1112 252 L1140 56 L1168 252 M1140 56 V14 M1120 200 L1158 150 M1160 200 L1122 150 M1126 150 L1150 100 M1154 150 L1130 100`,
  // Flinders Street Station: facade, dome, clock tower, clocks
  `M1220 ${G} V258 H1600 V${G} ${flindersArches(1230, 1590, 270)} M1356 258 V212 H1420 V258 M1356 212 A32 32 0 0 1 1420 212 M1388 180 V164 M1540 ${G} V176 L1556 150 L1572 176 V${G} M1544 196 H1568`,
  // Federation Square shards
  'M1650 320 L1652 236 L1730 214 L1746 320 M1740 320 L1748 196 L1836 244 L1844 320 M1660 300 L1732 240 M1756 300 L1830 260 M1700 222 L1716 320',
  // Small towers far right
  `${rect(1862, 170, 40)}`,
];

const accents = [
  // Eureka crown (brand blue)
  'M796 34 H854 M796 50 H854 M796 66 H854 M800 34 L806 24 H850 L854 34',
  // Clocks under the station
  'M1262 288 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M1282 288 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M1302 288 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0',
];

export default function MelbourneLineArt({ opacity = 1, draw = true }: { opacity?: number; draw?: boolean }) {
  const { reduced } = useReduced();
  const animate = draw && !reduced;

  const path = (d: string, i: number, stroke: string, width: number) =>
    animate ? (
      <motion.path
        key={`${stroke}-${i}`}
        d={d}
        stroke={stroke}
        strokeWidth={width}
        fill="none"
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        initial={{ pathLength: 0, opacity: 0 } as any}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        animate={{ pathLength: 1, opacity: 1 } as any}
        transition={{ duration: 2.4, ease: EASE, delay: 0.3 + i * 0.14 }}
      />
    ) : (
      <path key={`${stroke}-${i}`} d={d} stroke={stroke} strokeWidth={width} fill="none" />
    );

  return (
    <svg
      viewBox="0 0 1920 360"
      width={1920}
      height={360}
      aria-hidden="true"
      style={{ opacity, display: 'block' }}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {base.map((d, i) => path(d, i, 'rgba(238,242,251,0.10)', 1.25))}
      {structures.map((d, i) => path(d, i + 1, 'rgba(238,242,251,0.16)', 1.25))}
      {accents.map((d, i) => path(d, i + 4, 'var(--ac-blue)', 1.5))}
    </svg>
  );
}
