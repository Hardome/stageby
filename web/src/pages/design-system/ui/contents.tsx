import { cn } from 'cn';
import { ChevronDownIcon } from 'lucide-react';

import { groups } from '../model/navigation';

interface ContentsProperties {
  active: string;
  close?: () => void;
}

export function Contents({ active, close }: Readonly<ContentsProperties>) {
  return (
    <nav aria-label="Содержание" className="grid gap-4 pb-8">
      {Object.entries(groups).map(([group, items]) => (
        <details open key={group} className="group">
          <summary
            className={cn(
              'mb-1 flex cursor-pointer list-none items-center justify-between px-3 py-1',
              'text-xs font-semibold tracking-wide text-muted-foreground uppercase',
            )}
          >
            {group}
            <ChevronDownIcon className="size-4 group-not-open:-rotate-90" />
          </summary>
          {items?.map(({ id, title }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
              aria-current={active === id ? 'location' : undefined}
              className={cn(
                'block rounded-lg px-3 py-2 text-sm hover:bg-muted aria-[current=location]:bg-control-selected',
                'aria-[current=location]:text-control-selected-foreground',
              )}
            >
              {title}
            </a>
          ))}
        </details>
      ))}
    </nav>
  );
}
