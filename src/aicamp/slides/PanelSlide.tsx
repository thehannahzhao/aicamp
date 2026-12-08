import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Photo } from '../components/Media';
import { Text } from '../edit/Editable';
import { EASE, rise, useReduced } from '../motion';
import type { PanelSlideData } from '../types';

export default function PanelSlide({ data }: { data: PanelSlideData }) {
  const { reduced } = useReduced();
  const panelists = data.panelists.slice(0, 4);

  return (
    <SlideFrame section={data.section}>
      <div className="grid h-full" style={{ gridTemplateColumns: '600px 1fr', gap: 96 }}>
        <div className="flex flex-col justify-center">
          <motion.div {...rise(reduced, 0.1, 12)}>
            <span className="ac-pill"><span className="ac-dot" /><Text path="eyebrow" value={data.eyebrow} /></span>
          </motion.div>
          <motion.div {...rise(reduced, 0.2)} style={{ marginTop: 36 }}>
            <Text as="h2" path="title" value={data.title} className="ac-h1" style={{ margin: 0, fontSize: 72, lineHeight: 1.04 }} />
          </motion.div>
          <motion.div {...rise(reduced, 0.35)} style={{ marginTop: 28 }}>
            <Text as="p" path="topic" value={data.topic} className="ac-body" style={{ margin: 0, fontSize: 34 }} />
          </motion.div>
          {data.moderator && (
            <motion.div {...rise(reduced, 0.9, 8)} style={{ marginTop: 56, paddingTop: 28, borderTop: '1px solid var(--ac-line)' }}>
              <Text as="div" path="moderator.label" value={data.moderator.label} className="ac-mono" style={{ fontSize: 16 }} />
              <Text as="div" path="moderator.value" value={data.moderator.value} style={{ fontSize: 26, lineHeight: 1.4, color: 'var(--ac-text)', marginTop: 10, whiteSpace: 'pre-line' }} />
            </motion.div>
          )}
          {data.howToAsk && (
            <motion.div {...rise(reduced, 1, 8)} style={{ marginTop: 56, paddingTop: 28, borderTop: '1px solid var(--ac-line)' }}>
              <Text as="div" path="howToAsk.label" value={data.howToAsk.label} className="ac-mono" style={{ fontSize: 16 }} />
              <Text as="div" path="howToAsk.value" value={data.howToAsk.value} style={{ fontSize: 28, color: 'var(--ac-text)', marginTop: 10 }} />
            </motion.div>
          )}
        </div>

        <div className="grid h-full" style={{ gridTemplateColumns: `repeat(${panelists.length}, 1fr)`, gap: 32 }}>
          {panelists.map((p, i) => (
            <motion.article
              key={i}
              className="flex flex-col"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={reduced ? { duration: 0.25 } : { duration: 1, ease: EASE, delay: 0.3 + i * 0.15 }}
            >
              <Photo image={p.photo} path={`panelists.${i}.photo.src`} className="relative flex-1" radius={28} />
              <div style={{ paddingTop: 28 }}>
                <div className="flex items-baseline flex-wrap" style={{ columnGap: 14 }}>
                  <Text path={`panelists.${i}.name`} value={p.name} style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em' }} />
                  {p.nickname && (
                    <span style={{ fontSize: 30, color: 'var(--ac-text-2)' }}>
                      “<Text path={`panelists.${i}.nickname`} value={p.nickname} />”
                    </span>
                  )}
                </div>
                <div className="flex items-center" style={{ gap: 12, marginTop: 10, fontSize: 24 }}>
                  <Text path={`panelists.${i}.role`} value={p.role} style={{ color: 'var(--ac-blue)', fontWeight: 550 }} />
                  {p.role && p.organisation && <span style={{ color: 'var(--ac-text-3)' }}>·</span>}
                  <Text path={`panelists.${i}.organisation`} value={p.organisation} style={{ color: 'var(--ac-text-2)' }} />
                </div>
                {p.link && (
                  <div className="flex items-center" style={{ gap: 14, marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--ac-line)' }}>
                    <Text path={`panelists.${i}.link.label`} value={p.link.label} className="ac-mono" style={{ fontSize: 14 }} />
                    <Text path={`panelists.${i}.link.value`} value={p.link.value} style={{ fontSize: 18, fontFamily: 'var(--ac-mono)', color: 'var(--ac-text-2)' }} />
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
