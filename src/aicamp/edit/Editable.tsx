import { createElement, useRef } from 'react';
import { useEdit, useFieldKey } from './EditContext';

interface TextProps {
  /** Field path relative to the slide, e.g. "title" or "groups.0.names.2". */
  path: string;
  value: string | undefined;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Editable text. Renders plain text in live mode; contentEditable in edit mode.
 * Returns nothing when the value is empty (so optional fields simply disappear),
 * except in edit mode where an empty field still needs to be clickable.
 */
export function Text({ path, value, as = 'span', className, style }: TextProps) {
  const key = useFieldKey(path);
  const { editing, get, set } = useEdit();
  const ref = useRef<HTMLElement>(null);
  const text = get(key, value ?? '');

  if (!text && !editing) return null;

  if (!editing) return createElement(as, { className, style }, text);

  return createElement(as, {
    ref,
    className: `${className ?? ''} aicamp-editable`,
    style,
    contentEditable: true,
    suppressContentEditableWarning: true,
    spellCheck: false,
    'data-placeholder': path,
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      e.stopPropagation();
      if (e.key === 'Escape') (e.currentTarget as HTMLElement).blur();
    },
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      const next = e.currentTarget.innerText.replace(/\n+$/, '');
      if (next !== text) set(key, next);
    },
  }, text);
}

/** Resolve a public-folder path or URL against the app base so it works from any host folder. */
export function resolveAsset(src: string | undefined): string | undefined {
  if (!src) return undefined;
  if (/^(https?:|data:|blob:|\/)/.test(src)) return src;
  return `${import.meta.env.BASE_URL}${src}`;
}

/** Editable image source: returns the current src and a click handler for edit mode. */
export function useEditableSrc(path: string, src: string | undefined) {
  const key = useFieldKey(path);
  const { editing, get, set } = useEdit();
  const current = get(key, src ?? '');
  const onEdit = () => {
    const next = window.prompt(
      'Image path inside the public/ folder (e.g. photos/recap-01.jpg) or a full URL.\nLeave empty to show the placeholder.',
      current,
    );
    if (next !== null) set(key, next.trim());
  };
  return { src: current || undefined, editing, onEdit };
}
