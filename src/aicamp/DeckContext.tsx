import { createContext } from 'react';
import type { EventDeck } from './types';

export const DeckContext = createContext<{ deck: EventDeck; index: number; total: number }>({
  deck: { id: '', title: '', footer: '', logo: { alt: '', fallbackText: '' }, slides: [] },
  index: 0,
  total: 0,
});
