import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { Logo } from '../components/Media';
import { Text } from '../edit/Editable';
import { EASE, rise, staggerChild, staggerParent, useReduced } from '../motion';
import { useContext } from 'react';
import { DeckContext } from '../DeckContext';
import { SlideIdContext } from '../edit/EditContext';
import type { PartnerSlideData } from '../types';

export default function PartnerSlide({ data }: { data: PartnerSlideData }) {
  const { reduced } = useReduced();
  const { deck } = useContext(DeckContext);
  return (
    <SlideFrame section={data.section} hideHeaderLogo>
      <div className="grid h-full" style={{ gridTemplateColumns: '1fr 1fr', gap: 120 }}>
        {/* Lock-up: AICamp × Partner */}
        <div className="flex flex-col justify-center">
          <motion.div {...rise(reduced, 0.1, 12)}>
            <span className="ac-pill"><span className="ac-dot" /><Text path="eyebrow" value={data.eyebrow} /></span>
          </motion.div>
          <div
            className="flex items-center"
            style={{ marginTop: 64, gap: 48, padding: '64px 0', borderTop: '1px solid var(--ac-line)', borderBottom: '1px solid var(--ac-line)' }}
          >
            <motion.div {...rise(reduced, 0.25, 16)}>
              <SlideIdContext.Provider value="deck">
                <Logo logo={deck.logo} path="logo.src" height={64} />
              </SlideIdContext.Provider>
            </motion.div>
            <motion.span
              initial={reduced ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.6 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
              transition={reduced ? { duration: 0.2 } : { duration: 0.9, ease: EASE, delay: 0.45 }}
              style={{ fontSize: 48, fontWeight: 300, color: 'var(--ac-blue)' }}
              aria-hidden
            >
              ×
            </motion.span>
            <motion.div {...rise(reduced, 0.6, 16)}>
              <Logo logo={data.partnerLogo} path="partnerLogo.src" height={108} />
            </motion.div>
          </div>
          <motion.div {...rise(reduced, 0.8)} style={{ marginTop: 56 }}>
            <Text as="h2" path="title" value={data.title} className="ac-h1" style={{ margin: 0, fontSize: 80 }} />
          </motion.div>
        </div>

        {/* Story */}
        <div className="flex flex-col justify-center">
          <motion.div {...rise(reduced, 0.7)}>
            <Text as="p" path="description" value={data.description} style={{ margin: 0, fontSize: 52, lineHeight: 1.15, fontWeight: 550, letterSpacing: '-0.03em', color: 'var(--ac-text)' }} />
          </motion.div>
          {data.highlights && data.highlights.length > 0 && (
            <motion.ul
              variants={staggerParent(reduced, 0.1, 0.95)}
              initial="hidden"
              animate="show"
              style={{ listStyle: 'none', padding: 0, margin: '56px 0 0' }}
            >
              {data.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  variants={staggerChild(reduced)}
                  className="flex items-baseline"
                  style={{ gap: 24, padding: '22px 0', borderTop: '1px solid var(--ac-line)' }}
                >
                  <span className="ac-mono" style={{ fontSize: 16, color: 'var(--ac-blue)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <Text path={`highlights.${i}`} value={h} className="ac-body" style={{ fontSize: 28 }} />
                </motion.li>
              ))}
            </motion.ul>
          )}
          {data.link && (
            <motion.div {...rise(reduced, 1.3, 8)} className="flex items-center" style={{ gap: 20, marginTop: 40 }}>
              <Text path="link.label" value={data.link.label} className="ac-mono" style={{ fontSize: 16 }} />
              <Text path="link.value" value={data.link.value} style={{ fontSize: 26, fontFamily: 'var(--ac-mono)', color: 'var(--ac-text)' }} />
            </motion.div>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
