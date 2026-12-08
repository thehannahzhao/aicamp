import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize, Pencil, Wind } from 'lucide-react';
import './theme.css';
import type { EventDeck } from './types';
import { aicampSlides } from './slides/registry';
import { DeckContext } from './DeckContext';
import { EditProvider, SlideIdContext, useEdit } from './edit/EditContext';
import { MotionProvider, useReduced } from './motion';
import MelbourneLineArt from './components/MelbourneLineArt';

const W = 1920;
const H = 1080;

/** Scale the fixed 1920×1080 stage to fit the window (letterboxed). */
function useStageScale() {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return scale;
}

/** Hide presenter controls when the mouse is idle. */
function useIdle(ms = 2500) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let t: number;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      t = window.setTimeout(() => setIdle(true), ms);
    };
    wake();
    window.addEventListener('mousemove', wake);
    return () => {
      window.removeEventListener('mousemove', wake);
      window.clearTimeout(t);
    };
  }, [ms]);
  return idle;
}

export default function DeckViewer({ deck }: { deck: EventDeck }) {
  useEffect(() => {
    document.title = deck.title;
  }, [deck.title]);
  return (
    <MotionProvider>
      <EditProvider deckId={deck.id}>
        <Deck deck={deck} />
      </EditProvider>
    </MotionProvider>
  );
}

