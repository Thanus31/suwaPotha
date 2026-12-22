// Source: "Style guide" board in docs/SuwaPotha app design.html
export const colors = {
  action: '#0369A1',
  onAction: '#FFFFFF',
  selected: '#E0F2FE',
  onSelected: '#075985',
  selectedBorder: '#BAE6FD',
  background: '#F0F9FF',
  surface: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#475569',
  border: '#E2E8F0',
  controlBorder: '#CBD5E1',
  neutral: '#F1F5F9',
  onNeutral: '#334155',
  warning: '#8A4A06',
  warningSurface: '#FFF4E5',
  danger: '#B42318',
  dangerSurface: '#FDECEA',
  dangerBorder: '#FECACA',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;

export const radius = { control: 8, action: 10, card: 12, pill: 16 } as const;

/** Small is for labels and captions only; body text is never below 18. */
export const fontSize = { small: 15, body: 18, action: 21, item: 22, title: 28 } as const;

export const touchTarget = { minimum: 48, control: 52, primary: 60 } as const;
