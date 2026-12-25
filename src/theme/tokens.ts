/**
 * The console's palette, as far as the docs use it: the default theme (iris
 * accent on cool neutrals), light and dark. Copied from the console's design
 * tokens; change both together.
 */

type Mode = 'light' | 'dark';

const FONTS = {
  sans: '"Inter","Inter Variable",system-ui,-apple-system,sans-serif',
  mono: '"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace',
} as const;

const IRIS = {
  solid: '#7C6BFF',
  soft: '#EFEDFF',
  softDark: 'rgba(124,107,255,.18)',
  ink: '#FFFFFF',
};

const COOL: Record<Mode, Record<'app' | 'card' | 'soft' | 'line' | 'ink' | 'ink2' | 'ink3', string>> =
  {
    light: {
      app: '#EEEFF2',
      card: '#FFFFFF',
      soft: '#F4F5F8',
      line: '#E5E7EC',
      ink: '#131519',
      ink2: '#585D68',
      ink3: '#9398A4',
    },
    dark: {
      app: '#0D0E11',
      card: '#16181D',
      soft: '#1E2027',
      line: '#272A33',
      ink: '#E9EBF0',
      ink2: '#989DAA',
      ink3: '#686D7A',
    },
  };

/** The CSS custom properties for one mode. */
export function themeVars(mode: Mode): Record<string, string> {
  const neutral = COOL[mode];
  return {
    '--app': neutral.app,
    '--card': neutral.card,
    '--soft': neutral.soft,
    '--line': neutral.line,
    '--ink': neutral.ink,
    '--ink2': neutral.ink2,
    '--ink3': neutral.ink3,
    '--accent': IRIS.solid,
    '--accent-soft': mode === 'dark' ? IRIS.softDark : IRIS.soft,
    '--accent-ink': IRIS.ink,
    '--sans': FONTS.sans,
    '--mono': FONTS.mono,
  };
}

/** Both modes as one stylesheet, keyed on Starlight's own `data-theme`. */
export function themeCss(): string {
  const block = (vars: Record<string, string>) =>
    Object.entries(vars)
      .map(([key, value]) => `${key}:${value}`)
      .join(';');
  const light = block(themeVars('light'));
  const dark = block(themeVars('dark'));
  return [
    `:root{${light}}`,
    `:root[data-theme="dark"]{${dark}}`,
    `:root[data-theme="light"]{${light}}`,
  ].join('\n');
}
