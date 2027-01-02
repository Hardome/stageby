import { readColors } from './colors';

function kind(name: string) {
  if (name.startsWith('--radius')) return 'radius';
  if (name.startsWith('--shadow')) return 'shadows';
  if (/^--(font|tracking)/.test(name)) return 'type';

  return name === '--spacing' ? 'spacing' : 'colors';
}

function colorUtility(key: string) {
  if (key.endsWith('ring')) return `ring-${key}`;
  if (key === 'input' || key === 'border') return `border-${key}`;
  const isTextRole = ['primary-content', 'surface-inverse-muted', 'info'].includes(key);
  if (isTextRole || key.includes('foreground') || key.endsWith('text')) return `text-${key}`;
  return key.endsWith('border') ? `border-${key}` : `bg-${key}`;
}

export function readTokens(tokens: string, styles: string) {
  const colors = readColors(tokens);
  const values = new Map<string, string>();
  for (const line of styles.split('\n')) {
    const [name, value] = line.trim().split(':', 2);
    if (name && value && /^--((radius|tracking|font)-|spacing$)/.test(name))
      values.set(name, value.trim().replace(';', ''));
  }
  for (const line of tokens.split('\n')) {
    const name = line.trim().split(':', 1)[0];
    if (name?.startsWith('--') && !name.startsWith('--palette-')) values.set(name, '');
  }

  return Array.from(values, ([name, fallback]) => {
    const group = kind(name);
    const key = name.slice(2);
    let utility = key;
    switch (group) {
      case 'colors': {
        utility = styles.includes(`--color-${key}:`) ? colorUtility(key) : '';
        break;
      }
      case 'radius': {
        utility = fallback ? key.replace('radius', 'rounded') : `rounded-(${name})`;
        break;
      }
      case 'spacing': {
        utility = 'gap-1';
        break;
      }
      case 'shadows': {
        if (!styles.includes(`${name}:`)) utility = '';
        break;
      }
    }
    return { name, group, utility, fallback, colors: group === 'colors' ? colors(name) : undefined };
  });
}

export type Token = ReturnType<typeof readTokens>[number];
