import { useEffect, useMemo, useState } from 'react';

import { cn } from 'cn';
import { LayersIcon, MenuIcon, MonitorIcon, MoonIcon, SunIcon } from 'lucide-react';

import { useTheme } from '@shared/context';
import { Button } from '@shared/ui/button';
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from '@shared/ui/drawer';

import { readTokens } from './lib/read-tokens';
import { components, previews } from './model/catalog';
import { sections } from './model/sections';
import { Contents } from './ui/contents';
import { Contrast } from './ui/contrast';
import { Copy } from './ui/copy';
import { Scale } from './ui/scale';
import { Search } from './ui/search';
import { Source } from './ui/source';
import { Tokens } from './ui/tokens';

interface DesignSystemPageProperties {
  tokens: string;
  styles: string;
}

export function DesignSystemPage({ tokens, styles }: Readonly<DesignSystemPageProperties>) {
  const { theme, setTheme } = useTheme();
  const items = useMemo(() => readTokens(tokens, styles), [tokens, styles]);
  const byGroup = useMemo(() => Object.groupBy(items, (item) => item.group), [items]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('overview');

  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>('[data-catalog-section]');
    let observer: IntersectionObserver;

    function observeSections() {
      observer?.disconnect();
      const bottom = Math.max(0, window.innerHeight - 121);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id);
          }
        },
        { rootMargin: `-119px 0px -${bottom}px 0px` },
      );

      for (const block of blocks) observer.observe(block);
    }

    observeSections();
    const resize = new ResizeObserver(observeSections);
    resize.observe(document.documentElement);

    const hash = window.location.hash.slice(1);
    if (hash) document.querySelector(`#${CSS.escape(hash)}`)?.scrollIntoView();

    return () => {
      observer.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b bg-card">
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-2 px-3 sm:gap-5 sm:px-6">
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger
              render={<Button className="lg:hidden" size="icon-sm" variant="ghost" aria-label="Содержание" />}
            >
              <MenuIcon />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerTitle>Содержание</DrawerTitle>
              <div className="max-h-[65dvh] overflow-auto">
                <Contents active={active} close={() => setOpen(false)} />
              </div>
            </DrawerContent>
          </Drawer>
          <a className="mr-auto hidden items-center gap-2 font-bold sm:flex" href="#overview">
            <LayersIcon className="text-primary-text" />
            Stageby <span className="rounded-md bg-secondary px-2 py-1 text-xs">DEV</span>
          </a>
          <Search tokens={items} />
          <div className="flex gap-1">
            {(
              [
                ['light', 'Светлая', SunIcon],
                ['dark', 'Тёмная', MoonIcon],
                ['system', 'Системная', MonitorIcon],
              ] as const
            ).map(([key, title, Icon]) => (
              <Button
                key={key}
                variant={key === theme ? 'selected' : 'ghost'}
                size="icon-xs"
                aria-pressed={key === theme}
                aria-label={title}
                title={title}
                onClick={() => setTheme(key)}
              >
                <Icon />
              </Button>
            ))}
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-screen-2xl gap-8 px-4 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] overflow-y-auto pt-6 pr-3 lg:block">
          <Contents active={active} />
        </aside>
        <main className="grid min-w-0 grid-cols-1 gap-12 pt-6 pb-32">
          <section
            id="overview"
            data-catalog-section
            className={cn(
              'scroll-mt-24 rounded-(--radius-card) bg-surface-inverse',
              'p-6 text-surface-inverse-foreground sm:p-8',
            )}
          >
            <p className="mb-3 text-xs font-bold tracking-widest uppercase">Stageby / Web</p>
            <h1 className="text-3xl font-bold sm:text-4xl">Дизайн-система</h1>
            <p className="mt-3 max-w-xl text-sm text-surface-inverse-muted">
              Выбирайте цвета по назначению, проверяйте состояния компонентов и собирайте интерфейс из готовых примеров.
            </p>
            <div className="mt-6 flex flex-wrap gap-6">
              {[
                ['colors', items.length, 'Токены'],
                ['button', components.flatMap((item) => item.modules).length, 'Компоненты'],
                ['projects', previews.length, 'Экраны'],
              ].map(([id, count, title]) => (
                <a key={id} href={`#${id}`} className="grid gap-1 text-sm hover:underline">
                  <strong className="text-2xl text-primary-text">{count}</strong>
                  {title}
                </a>
              ))}
            </div>
          </section>
          {sections.map(([id, title, description]) => (
            <section key={id} id={id} data-catalog-section className="grid scroll-mt-24 gap-4">
              <div>
                <h2 className="text-2xl font-bold">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </div>
              <Scale id={id} />
              {id === 'colors' && <Contrast css={tokens} />}
              {byGroup[id] && <Tokens items={byGroup[id]} />}
            </section>
          ))}
          {components.map(({ modules, title, name, description, Demo, group }) => (
            <section key={name} id={modules[0]} data-catalog-section className="min-w-0 scroll-mt-24">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{group}</p>
              <h2 className="my-2 text-2xl font-bold">
                {title} <span className="text-base text-muted-foreground">{name}</span>
              </h2>
              <p className="mb-3 text-sm">{description}</p>
              <div className="rounded-(--radius-card) border bg-card">
                <div className="flex flex-wrap items-center gap-3 p-4 sm:p-6">
                  <Demo />
                </div>
                <div className="flex flex-wrap gap-3 p-4 text-muted-foreground">
                  {modules.map((key) => (
                    <Copy key={key} value={`@shared/ui/${key}`} />
                  ))}
                </div>
                <Source name={Demo.name} />
              </div>
            </section>
          ))}
          {previews.map(({ id, title, Demo }) => (
            <section id={id} key={id} data-catalog-section className="min-w-0 scroll-mt-24">
              <h2 className="mb-4 text-2xl font-bold">{title}</h2>
              <div className="rounded-(--radius-card) border bg-card">
                <div className="p-4 sm:p-6">
                  <Demo />
                </div>
                <Source name={Demo.name} />
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
