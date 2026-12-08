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
    src: 'brand/aicamp-logo-dark-bg.png', // reversed for dark backgrounds; original: brand/aicamp-logo-original.png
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
        src: 'partners/natural-velocity.png',
        alt: 'Natural Velocity logo',
        fallbackText: 'Natural Velocity',
      },
      description: '[One or two sentences on the AICamp Melbourne × Natural Velocity partnership]',
      highlights: ['[What the partnership brings — point 1]', '[Point 2]', '[Point 3]'],
      link: { label: 'Learn more', value: '[URL]' },
    },
    {
      id: 'panel-natural-velocity',
      type: 'panel',
      section: '05 · Panel',
      eyebrow: 'Panel discussion',
      title: 'Panel discussion',
      topic: '[Panel topic]',
      panelists: [
        {
          name: 'John McGiffin',
          role: 'CEO',
          organisation: 'Natural Velocity',
          photo: { src: '', alt: 'Photo of John McGiffin', focus: '50% 30%' }, // e.g. people/john-mcgiffin.jpg
          link: { label: 'LinkedIn', value: 'linkedin.com/in/mcgiffinjohn' },
        },
        {
          name: 'Nadine Groves',
          nickname: 'Noodles',
          role: 'CFO',
          organisation: 'Natural Velocity',
          photo: { src: '', alt: 'Photo of Nadine Groves', focus: '50% 30%' }, // e.g. people/nadine-groves.jpg
          link: { label: 'LinkedIn', value: 'linkedin.com/in/nadine-groves' },
        },
      ],
      howToAsk: { label: 'Ask the panel', value: '[Slido link / raise your hand]' },
    },
    {
      id: 'speaker-vinh',
      type: 'speaker',
      section: '06 · Tech talk',
      eyebrow: 'Tech talk',
      speaker: {
        name: 'Vinh Loi Chau',
        role: 'Solutions Architect',
        organisation: 'Google',
        photo: { src: '', alt: 'Photo of Vinh Loi Chau', focus: '50% 30%' }, // e.g. people/vinh-loi-chau.jpg
      },
      talkTitle: 'Beyond the Dashboard: Engineering the Next Generation of Data Experiences',
      abstract:
        'Practical engineering insights from architecting an early customer-facing multi-agent GenAI data system in the financial sector.',
      topics: [
        'Agent orchestration',
        'Natural-language-to-SQL',
        'Narrative insights',
        'Dynamic visualisation',
        'Semantic grounding',
        'Generative UI',
      ],
      notes:
        'Full abstract: Enterprise organisations generate enormous volumes of data, yet traditional dashboards make meaningful insights difficult to access. Generative AI is enabling more conversational, personalised and dynamic data experiences. In this talk, Vinh Loi Chau shares practical engineering insights from architecting an early customer-facing multi-agent GenAI data system in the financial sector, exploring agent orchestration, natural-language-to-SQL, narrative insights and dynamic visualisation. The session examines the evolution towards trustworthy agentic experiences through semantic grounding, graph-relational reasoning, causal analytics and Generative UI, and explores the changing roles of engineers, analysts and researchers.',
    },
    {
      id: 'speaker-paul',
      type: 'speaker',
      section: '07 · Tech talk',
      eyebrow: 'Tech talk',
      speaker: {
        name: 'Paul Baker',
        role: 'CEO',
        organisation: 'Harp',
        photo: { src: '', alt: 'Photo of Paul Baker', focus: '50% 30%' }, // e.g. people/paul-baker.jpg
      },
      talkTitle: 'Resilient Infrastructure for AI',
      abstract:
        'An updated look at the infrastructure Harp uses to run large language models at scale in production — and how Harp now uses it to isolate AI agents and control what they can access.',
      topics: ['Talos', 'Ceph', 'RDMA', 'vLLM', 'GPU quotas', 'Agent isolation'],
      notes:
        'Full abstract: An updated look at the infrastructure Harp uses to run large language models at scale in production. The talk covers the stack, including Talos, Ceph, RDMA, vLLM and GPU quotas, along with lessons learned since the original talk. Attendees will also learn how Harp now uses that infrastructure to isolate AI agents and control what they can access.',
    },
  ],
};
