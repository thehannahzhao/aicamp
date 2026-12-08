/**
 * AICamp deck content model.
 *
 * Every visible string, photo and logo lives in an event file under
 * `src/content/events/`. Slide components never hard-code copy, so a new
 * monthly meetup is: copy last month's event file, change the content.
 */

/** An image reference. `src` is a path inside `public/` (e.g. "photos/recap-01.jpg") or a full URL. */
export interface ImageRef {
  src?: string;
  alt: string;
  /** CSS object-position, e.g. "50% 30%" to keep faces in frame. */
  focus?: string;
}

export interface LogoRef extends ImageRef {
  /** Text shown if the logo file is missing. */
  fallbackText: string;
}

export interface LinkRef {
  label: string;
  value: string;
}

interface BaseSlide {
  /** Stable id. Used for in-browser edits, so keep it unchanged once set. */
  id: string;
  /** Hide a slide without deleting it. */
  hidden?: boolean;
  /** Small mono label in the slide header, e.g. "01 · Opening". */
  section?: string;
  /** Presenter notes (not shown on the slide). */
  notes?: string;
}

export interface OpeningSlideData extends BaseSlide {
  type: 'opening';
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Small key/value facts row: date, venue, Wi-Fi, hashtag… */
  details?: LinkRef[];
}

export interface PhotoItem extends ImageRef {
  caption?: string;
}

export interface PhotoRecapSlideData extends BaseSlide {
  type: 'photoRecap';
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** 1–6 photos. The first one is shown largest. */
  photos: PhotoItem[];
}

export interface AppreciationGroup {
  label: string;
  names: string[];
}

export interface AppreciationSlideData extends BaseSlide {
  type: 'appreciation';
  eyebrow: string;
  title: string;
  message?: string;
  groups: AppreciationGroup[];
  closingLine?: string;
}

export interface PartnerSlideData extends BaseSlide {
  type: 'partner';
  eyebrow: string;
  title: string;
  partnerLogo: LogoRef;
  description: string;
  highlights?: string[];
  link?: LinkRef;
}

export interface QASlideData extends BaseSlide {
  type: 'qa';
  eyebrow: string;
  title: string;
  person: {
    name: string;
    nickname?: string;
    role?: string;
    photo: ImageRef;
  };
  topic?: string;
  prompts?: string[];
  howToAsk?: LinkRef;
}

export interface Panelist {
  name: string;
  nickname?: string;
  role?: string;
  organisation?: string;
  photo: ImageRef;
  /** e.g. { label: 'LinkedIn', value: 'linkedin.com/in/…' } */
  link?: LinkRef;
}

export interface PanelSlideData extends BaseSlide {
  type: 'panel';
  eyebrow: string;
  title: string;
  topic?: string;
  /** 2–4 panelists. */
  panelists: Panelist[];
  moderator?: LinkRef;
  howToAsk?: LinkRef;
}

export interface SpeakerSlideData extends BaseSlide {
  type: 'speaker';
  eyebrow: string;
  speaker: {
    name: string;
    role?: string;
    organisation?: string;
    photo: ImageRef;
  };
  talkTitle: string;
  abstract?: string;
  bio?: string[];
  /** Topic tags shown under the abstract. */
  topics?: string[];
  topicsLabel?: string;
  links?: LinkRef[];
}

export type AICampSlide =
  | OpeningSlideData
  | PhotoRecapSlideData
  | AppreciationSlideData
  | PartnerSlideData
  | QASlideData
  | PanelSlideData
  | SpeakerSlideData;

export interface EventDeck {
  /** URL id, e.g. "2026-12". Open with #/2026-12 */
  id: string;
  /** Browser-tab title. */
  title: string;
  /** Shown in every slide footer, e.g. "AICamp Melbourne · December 2026". */
  footer: string;
  logo: LogoRef;
  slides: AICampSlide[];
}
