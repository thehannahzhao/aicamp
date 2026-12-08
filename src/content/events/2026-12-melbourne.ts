import type { EventDeck } from '../../aicamp/types';

/**
 * AICamp Melbourne — December 2026 opening deck.
 *
 * Everything in [square brackets] is a placeholder waiting for real content.
 * Photos/logos: drop files into public/ and set `src` (path relative to public/).
 * Never add numbers or claims here that we can't source.
 */
export const melbourne202612: EventDeck = {
  id: '2026-12',
  title: 'AICamp Melbourne — December 2026',
  footer: 'AICamp Melbourne · December 2026',
  logo: {
    src: 'brand/aicamp-logo.svg', // TODO: add the official AICamp logo file here
    alt: 'AICamp logo',
    fallbackText: 'AICamp',
  },
  slides: [
    {
      id: 'opening',
      type: 'opening',
      section: '01 · Welcome',
      eyebrow: 'AICamp Melbourne',
      title: 'December Meetup',
      subtitle: '[One-line theme for tonight]',
      details: [
        { label: 'Date', value: '[Date]' },
        { label: 'Venue', value: '[Venue]' },
        { label: 'Wi-Fi', value: '[Network · password]' },
      ],
      notes: 'Welcome everyone. Housekeeping: Wi-Fi, exits, bathrooms.',
    },
    {
      id: 'recap-2026',
      type: 'photoRecap',
      section: '02 · 2026 in photos',
      eyebrow: 'Year in review',
      title: '2026, together.',
      subtitle: '[A sentence about the year — no numbers unless sourced]',
      photos: [
        { src: '', alt: 'Recap photo 1', caption: '[Month · event]' },
        { src: '', alt: 'Recap photo 2', caption: '' },
        { src: '', alt: 'Recap photo 3', caption: '' },
        { src: '', alt: 'Recap photo 4', caption: '' },
        { src: '', alt: 'Recap photo 5', caption: '' },
        { src: '', alt: 'Recap photo 6', caption: '' },
      ],
    },
    {
      id: 'community',
      type: 'appreciation',
      section: '03 · Thank you',
      eyebrow: 'Community',
      title: 'Thank you.',
      message: '[Short thank-you message to the community]',
      groups: [
        { label: 'Organisers', names: ['[Name]', '[Name]'] },
        { label: 'Volunteers', names: ['[Name]', '[Name]', '[Name]'] },
        { label: 'Venue & hosts', names: ['[Host]'] },
        { label: 'Speakers this year', names: ['[Name]', '[Name]'] },
      ],
      closingLine: 'And everyone who showed up — this community is you.',
    },
    {
      id: 'natural-velocity',
      type: 'partner',
      section: '04 · Partnership',
      eyebrow: 'Partnership',
      title: 'Building together.',
      partnerLogo: {
        src: 'partners/natural-velocity.svg', // TODO: add Natural Velocity logo file
        alt: 'Natural Velocity logo',
        fallbackText: 'Natural Velocity',
      },
      description: '[One or two sentences on the AICamp Melbourne × Natural Velocity partnership]',
      highlights: ['[What the partnership brings — point 1]', '[Point 2]', '[Point 3]'],
      link: { label: 'Learn more', value: '[URL]' },
    },
    {
      id: 'qa-john',
      type: 'qa',
      section: '05 · Q&A',
      eyebrow: 'In conversation',
      title: 'Q&A with John',
      person: {
        name: 'John',
        nickname: 'Noodles',
        role: '[Role · organisation]',
        photo: { src: '', alt: 'Photo of John' },
      },
      topic: '[Topic of the conversation]',
      prompts: ['[Question 1]', '[Question 2]', '[Question 3]'],
      howToAsk: { label: 'Ask a question', value: '[Slido link / raise your hand]' },
    },
    {
      id: 'speaker-vinh',
      type: 'speaker',
      section: '06 · Tonight’s speaker',
      eyebrow: 'Speaker',
      speaker: {
        name: 'Vinh Loi Chau',
        role: '[Role]',
        organisation: '[Organisation]',
        photo: { src: '', alt: 'Photo of Vinh Loi Chau' },
      },
      talkTitle: '[Talk title]',
      abstract: '[Two-sentence talk abstract]',
      bio: ['[Bio point]', '[Bio point]', '[Bio point]'],
      links: [{ label: 'LinkedIn', value: '[handle]' }],
    },
  ],
};
