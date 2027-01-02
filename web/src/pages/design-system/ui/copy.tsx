import { cn } from 'cn';
import { CopyIcon } from 'lucide-react';

import { toast } from '@shared/ui/toast';

interface CopyProperties {
  value: string;
  label?: string;
}

export function Copy({ value, label = value }: Readonly<CopyProperties>) {
  return (
    <button
      type="button"
      className={cn(
        'group inline-flex max-w-full min-w-0 items-center gap-1',
        'text-left text-xs wrap-anywhere hover:text-primary-text',
      )}
      title={`Скопировать ${label}`}
      onClick={() => {
        if (!navigator.clipboard) {
          toast.add({ title: 'Копирование недоступно', type: 'error' });
          return;
        }
        void navigator.clipboard
          .writeText(value)
          .then(() => toast.add({ title: 'Скопировано', type: 'success' }))
          .catch(() => toast.add({ title: 'Не удалось скопировать', type: 'error' }));
      }}
    >
      {label}
      <CopyIcon className="size-3 shrink-0 opacity-50 group-hover:opacity-100" />
    </button>
  );
}