function Deck({ deck }: { deck: EventDeck }) {
  const slides = useMemo(() => deck.slides.filter(s => !s.hidden), [deck.slides]);
  const [params, setParams] = useSearchParams();
  const index = Math.min(Math.max(Number(params.get('s') ?? 1) - 1, 0), slides.length - 1);
  const scale = useStageScale();
  const idle = useIdle();
  const { reduced, forced, toggle: toggleMotion } = useReduced();
  const { editing, setEditing } = useEdit();

  const go = useCallback(
    (i: number) => {
      const next = Math.min(Math.max(i, 0), slides.length - 1);
      setParams(p => {
        const n = new URLSearchParams(p);
        n.set('s', String(next + 1));
        return n;
      }, { replace: true });
    },
    [slides.length, setParams],
  );

  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      if (el?.isContentEditable || el?.tagName === 'INPUT' || el?.tagName === 'TEXTAREA') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter':
          e.preventDefault(); go(index + 1); break;
        case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace':
          e.preventDefault(); go(index - 1); break;
        case 'Home': go(0); break;
        case 'End': go(slides.length - 1); break;
        case 'f': case 'F': fullscreen(); break;
        case 'e': case 'E': setEditing(!editing); break;
        case 'm': case 'M': toggleMotion(); break;
        default:
          if (/^[1-9]$/.test(e.key)) go(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index, slides.length, editing, setEditing, toggleMotion]);

  const slide = slides[index];
  const Slide = slide ? aicampSlides[slide.type] : null;
  const isOpening = slide?.type === 'opening';

  return (
    <div className="aicamp fixed inset-0 overflow-hidden" style={{ background: '#000' }}>
      <div
        role="region"
        aria-roledescription="slide deck"
        aria-label={deck.title}
        className="absolute overflow-hidden"
        style={{
          width: W,
          height: H,
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${scale})`,
          background: 'var(--ac-bg)',
        }}
      >
        <Backdrop lineArtOpacity={isOpening ? 1 : 0.22} />

        <DeckContext.Provider value={{ deck, index, total: slides.length }}>
          <AnimatePresence mode="wait">
            {slide && Slide && (
              <motion.div
                key={`${slide.id}`}
                className="absolute inset-0"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: reduced ? 0.15 : 0.35 } }}
                aria-live="polite"
              >
                <SlideIdContext.Provider value={slide.id}>
                  <Slide data={slide} />
                </SlideIdContext.Provider>
              </motion.div>
            )}
          </AnimatePresence>
        </DeckContext.Provider>

        {/* Progress hairline */}
        <motion.div
          className="absolute left-0 bottom-0"
          style={{ height: 3, background: 'var(--ac-blue)', boxShadow: '0 0 12px var(--ac-blue-glow)' }}
          animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
          transition={{ duration: reduced ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {editing && <EditBar onDone={() => setEditing(false)} />}

      {/* Presenter controls (outside the stage; auto-hide) */}
      <div
        className="ac-chrome fixed flex items-center"
        data-idle={idle && !editing}
        style={{ right: 20, bottom: 20, gap: 6, padding: 6, borderRadius: 999, background: 'rgba(10,16,34,0.85)', border: '1px solid var(--ac-line-strong)', backdropFilter: 'blur(8px)' }}
      >
        <ChromeButton label="Previous (←)" onClick={() => go(index - 1)} disabled={index === 0}><ChevronLeft size={16} /></ChromeButton>
        <span style={{ fontFamily: 'var(--ac-mono)', fontSize: 12, color: 'var(--ac-text-2)', minWidth: 48, textAlign: 'center' }}>
          {index + 1} / {slides.length}
        </span>
        <ChromeButton label="Next (→)" onClick={() => go(index + 1)} disabled={index === slides.length - 1}><ChevronRight size={16} /></ChromeButton>
        <span style={{ width: 1, height: 18, background: 'var(--ac-line-strong)' }} />
        <ChromeButton label={reduced ? 'Motion reduced (M)' : 'Reduce motion (M)'} onClick={toggleMotion} active={forced}><Wind size={15} /></ChromeButton>
        <ChromeButton label="Edit text & images (E)" onClick={() => setEditing(!editing)} active={editing}><Pencil size={15} /></ChromeButton>
        <ChromeButton label="Fullscreen (F)" onClick={fullscreen}><Maximize size={15} /></ChromeButton>
      </div>
    </div>
  );
}

function ChromeButton({ label, onClick, disabled, active, children }: { label: string; onClick: () => void; disabled?: boolean; active?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center disabled:opacity-30"
      style={{ width: 32, height: 32, borderRadius: 999, color: active ? '#fff' : 'var(--ac-text-2)', background: active ? 'var(--ac-blue)' : 'transparent' }}
    >
      {children}
    </button>
  );
}

/** Stage background: navy depth, a quiet blue glow, faint grid, Melbourne line art. */
function Backdrop({ lineArtOpacity }: { lineArtOpacity: number }) {
  const { reduced } = useReduced();
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 50% 0%, var(--ac-bg-2) 0%, var(--ac-bg) 60%)' }} />
      <div className="absolute" style={{ width: 1400, height: 900, left: 760, top: -520, background: 'radial-gradient(closest-side, rgba(37,126,186,0.18), transparent)' }} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(var(--ac-line) 1px, transparent 1px), linear-gradient(90deg, var(--ac-line) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          backgroundPosition: '0 36px',
          opacity: 0.35,
          maskImage: 'radial-gradient(80% 70% at 50% 40%, #000 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(80% 70% at 50% 40%, #000 0%, transparent 75%)',
        }}
      />
      <motion.div
        className="absolute left-0"
        style={{ bottom: 0 }}
        animate={{ opacity: lineArtOpacity }}
        transition={{ duration: reduced ? 0 : 0.8 }}
      >
        <MelbourneLineArt />
      </motion.div>
    </div>
  );
}

function EditBar({ onDone }: { onDone: () => void }) {
  const { overrides, reset } = useEdit();
  const count = Object.keys(overrides).length;
  const [copied, setCopied] = useState(false);

  const exportJson = async () => {
    const json = JSON.stringify(overrides, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — the download below still works */
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = 'aicamp-deck-edits.json';
    a.click();
  };

  const btn: React.CSSProperties = { padding: '6px 14px', borderRadius: 999, border: '1px solid var(--ac-line-strong)', fontSize: 13, color: 'var(--ac-text)' };
  return (
    <div
      className="fixed flex items-center"
      style={{ top: 16, left: '50%', transform: 'translateX(-50%)', gap: 12, padding: '8px 10px 8px 18px', borderRadius: 999, background: 'rgba(10,16,34,0.92)', border: '1px solid var(--ac-blue)', zIndex: 50, fontSize: 13, color: 'var(--ac-text-2)' }}
    >
      <span className="ac-dot" style={{ width: 8, height: 8 }} />
      <span>Editing — click any text or photo. Saved in this browser ({count} change{count === 1 ? '' : 's'}).</span>
      <button type="button" style={btn} onClick={exportJson}>{copied ? 'Copied ✓' : 'Export JSON'}</button>
      <button
        type="button"
        style={btn}
        onClick={() => { if (window.confirm('Discard all in-browser edits for this deck?')) reset(); }}
      >
        Reset
      </button>
      <button type="button" style={{ ...btn, background: 'var(--ac-blue)', borderColor: 'var(--ac-blue)' }} onClick={onDone}>Done</button>
    </div>
  );
}
