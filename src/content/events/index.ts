import type { EventDeck } from '../../aicamp/types';
import { melbourne202612 } from './2026-12-melbourne';

/**
 * All meetup decks. Open one with #/<id> (e.g. #/2026-12).
 * `currentEvent` is what opens at the root URL.
 *
 * New month: copy the latest event file, rename id/title/footer,
 * update content, add it here and point `currentEvent` at it.
 */
export const events: EventDeck[] = [melbourne202612];
export const currentEvent = melbourne202612;
