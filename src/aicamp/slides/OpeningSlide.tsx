import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Text } from '../edit/Editable';
import { rise, staggerChild, staggerParent, useReduced } from '../motion';
import type { OpeningSlideData } from '../types';

export default function OpeningSlide({ data }: { data: OpeningSlideData }) {
  const { reduced } = useReduced();
  return (
    <SlideFrame section={data.section}>
      <div className="flex flex-col" style={{ paddingTop: 8 }}>
        <motion.div {...rise(reduced, 0.15, 12)}>
          <span className="ac-pill">
            <span className="ac-dot" />
            <Text path="eyebrow" value={data.eyebrow} />
          </span>
        </motion.div>

        <motion.div {...rise(reduced, 0.3, 40)} style={{ marginTop: 36 }}>
          <Text as="h1" path="title" value={data.title} className="ac-display" style={{ fontSize: 184, margin: 0 }} />
        </motion.div>

        <motion.div {...rise(reduced, 0.55)} style={{ marginTop: 36, maxWidth: 1200 }}>
          <Text as="p" path="subtitle" value={data.subtitle} style={{ fontSize: 44, lineHeight: 1.3, color: 'var(--ac-text-2)', letterSpacing: '-0.02em', margin: 0 }} />
        </motion.div>

        {data.details && data.details.length > 0 && (
          <motion.dl
            variants={staggerParent(reduced, 0.08, 0.9)}
            initial="hidden"
            animate="show"
            className="flex"
            style={{ marginTop: 56, gap: 0, borderTop: '1px solid var(--ac-line)' }}
          >
            {data.details.map((d, i) => (
              <motion.div
                key={i}
                variants={staggerChild(reduced, 10)}
                style={{ flex: 'none', padding: '24px 48px 0 0', marginRight: 48, borderRight: i < data.details!.length - 1 ? '1px solid var(--ac-line)' : undefined }}
              >
                <Text as="dt" path={`details.${i}.label`} value={d.label} className="ac-mono" style={{ fontSize: 16, display: 'block' }} />
                <Text as="dd" path={`details.${i}.value`} value={d.value} style={{ fontSize: 27, lineHeight: 1.4, margin: '10px 0 0', color: 'var(--ac-text)', display: 'block', whiteSpace: 'pre' }} />
              </motion.div>
            ))}
          </motion.dl>
        )}
      </div>
    </SlideFrame>
  );
}
