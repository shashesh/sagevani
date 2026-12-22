/**
 * The site's colours: the Sacred Heritage palette (website design 7.1, decision D-008).
 * tokens.css declares the same values, and tests/unit/tokens.unit.spec.ts checks that the two
 * agree and that every text pair reaches 4.5:1. `gold` is decoration only (rules, borders): it is
 * 2.1:1 on the light paper, so it never carries text there.
 */
export const THEMES = {
  light: {
    paper: '#f7eedc',
    'paper-2': '#efe4ce',
    surface: '#fffaf2',
    ink: '#262220',
    'ink-soft': '#4a433b',
    muted: '#6b6156',
    rule: '#e4d8c2',
    accent: '#752d3b',
    'accent-hover': '#56202c',
    'on-accent': '#fffaf2',
    gold: '#c5a059',
    footer: '#323d35',
    'footer-text': '#e4d8c2',
    'footer-link': '#e8ca8b',
  },
  dark: {
    paper: '#1a1714',
    'paper-2': '#221e1a',
    surface: '#201c18',
    ink: '#f0e6d2',
    'ink-soft': '#c6bdad',
    muted: '#a39a8b',
    rule: '#352f28',
    accent: '#e6a4af',
    'accent-hover': '#f0bcc5',
    'on-accent': '#1a1714',
    gold: '#c5a059',
    footer: '#323d35',
    'footer-text': '#e4d8c2',
    'footer-link': '#e8ca8b',
  },
} as const

export type ColourToken = keyof (typeof THEMES)['light']

/**
 * Every text colour with each background it is used on. The footer uses only its own text and
 * link colours: the crimson accent on the footer's forest green is 1.2:1.
 */
export const TEXT_PAIRS: readonly (readonly [ColourToken, ColourToken])[] = [
  ['ink', 'paper'],
  ['ink', 'paper-2'],
  ['ink', 'surface'],
  ['ink-soft', 'paper'],
  ['ink-soft', 'paper-2'],
  ['ink-soft', 'surface'],
  ['muted', 'paper'],
  ['muted', 'paper-2'],
  ['muted', 'surface'],
  ['accent', 'paper'],
  ['accent', 'paper-2'],
  ['accent', 'surface'],
  ['on-accent', 'accent'],
  ['on-accent', 'accent-hover'],
  ['footer-text', 'footer'],
  ['footer-link', 'footer'],
]
