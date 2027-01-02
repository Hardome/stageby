import { PlusIcon } from 'lucide-react';

import { Button } from '@shared/ui/button';
import { Separator } from '@shared/ui/separator';
import { Spinner } from '@shared/ui/spinner';
import { toast } from '@shared/ui/toast';

export function ButtonDemo() {
  return (
    <>
      {(
        ['default', 'secondary', 'outline', 'ghost', 'selected', 'success', 'destructive', 'link', 'inverse'] as const
      ).map((variant) => (
        <span key={variant} className={variant === 'inverse' ? 'rounded-xl bg-surface-inverse' : ''}>
          <Button variant={variant} onClick={() => toast.add({ title: variant })}>
            {variant}
          </Button>
        </span>
      ))}
      <Separator />
      {(['xs', 'sm', 'default', 'lg'] as const).map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
      {(['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map((size) => (
        <Button key={size} size={size} aria-label={size}>
          <PlusIcon />
        </Button>
      ))}
      <Button disabled>Недоступно</Button>
      <Button disabled>
        <Spinner /> Сохранение
      </Button>
    </>
  );
}
