import {KLAR_APP_URL, ORDNA_APP_URL} from '../config/links';

export interface ProductTool {
  id: 'ordna' | 'klar';
  index: string;
  name: string;
  tagline: string;
  description: string;
  status: 'Available' | 'Coming soon';
  ctaLabel?: string;
  ctaHref?: string;
}

export interface BrandValue {
  index: string;
  title: string;
  description: string;
}

export const HERO_CONTENT = {
  headline: 'A little more room to breathe.',
  supportingText:
    'Thoughtful digital tools for the moments when everyday life feels like a lot.',
  ctaLabel: 'Explore our tools',
} as const;

export const TOOLS_CONTENT = {
  heading: 'A few tools, made with care.',
  products: [
    {
      id: 'ordna',
      index: '01',
      name: 'Ordna',
      tagline: 'Your time. Your rhythm.',
      description:
        'A thoughtful planner designed to help you organise your everyday life, find balance and make room for what matters.',
      status: 'Available',
      ctaLabel: 'Explore Ordna',
      ctaHref: ORDNA_APP_URL,
    },
    {
      id: 'klar',
      index: '02',
      name: 'Klar',
      tagline: 'A little more clarity.',
      description:
        'A simple space to untangle your thoughts and approach overwhelming moments one step at a time.',
      status: 'Available',
      ctaLabel: 'Explore Klar',
      ctaHref: KLAR_APP_URL,
    },
  ] satisfies ProductTool[],
} as const;

export const PHILOSOPHY_CONTENT = {
  heading: 'Made for real life.',
  paragraphs: [
    'We know that everyday life can sometimes feel like a lot. Expectations, responsibilities, uncertainty and the pressure we put on ourselves can make even ordinary days feel difficult.',
    'We wanted to create a few tools that might make it a little easier.',
  ],
  closingEmphasis:
    "Maybe they help, maybe they don't. But they're here for you to try, without a price tag.",
} as const;

export const VALUES_CONTENT = {
  heading: 'Our values',
  items: [
    {
      index: '01',
      title: 'Accessible',
      description: 'Our tools are free to use.',
    },
    {
      index: '02',
      title: 'Thoughtful',
      description: 'Designed with care and intention.',
    },
    {
      index: '03',
      title: 'Simple',
      description: "Helpful tools shouldn't add more complexity.",
    },
    {
      index: '04',
      title: 'Human',
      description: 'People matter more than productivity metrics.',
    },
  ] satisfies BrandValue[],
} as const;

export const FOOTER_CONTENT = {
  tagline: 'Thoughtful digital tools for everyday life.',
  discreetNote: 'Made with care.',
} as const;
