import { Badge } from '@shared/ui/badge';

export function BadgeDemo() {
  return (
    <>
      {(
        ['default', 'secondary', 'outline', 'success', 'warning', 'caution', 'destructive', 'ghost', 'link'] as const
      ).map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </>
  );
}
