import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Photo } from '../components/Media';
import { Text } from '../edit/Editable';
import { EASE, rise, staggerChild, staggerParent, useReduced } from '../motion';
import type { QASlideData } from '../types';

export default function QASlide({ data }: { data: QASlideData }) {
  const { reduced } = useReduced();
  const p = data.person;
  return (
    <SlideFrame section={data.section}>
      <div className="grid h-full" style={{ gridTemplateColumns: '560px 1fr', gap: 112 }}>
        <motion.div
          className="relative"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.97 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={reduced ? { duration: 0.25 } : { duration: 1.1, ease: EASE, delay: 0.15 }}
        >
          <Photo image={p.photo} path="person.photo.src" className="absolute inset-0" radius={32} />
          <div
            className="absolute"
            style={{ left: 28, right: 28, bottom: 28, padding: '22px 26px', borderRadius: 20, background: 'rgba(5,7,15,0.74)', backdropFilter: 'blur(12px)', border: '1px solid var(--ac-line)' }}
          >
            <div className="flex items-baseline" style={{ gap: 14 }}>
              <Text path="person.name" value={p.name} style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em' }} />
              {p.nickname && (
                <span style={{ fontSize: 26, color: 'var(--ac-text-2)' }}>
                  “<Text path="person.nickname" value={p.nickname} />”
                </span>
              )}
            </div>
            <Text as="div" path="person.role" value={p.role} className="ac-mono" style={{ fontSize: 15, marginTop: 8 }} />
          </div>
        </motion.div>

        <div className="flex flex-col justify-center">
          <motion.div {...rise(reduced, 0.2, 12)}>
            <span className="ac-pill"><span className="ac-dot" /><Text path="eyebrow" value={data.eyebrow} /></span>
          </motion.div>
          <motion.div {...rise(reduced, 0.3)} style={{ marginTop: 36 }}>
            <Text as="h2" path="title" value={data.title} className="ac-h1" style={{ margin: 0, fontSize: 104 }} />
          </motion.div>
          <motion.div {...rise(reduced, 0.45)} style={{ marginTop: 28 }}>
            <Text as="p" path="topic" value={data.topic} className="ac-body" style={{ margin: 0, fontSize: 34 }} />
          </motion.div>

          {data.prompts && data.prompts.length > 0 && (
            <motion.ol
              variants={staggerParent(reduced, 0.1, 0.7)}
              initial="hidden"
              animate="show"
              style={{ listStyle: 'none', padding: 0, margin: '56px 0 0' }}
            >
              {data.prompts.map((q, i) => (
                <motion.li key={i} variants={staggerChild(reduced)} className="flex items-baseline" style={{ gap: 24, padding: '20px 0', borderTop: '1px solid var(--ac-line)' }}>
                  <span className="ac-mono" style={{ fontSize: 16, color: 'var(--ac-blue)' }}>Q{i + 1}</span>
                  <Text path={`prompts.${i}`} value={q} style={{ fontSize: 28, color: 'var(--ac-text)', letterSpacing: '-0.01em' }} />
                </motion.li>
              ))}
            </motion.ol>
          )}

          {data.howToAsk && (
            <motion.div {...rise(reduced, 1.2, 8)} className="flex items-center" style={{ gap: 20, marginTop: 40, paddingTop: 28, borderTop: '1px solid var(--ac-line)' }}>
              <Text path="howToAsk.label" value={data.howToAsk.label} className="ac-mono" style={{ fontSize: 16 }} />
              <Text path="howToAsk.value" value={data.howToAsk.value} style={{ fontSize: 28, color: 'var(--ac-text)' }} />
            </motion.div>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
