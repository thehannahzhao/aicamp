import { useEffect, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import type { ImageRef, LogoRef } from '../types';
import { resolveAsset, useEditableSrc } from '../edit/Editable';

function useImageOk(src: string | undefined) {
  const [ok, setOk] = useState(true);
  useEffect(() => setOk(true), [src]);
  return [ok && !!src, () => setOk(false)] as const;
}

/**
 * Logo. Shows the image at `logo.src`; if the file is missing it falls back to
 * a plain text wordmark so the slide never breaks. Click to change in edit mode.
 */
export function Logo({ logo, path, height }: { logo: LogoRef; path: string; height: number }) {
  const { src, editing, onEdit } = useEditableSrc(path, logo.src);
  const [ok, onError] = useImageOk(src);
  const content = ok ? (
    <img src={resolveAsset(src)} alt={logo.alt} onError={onError} style={{ height, width: 'auto', display: 'block' }} />
  ) : (
    <span
      aria-label={logo.alt}
      style={{ fontSize: height * 0.72, lineHeight: `${height}px`, fontWeight: 650, letterSpacing: '-0.03em', color: 'var(--ac-text)' }}
    >
      {logo.fallbackText}
    </span>
  );
  if (!editing) return content;
  return (
    <button type="button" onClick={onEdit} className="aicamp-editable" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }} title="Change logo image">
      {content}
    </button>
  );
}

/**
 * Photo slot. Fills its box (object-fit: cover). If no photo is set yet it
 * shows a quiet placeholder naming what belongs there.
 */
export function Photo({
  image,
  path,
  className = '',
  style,
  radius = 28,
}: {
  image: ImageRef;
  path: string;
  className?: string;
  style?: React.CSSProperties;
  radius?: number;
}) {
  const { src, editing, onEdit } = useEditableSrc(path, image.src);
  const [ok, onError] = useImageOk(src);

  return (
    <div
      className={`overflow-hidden ${className || 'relative'}`}
      style={{ borderRadius: radius, border: '1px solid var(--ac-line)', background: 'var(--ac-bg-2)', ...style }}
      onClick={editing ? onEdit : undefined}
      role={editing ? 'button' : undefined}
      title={editing ? 'Click to change photo' : undefined}
    >
      {ok ? (
        <img
          src={resolveAsset(src)}
          alt={image.alt}
          onError={onError}
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: 'cover', objectPosition: image.focus ?? '50% 50%' }}
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-6"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(238,242,251,0.035) 0 1px, transparent 1px 14px)',
          }}
        >
          <ImagePlus size={36} strokeWidth={1.25} color="var(--ac-text-3)" />
          <span className="ac-mono" style={{ fontSize: 15 }}>{image.alt}</span>
        </div>
      )}
      {editing && (
        <div className="absolute inset-0 pointer-events-none" style={{ outline: '2px dashed var(--ac-blue)', outlineOffset: -8, borderRadius: radius }} />
      )}
    </div>
  );
}
