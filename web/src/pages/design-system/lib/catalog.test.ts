import { readFileSync } from 'node:fs';

import { components, previews } from '../model/catalog';
import { contrastRows } from './colors';
import { exampleCode } from './example-code';
import { readTokens } from './read-tokens';

it('covers every shared UI module', () => {
  const files = import.meta.glob(['@shared/ui/*.{ts,tsx}', '!@shared/ui/*.test.*', '!@shared/ui/*-test-setup.*']);
  const modules = Object.keys(files).map((path) => path.split('/').at(-1)?.split('.', 1)[0]);

  const registered = components.flatMap((item) => item.modules);

  expect(registered).toHaveLength(modules.length);
  expect(new Set(registered)).toEqual(new Set(modules));
});

it('includes every token once across both themes', () => {
  const values = readFileSync('src/app/styles/tokens.css', 'utf8');
  const styles = readFileSync('src/app/styles/index.css', 'utf8');

  const tokens = readTokens(values, styles);
  const names = tokens.map((item) => item.name);

  const declarations = values.split('\n').flatMap((line) => {
    const declaration = /^\s*(--[\w-]+):/.exec(line);

    return declaration && !declaration[1]?.startsWith('--palette-') ? declaration[1] : [];
  });

  for (const token of tokens) {
    if (!token.colors) continue;
    expect(token.colors.light.hex, token.name).toBeTruthy();
    expect(token.colors.dark.hex, token.name).toBeTruthy();
    expect(token.utility, token.name).toBeTruthy();
    expect(styles).toContain(`--color-${token.name.slice(2)}: var(${token.name})`);
  }
  for (const [name, hex] of [
    ['--primary', '#e8823a'],
    ['--primary-foreground', '#ffffff'],
  ]) {
    const colors = tokens.find((token) => token.name === name)?.colors;
    expect([colors?.light.hex, colors?.dark.hex]).toEqual([hex, hex]);
  }
  expect(contrastRows(values).filter((row) => !row.passes && !row.exception)).toEqual([]);
  expect(new Set(names).size).toBe(names.length);
  expect(names).toEqual(expect.arrayContaining(declarations));
  expect(tokens).toContainEqual(expect.objectContaining({ name: '--primary', utility: 'bg-primary' }));
});

it('extracts one complete example for each section', () => {
  for (const { Demo } of [...components, ...previews]) {
    const code = exampleCode(Demo.name);

    expect(code).toContain('import ');
    expect(code.match(/export function/g)).toHaveLength(1);
    expect(code).toContain(`function ${Demo.name}(`);
  }
});
