/**
 * Configurable external product URLs for Mjuk Collective.
 *
 * Published Ordna and Klar application URLs.
 */
export const ORDNA_APP_URL = 'https://ordna-personal-study-life-planner.ai.studio/';
export const KLAR_APP_URL = 'https://klar-studio-2.ai.studio/';

export interface NavItem {
  id: 'home' | 'tools' | 'about';
  label: string;
  href: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  {id: 'home', label: 'Home', href: '/'},
  {id: 'tools', label: 'Our tools', href: '/#tools'},
  {id: 'about', label: 'About', href: '/about'},
];
