export const spacingSteps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32];

export const textStyles = [
  'text-3xl font-bold',
  'text-2xl font-bold',
  'text-lg font-bold',
  'text-base',
  'text-sm font-semibold',
  'text-xs',
];

export const borders = ['border-border', 'border-control-border', 'border-ring ring-3 ring-ring'];

export const scaleKeywords: Record<string, string> = {
  spacing: spacingSteps.map((step) => `gap-${step} p-${step} m-${step}`).join(' '),
  type: textStyles.join(' '),
  borders: borders.join(' '),
};
