/** Miroir TypeScript des jetons CSS, pour les usages en JS (graphiques, emails, tests). */
export const tokens = {
  color: {
    bg: '#ffffff', surfaceMuted: '#f5f4f2', surfaceInverse: '#1c1c1c',
    text: '#000000', textMuted: '#666666', border: '#bfbfbf', borderSubtle: '#e5e4e4',
    action: '#002934', actionHover: '#0f4352', accent: '#c9a24a', accentSoft: '#e6d3a3', accentText: '#7a6224',
    info: '#0f4352', infoSurface: '#e7eff1', success: '#1d5b3a', successSurface: '#e8f1ec',
    warning: '#7a4f00', warningSurface: '#fbf3e0', error: '#b3261e', errorSurface: '#fbedec',
    accentSurface: '#f6eedb', forest: '#193f32', forestSoft: '#e4ece8', sky: '#dbe8ef',
  },
  breakpoints: { sm: 480, md: 768, lg: 1024, xl: 1440 },
  radius: { sm: 4, md: 8, pill: 160 },
} as const;

export type Tokens = typeof tokens;
