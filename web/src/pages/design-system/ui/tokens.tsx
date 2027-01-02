import { useEffect, useState } from 'react';

import type { Token } from '../lib/read-tokens';
import { Copy } from './copy';

function role(key: string) {
  if (key.startsWith('--chart')) return 'Графики';
  if (key.startsWith('--sidebar')) return 'Боковая панель';
  if (key.startsWith('--control')) return 'Элементы управления';
  if (key.includes('foreground') || key.endsWith('text')) return 'Текст и значки';
  if (key.includes('border')) return 'Контур';
  if (key.includes('success')) return 'Успех';
  if (key.includes('destructive')) return 'Ошибка';
  if (/warning|caution/.test(key)) return 'Предупреждение';
  if (key.includes('primary')) return 'Основное действие';
  if (key.includes('ring')) return 'Фокус';

  return key.includes('skeleton') ? 'Загрузка' : 'Поверхность';
}

interface TokensProperties {
  items: Token[];
}

export function Tokens({ items }: Readonly<TokensProperties>) {
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const root = document.documentElement;
    function update() {
      const css = getComputedStyle(root);
      setValues(
        Object.fromEntries(items.map(({ name, fallback }) => [name, css.getPropertyValue(name).trim() || fallback])),
      );
    }
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {items.map(({ name, utility, group, fallback, colors }) => {
        const value = values[name] ?? fallback;
        const variable = fallback || `var(${name})`;
        return (
          <article
            key={name}
            id={`${name.slice(2)}-token`}
            className="grid min-w-0 scroll-mt-24 content-start gap-2 rounded-(--radius-card) border bg-card p-3"
          >
            {group === 'colors' && (
              <>
                {colors && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {(['light', 'dark'] as const).map((theme) => (
                      <div key={theme} className="min-w-0 wrap-anywhere">
                        <div className="mb-1 h-16 rounded-lg border" style={{ backgroundColor: colors[theme].hex }} />
                        <strong>{theme === 'light' ? 'Светлая' : 'Тёмная'}</strong>
                        <div>{colors[theme].hex || 'Нет значения'}</div>
                        <span className="text-muted-foreground">{colors[theme].path}</span>
                      </div>
                    ))}
                  </div>
                )}
                <span className="text-xs text-muted-foreground">{role(name)}</span>
                {colors &&
                  items.some(
                    (other) =>
                      other.name !== name &&
                      other.colors?.light.hex === colors.light.hex &&
                      other.colors.dark.hex === colors.dark.hex,
                  ) && (
                    <details className="text-xs wrap-anywhere">
                      <summary className="cursor-pointer">Совпадают в обеих темах</summary>
                      {items
                        .filter(
                          (other) =>
                            other.name !== name &&
                            other.colors?.light.hex === colors.light.hex &&
                            other.colors.dark.hex === colors.dark.hex,
                        )
                        .map((other) => other.name)
                        .join(', ')}
                    </details>
                  )}
              </>
            )}
            {group === 'radius' && (
              <div className="h-16 border-2 border-primary bg-secondary" style={{ borderRadius: variable }} />
            )}
            {group === 'shadows' && utility && (
              <div className="m-4 h-14 rounded-lg bg-card" style={{ boxShadow: variable }} />
            )}
            {group === 'type' && (
              <span
                className="text-xl"
                style={name.startsWith('--font') ? { fontFamily: variable } : { letterSpacing: variable }}
              >
                Аа Бб 0123
              </span>
            )}
            <strong>
              <Copy value={name} />
            </strong>
            <div className="text-muted-foreground">
              <Copy value={value} />
            </div>
            {utility && (
              <div className="text-primary-text">
                <Copy value={utility} />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
