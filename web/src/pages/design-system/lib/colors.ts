function declarations(css: string) {
  const values = new Map<string, string>();
  for (const line of css.split('\n')) {
    const [name, value] = line.trim().split(':', 2);
    if (value && name?.startsWith('--')) values.set(name, value.trim().replace(';', ''));
  }
  return values;
}

function resolveColor(name: string, values: Map<string, string>) {
  const path = new Set<string>();
  let key = name;
  while (!path.has(key)) {
    path.add(key);
    const value = values.get(key);
    if (value && /^#[\da-f]{6}$/i.test(value)) return { hex: value, path: [...path].slice(1).join(' → ') };
    const next = value?.match(/^var\((--[\w-]+)\)$/)?.[1];
    if (!next) break;
    key = next;
  }
  return { hex: '', path: 'Проверьте определение и ссылки' };
}

export function readColors(css: string) {
  const light = declarations(/:root\s*\{([^}]*)\}/.exec(css)?.[1] ?? '');
  const dark = declarations(/\.dark\s*\{([^}]*)\}/.exec(css)?.[1] ?? '');
  for (const [name, value] of light) if (name.startsWith('--palette-')) dark.set(name, value);
  return (name: string) => ({ light: resolveColor(name, light), dark: resolveColor(name, dark) });
}

function luminance(hex: string) {
  if (!hex) return NaN;
  let sum = 0;
  for (const [index, weight] of [0.2126, 0.7152, 0.0722].entries()) {
    const channel = Number.parseInt(hex.slice(1 + 2 * index, 3 + 2 * index), 16) / 255;
    sum += weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  }
  return sum;
}

const pairs = [
  ['primary', 'primary-foreground'],
  ['primary', 'primary-content'],
  ['background', 'foreground'],
  ['card', 'card-foreground'],
  ['popover', 'popover-foreground'],
  ['secondary', 'secondary-foreground'],
  ['muted', 'muted-foreground'],
  ['control-selected', 'control-selected-foreground'],
  ['control-hover', 'foreground'],
  ['surface-inverse', 'surface-inverse-muted'],
  ['success', 'success-foreground'],
  ['success-hover', 'success-foreground'],
  ['destructive', 'destructive-foreground'],
  ['success-subtle', 'success-subtle-foreground'],
  ['destructive-subtle', 'destructive-subtle-foreground'],
  ['warning-subtle', 'warning-foreground'],
  ['caution', 'caution-foreground'],
  ['control-background', 'input'],
  ...['background', 'card', 'popover'].flatMap((bg) =>
    ['primary-text', 'destructive-text', 'success-text', 'muted-foreground', 'ring'].map((text) => [bg, text] as const),
  ),
] as const;

export function contrastRows(css: string) {
  const color = readColors(css);
  return pairs.map(([surface, content]) => {
    const a = color(`--${surface}`);
    const b = color(`--${content}`);
    function ratio(theme: 'light' | 'dark') {
      const x = luminance(a[theme].hex),
        y = luminance(b[theme].hex);
      return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    }
    const minimum = content === 'ring' || content === 'input' ? 3 : 4.5;
    const light = ratio('light'),
      dark = ratio('dark');
    return {
      surface,
      content,
      minimum,
      light,
      dark,
      exception: content === 'primary-foreground',
      passes: Math.min(light, dark) >= minimum,
    };
  });
}
