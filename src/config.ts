import type { PresentationConfig } from './engine/types';

// Config for the original AutoDeck sample deck (#/autodeck-sample).
export const presentationConfig: PresentationConfig = {
  title: 'AutoDeck sample',
  languages: [{ id: 'en', label: 'English' }],
  defaultLanguage: 'en',
  background: 'particles',
  editModeEnabled: false,
};
