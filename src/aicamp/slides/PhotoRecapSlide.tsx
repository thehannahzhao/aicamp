import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Photo } from '../components/Media';
import { Text } from '../edit/Editable';
import { EASE, rise, useReduced } from '../motion';
import type { PhotoRecapSlideData } from '../types';

/**
 * Bento grid (12 columns × 6 rows) laid out by photo count.
 * Each area is [colStart, colSpan, rowStart, rowSpan].
 */
const LAYOUTS: Record<number, [number, number, number, number][]> = {
  1: [[1, 12, 1, 6]],
  2: [[1, 7, 1, 6], [8, 5, 1, 6]],
  3: [[1, 7, 1, 6], [8, 5, 1, 3], [8, 5, 4, 3]],
  4: [[1, 8, 1, 6], [9, 4, 1, 2], [9, 4, 3, 2], [9, 4, 5, 2]],
  5: [[1, 6, 1, 6], [7, 3, 1, 3], [10, 3, 1, 3], [7, 3, 4, 3], [10, 3, 4, 3]],
  6: [[1, 5, 1, 6], [6, 4, 1, 3], [10, 3, 1, 3], [6, 3, 4, 3], [9, 2, 4, 3], [11, 2, 4, 3]],
};

export default function PhotoRecapSlide({ data }: { data: PhotoRecapSlideData }) {
  const { reduced } = useReduced();
  const photos = data.photos.slice(0, 6);
  const layout = LAYOUTS[Math.max(1, photos.length)];

  return (
    <SlideFrame section={data.section}>
      <div className="flex h-full" style={{ gap: 72 }}>
        <div className="flex flex-col justify-end" style={{ width: 460, flex: 'none', paddingBottom: 8 }}>
          <motion.div {...rise(reduced, 0.1, 12)}>
            <span className="ac-pill"><span className="ac-dot" /><Text path="eyebrow" value={data.eyebrow} /></span>
          </motion.div>
          <motion.div {...rise(reduced, 0.2)} style={{ marginTop: 36 }}>
            <Text as="h2" path="title" value={data.title} className="ac-h1" style={{ margin: 0 }} />
          </motion.div>
          <motion.div {...rise(reduced, 0.35)} style={{ marginTop: 28 }}>
            <Text as="p" path="subtitle" value={data.subtitle} className="ac-body" style={{ margin: 0, fontSize: 25 }} />
          </motion.div>
        </div>

        <div
          className="grid flex-1"
          style={{ gridTemplateColumns: 'repeat(12, 1fr)', gridTemplateRows: 'repeat(6, 1fr)', gap: 20 }}
        >
          {photos.map((p, i) => {
            const [c, cs, r, rs] = layout[i];
            return (
              <motion.figure
                key={i}
                className="relative m-0"
                style={{ gridColumn: `${c} / span ${cs}`, gridRow: `${r} / span ${rs}` }}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                transition={reduced ? { duration: 0.25 } : { duration: 1, ease: EASE, delay: 0.3 + i * 0.09 }}
              >
                <Photo image={p} path={`photos.${i}.src`} className="absolute inset-0" radius={24} />
                {p.caption && (
                  <figcaption
                    className="absolute"
                    style={{ left: 16, bottom: 16, padding: '8px 14px', borderRadius: 999, background: 'rgba(5,7,15,0.72)', backdropFilter: 'blur(8px)', border: '1px solid var(--ac-line)' }}
                  >
                    <Text path={`photos.${i}.caption`} value={p.caption} className="ac-mono" style={{ fontSize: 14, color: 'var(--ac-text-2)' }} />
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </div>
      </div>
    </SlideFrame>
  );
}
