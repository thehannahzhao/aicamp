import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Photo } from '../components/Media';
import { Text } from '../edit/Editable';
import { EASE, rise, staggerChild, staggerParent, useReduced } from '../motion';
import type { SpeakerSlideData } from '../types';

export default function SpeakerSlide({ data }: { data: SpeakerSlideData }) {
  const { reduced } = useReduced();
  const s = data.speaker;
  return (
    <SlideFrame section={data.section}>
      <div className="grid h-full" style={{ gridTemplateColumns: '1fr 600px', gap: 112 }}>
        <div className="flex flex-col justify-center">
          <motion.div {...rise(reduced, 0.1, 12)}>
            <span className="ac-pill"><span className="ac-dot" /><Text path="eyebrow" value={data.eyebrow} /></span>
          </motion.div>

          <motion.div {...rise(reduced, 0.2, 32)} style={{ marginTop: 40 }}>
            <Text as="h2" path="speaker.name" value={s.name} className="ac-display" style={{ fontSize: 120, margin: 0 }} />
          </motion.div>
          <motion.div {...rise(reduced, 0.35)} className="flex items-center" style={{ marginTop: 24, gap: 16, fontSize: 30, color: 'var(--ac-text-2)' }}>
            <Text path="speaker.role" value={s.role} />
            {s.role && s.organisation && <span style={{ color: 'var(--ac-text-3)' }}>·</span>}
            <Text path="speaker.organisation" value={s.organisation} style={{ color: 'var(--ac-text)' }} />
          </motion.div>

          <motion.div {...rise(reduced, 0.5)} style={{ marginTop: 44, paddingTop: 32, borderTop: '1px solid var(--ac-line)' }}>
            <span className="ac-mono" style={{ fontSize: 16, color: 'var(--ac-blue)' }}>Talk</span>
            <Text as="h3" path="talkTitle" value={data.talkTitle} style={{ margin: '14px 0 0', fontSize: 46, fontWeight: 550, letterSpacing: '-0.03em', lineHeight: 1.1 }} />
            <Text as="p" path="abstract" value={data.abstract} className="ac-body" style={{ margin: '20px 0 0', fontSize: 26, lineHeight: 1.45 }} />
          </motion.div>

          {data.topics && data.topics.length > 0 && (
            <motion.div {...rise(reduced, 0.75, 8)} className="flex items-center flex-wrap" style={{ marginTop: 32, gap: 10 }}>
              <Text path="topicsLabel" value={data.topicsLabel ?? 'Covers'} className="ac-mono" style={{ fontSize: 14, marginRight: 8 }} />
              {data.topics.map((t, i) => (
                <span key={i} style={{ fontSize: 20, padding: '6px 16px', borderRadius: 999, border: '1px solid var(--ac-line-strong)', background: 'var(--ac-panel)', color: 'var(--ac-text-2)' }}>
                  <Text path={`topics.${i}`} value={t} />
                </span>
              ))}
            </motion.div>
          )}

          {data.bio && data.bio.length > 0 && (
            <motion.ul variants={staggerParent(reduced, 0.08, 0.8)} initial="hidden" animate="show" className="flex flex-wrap" style={{ listStyle: 'none', padding: 0, margin: '36px 0 0', gap: 12 }}>
              {data.bio.map((b, i) => (
                <motion.li key={i} variants={staggerChild(reduced, 8)} style={{ fontSize: 22, padding: '8px 18px', borderRadius: 999, border: '1px solid var(--ac-line-strong)', background: 'var(--ac-panel)', color: 'var(--ac-text-2)' }}>
                  <Text path={`bio.${i}`} value={b} />
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>

        <div className="flex flex-col" style={{ gap: 24 }}>
          <motion.div
            className="relative flex-1"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.97 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            transition={reduced ? { duration: 0.25 } : { duration: 1.1, ease: EASE, delay: 0.3 }}
          >
            <Photo image={s.photo} path="speaker.photo.src" className="absolute inset-0" radius={32} />
          </motion.div>
          {data.links && data.links.length > 0 && (
            <motion.dl {...rise(reduced, 1, 8)} className="grid" style={{ gridTemplateColumns: 'auto 1fr', columnGap: 24, rowGap: 10, margin: 0 }}>
              {data.links.map((l, i) => (
                <div key={i} className="contents">
                  <Text as="dt" path={`links.${i}.label`} value={l.label} className="ac-mono" style={{ fontSize: 15, alignSelf: 'center' }} />
                  <Text as="dd" path={`links.${i}.value`} value={l.value} style={{ margin: 0, fontSize: 22, fontFamily: 'var(--ac-mono)', color: 'var(--ac-text-2)' }} />
                </div>
              ))}
            </motion.dl>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
