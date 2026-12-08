import { motion } from 'framer-motion';
import { useContext } from 'react';
import { Logo } from './Media';
import { Text } from '../edit/Editable';
import { DeckContext } from '../DeckContext';
import { SlideIdContext } from '../edit/EditContext';
import { useReduced } from '../motion';

/**
 * Shared chrome for every slide on the 1920×1080 stage:
 * logo + section label on top, event footer + slide number at the bottom.
 * Content goes in the 1680×~800 safe area between them.
 */
export default function SlideFrame({
  section,
  children,
  hideHeaderLogo = false,
}: {
  section?: string;
  children: React.ReactNode;
  hideHeaderLogo?: boolean;
}) {
  const { deck, index, total } = useContext(DeckContext);
  const { reduced } = useReduced();
  const fade = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : 0.2 },
  };

  return (
    <div className="absolute inset-0" style={{ padding: '72px 120px 64px' }}>
      <motion.header {...fade} className="absolute flex items-center justify-between" style={{ top: 64, left: 120, right: 120, height: 44 }}>
        <div>
          {!hideHeaderLogo && (
            // Deck-wide key: changing the logo on any slide changes it everywhere.
            <SlideIdContext.Provider value="deck">
              <Logo logo={deck.logo} path="logo.src" height={40} />
            </SlideIdContext.Provider>
          )}
        </div>
        <Text path="section" value={section} className="ac-mono" />
      </motion.header>

      <div className="absolute" style={{ top: 156, left: 120, right: 120, bottom: 132 }}>
        {children}
      </div>

      <motion.footer
        {...fade}
        className="absolute flex items-center justify-between ac-mono"
        style={{ bottom: 56, left: 120, right: 120, fontSize: 16 }}
      >
        <span>{deck.footer}</span>
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </motion.footer>
    </div>
  );
}
