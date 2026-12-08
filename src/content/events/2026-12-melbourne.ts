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
      eyebrow: 'AICamp Melbourne × Natural Velocity — 2026 & Beyond',
      title: 'December Meetup',
      subtitle: 'A Year of Building, Learning & Connecting.',
      details: [
        { label: 'Date', value: 'Tuesday, 8 December 2026' },
        { label: 'Time', value: '5:30 PM AEDT · Check-in & networking\nTalks start at 6:00 PM' },
        { label: 'Venue', value: 'Natural Velocity AI Learning Centre\nLevel 1, 9 Star Crescent, Docklands VIC 3008' },
      ],
      notes: 'Welcome everyone. Housekeeping: exits, bathrooms.',
    },
    {
      id: 'recap-2026',
      type: 'photoRecap',
      section: '02 · 2026 in photos',
      eyebrow: 'Year in review',
      title: '2026, together.',
      subtitle:
        'Throughout 2026, AICamp Melbourne brought together engineers, researchers, founders and AI enthusiasts to learn, share ideas and build connections through technical talks and community events.',
      photos: [
        { src: 'photos/2026-recap/recap-01.jpg', alt: 'AICamp Melbourne community group photo', focus: '50% 60%' },
        { src: 'photos/2026-recap/recap-03.jpg', alt: 'Audience at an AICamp Melbourne talk', focus: '50% 60%' },
        { src: 'photos/2026-recap/recap-04.jpg', alt: 'Hands-on workshop at AICamp Melbourne', focus: '50% 55%' },
        { src: 'photos/2026-recap/recap-05.jpg', alt: 'Networking at AICamp Melbourne', focus: '50% 45%' },
      ],
    },
    {
      id: 'recap-2026-more',
      type: 'photoRecap',
      section: '03 · 2026 in photos',
      eyebrow: 'Year in review',
      title: 'Speakers, friends & community.',
      photos: [
        { src: 'photos/2026-recap/recap-07.jpg', alt: 'AICamp Melbourne meetup group photo', focus: '50% 55%' },
        { src: 'photos/2026-recap/recap-02.jpg', alt: 'AICamp Melbourne meetup photo', focus: '50% 45%' },
        { src: 'photos/2026-recap/recap-06.jpg', alt: 'Speakers and organisers at AICamp Melbourne', focus: '50% 50%' },
        { src: 'photos/2026-recap/recap-08.jpg', alt: 'Speakers and organisers at an AICamp Melbourne meetup', focus: '50% 50%' },
      ],
    },
    {
      id: 'community',
      type: 'appreciation',
      section: '04 · Thank you',
      eyebrow: 'Community',
      title: 'Thank you.',
      message:
        'To our speakers, volunteers, community members and partners — thank you for sharing your time, knowledge and energy to make AICamp Melbourne a welcoming place to learn, build and connect.',
      groups: [
        {
          label: 'Organising team',
          names: [
            'Hannah Zhao · Regional Manager',
            'Bill Liu',
            'Erfan Hesami',
            'Daniel Kim',
            'Gal Beeri',
            'Andy Kang',
            'Nge Nern Lai',
            'Wei Sun Chen',
          ],
        },
        { label: 'Venue partner', names: ['Natural Velocity'] },
        { label: 'Natural Velocity team', names: ['John McGiffin', 'Nadine “Noodles” Groves'] },
        // TODO: add when confirmed —
        // { label: 'Volunteers', names: [] },
        // { label: 'Speakers in 2026', names: [] },
      ],
      closingLine: 'And everyone who showed up — this community is you.',
    },
    {
      id: 'natural-velocity',
      type: 'partner',
      section: '05 · Partnership',
      eyebrow: 'Partnership',
      title: 'Building together.',
      partnerLogo: {
        src: 'partners/natural-velocity.png',
        alt: 'Natural Velocity logo',
        fallbackText: 'Natural Velocity',
      },
      description:
        'AICamp Melbourne and Natural Velocity have worked together to host technical meetups at the Natural Velocity AI Learning Centre, creating opportunities for developers, researchers and founders to learn from experts, exchange ideas and build connections.',
      highlights: [
        'A space for technical talks, real-world AI discussions and knowledge sharing',
        'Opportunities for engineers, researchers and founders to meet and collaborate',
        "Greater visibility of Natural Velocity's AI innovation ecosystem and programs",
      ],
      link: { label: 'Websites', value: 'naturalvelocity.ai  ·  aicamp.ai' },
    },
    {
      id: 'panel-natural-velocity',
      type: 'panel',
      section: '06 · Panel',
      eyebrow: 'Natural Velocity conversation',
      title: 'Building Melbourne’s AI Ecosystem — What’s Next in 2027?',
      panelists: [
        {
          name: 'John McGiffin',
          role: 'CEO',
          organisation: 'Natural Velocity',
          photo: { src: 'people/john-mcgiffin.jpg', alt: 'Photo of John McGiffin', focus: '50% 25%' },
          link: { label: 'LinkedIn', value: 'linkedin.com/in/mcgiffinjohn' },
        },
        {
          name: 'Nadine Groves',
          nickname: 'Noodles',
          role: 'Co-founder & COO',
          organisation: 'Natural Velocity',
          photo: { src: 'people/nadine-groves.jpg', alt: 'Photo of Nadine Groves', focus: '50% 30%' },
          link: { label: 'LinkedIn', value: 'linkedin.com/in/nadine-groves' },
        },
      ],
      moderator: { label: 'Moderator', value: 'Hannah Zhao\nRegional Manager, AICamp Melbourne' },
    },
    {
      id: 'speaker-vinh',
      type: 'speaker',
      section: '07 · Tech talk',
      eyebrow: 'Tech talk',
      speaker: {
        name: 'Vinh Loi Chau',
        role: 'Solutions Architect',
        organisation: 'Google',
        photo: { src: 'people/vinh-loi-chau.jpg', alt: 'Portrait of Vinh Loi Chau', focus: '50% 35%' },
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
      section: '08 · Tech talk',
      eyebrow: 'Tech talk',
      speaker: {
        name: 'Paul Baker',
        role: 'CEO',
        organisation: 'Harp',
        photo: { src: 'people/paul-baker.jpg', alt: 'Photo of Paul Baker', focus: '50% 40%' },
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
