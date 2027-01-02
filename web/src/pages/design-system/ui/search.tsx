import { useCallback, useEffect, useRef, useState } from 'react';

import { cn } from 'cn';
import { SearchIcon } from 'lucide-react';

import { Button } from '@shared/ui/button';
import { Dialog, DialogBody, DialogContent, DialogHeader } from '@shared/ui/dialog';
import { Input } from '@shared/ui/input';

import type { Token } from '../lib/read-tokens';
import { icons } from '../model/icons';
import { links } from '../model/navigation';

interface SearchProperties {
  tokens: Token[];
}

export function Search({ tokens }: Readonly<SearchProperties>) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const destination = useRef('');
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const entries = [
    ...links,
    ...tokens.map(({ name, utility }) => ({
      id: `${name.slice(2)}-token`,
      title: name,
      keywords: name.startsWith('--radius-') ? `${utility} rounded-${name.slice(9)}` : utility,
      group: 'Токен',
    })),
    ...Object.keys(icons).map((name) => ({ id: `icon-${name}`, title: name, keywords: 'Lucide', group: 'Иконка' })),
  ];
  const results = entries.filter((item) =>
    [item.id, item.title, item.keywords, item.group].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );

  const show = useCallback(() => {
    setQuery('');
    setIndex(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!((event.ctrlKey || event.metaKey) && event.code === 'KeyK')) {
        return;
      }

      event.preventDefault();
      show();
    }
    window.addEventListener('keydown', shortcut);

    return () => window.removeEventListener('keydown', shortcut);
  }, [show]);

  useEffect(() => {
    document.querySelector(`#match-${index}`)?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="min-w-0 flex-1 justify-start text-muted-foreground sm:max-w-sm"
        onClick={show}
      >
        <SearchIcon />
        Поиск<kbd className="ml-auto hidden text-xs sm:block">Ctrl K</kbd>
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        onOpenChangeComplete={(visible) => {
          if (visible || !destination.current) return;

          window.location.hash = destination.current;
          destination.current = '';
        }}
      >
        <DialogContent initialFocus={input}>
          <DialogHeader title="Поиск по дизайн-системе" />
          <DialogBody>
            <Input
              ref={input}
              role="combobox"
              aria-controls="matches"
              aria-expanded
              aria-activedescendant={results.length > 0 ? `match-${index}` : undefined}
              aria-label="Поиск"
              placeholder="Кнопка, Button, --primary…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setIndex(0);
              }}
              onKeyDown={(event) => {
                const result = results[index];
                if (!result) return;
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  setIndex((index + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
                }
                if (event.key !== 'Enter') {
                  return;
                }

                destination.current = result.id;
                setOpen(false);
              }}
            />

            <div role="listbox" aria-label="Результаты" id="matches" className="max-h-[55dvh] overflow-y-auto">
              {results.map(({ id, title, group }, index_) => (
                <button
                  type="button"
                  key={id}
                  id={`match-${index_}`}
                  role="option"
                  tabIndex={-1}
                  aria-selected={index === index_}
                  onClick={() => {
                    destination.current = id;
                    setOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-lg p-3 text-sm hover:bg-muted',
                    'aria-selected:bg-control-selected aria-selected:text-control-selected-foreground',
                  )}
                >
                  {title}
                  <small>{group}</small>
                </button>
              ))}
            </div>
            {results.length === 0 && <p role="status">Ничего не найдено</p>}
          </DialogBody>
        </DialogContent>
      </Dialog>
    </>
  );
}
