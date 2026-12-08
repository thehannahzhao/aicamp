import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Text } from '../edit/Editable';
import { rise, staggerChild, staggerParent, useReduced } from '../motion';
import type { AppreciationSlideData } from '../types';

export default function AppreciationSlide({ data }: { data: AppreciationSlideData }) {
  const { reduced } = useReduced();
  return (
    <SlideFrame section={data.section}>
      <div className="flex flex-col h-full">
        <motion.div {...rise(reduced, 0.1, 12)}>
          <span className="ac-pill"><span className="ac-dot" /><Text path="eyebrow" value={data.eyebrow} /></span>
        </motion.div>
        <div className="flex items-end justify-between" style={{ marginTop: 36, gap: 96 }}>
          <motion.div {...rise(reduced, 0.2)}>
            <Text as="h2" path="title" value={data.title} className="ac-h1" style={{ margin: 0, fontSize: 112 }} />
          </motion.div>
          <motion.div {...rise(reduced, 0.35)} style={{ maxWidth: 760, paddingBottom: 12 }}>
            <Text as="p" path="message" value={data.message} style={{ margin: 0, fontSize: 40, lineHeight: 1.25, letterSpacing: '-0.02em', color: 'var(--ac-text)' }} />
          </motion.div>
        </div>

        <motion.div
          variants={staggerParent(reduced, 0.1, 0.5)}
          initial="hidden"
          animate="show"
          className="grid flex-1"
          style={{ marginTop: 64, gridTemplateColumns: `repeat(${Math.min(Math.max(data.groups.length, 1), 4)}, 1fr)`, borderTop: '1px solid var(--ac-line)' }}
        >
          {data.groups.map((g, gi) => (
            <motion.section
              key={gi}
              variants={staggerChild(reduced)}
              style={{ padding: '36px 40px 0 0', borderRight: gi < data.groups.length - 1 ? '1px solid var(--ac-line)' : undefined, marginRight: 40 }}
            >
              <Text as="h3" path={`groups.${gi}.label`} value={g.label} className="ac-mono" style={{ margin: 0, fontWeight: 400, display: 'block' }} />
              <ul className="flex flex-wrap" style={{ listStyle: 'none', padding: 0, margin: '24px 0 0', gap: 12 }}>
                {g.names.map((n, ni) => (
                  <li key={ni} style={{ fontSize: 26, padding: '8px 18px', borderRadius: 999, border: '1px solid var(--ac-line-strong)', background: 'var(--ac-panel)', letterSpacing: '-0.01em' }}>
                    <Text path={`groups.${gi}.names.${ni}`} value={n} />
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </motion.div>

        <motion.div {...rise(reduced, 1.1, 10)} className="flex items-center" style={{ gap: 16 }}>
          {data.closingLine && <span className="ac-dot" />}
          <Text as="p" path="closingLine" value={data.closingLine} style={{ margin: 0, fontSize: 30, color: 'var(--ac-text)' }} />
        </motion.div>
      </div>
    </SlideFrame>
  );
}
