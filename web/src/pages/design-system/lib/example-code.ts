const sources = import.meta.glob<string>('../ui/examples/*.tsx', { query: '?raw', import: 'default', eager: true });

export function exampleCode(name: string) {
  const file = name.replaceAll(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

  return sources[`../ui/examples/${file}.tsx`]?.trim() ?? '';
}
