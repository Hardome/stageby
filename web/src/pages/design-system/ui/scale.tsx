import { cn } from 'cn';

import { icons } from '../model/icons';
import { borders, spacingSteps, textStyles } from '../model/scales';
import { Copy } from './copy';

export function Scale({ id }: Readonly<{ id: string }>) {
  switch (id) {
    case 'icons': {
      return (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-6">
          {Object.entries(icons).map(([name, Icon]) => (
            <div
              key={name}
              id={`icon-${name}`}
              className="flex scroll-mt-24 flex-col items-center gap-3 rounded-xl border bg-card p-3"
            >
              <Icon />
              <Copy value={name} />
            </div>
          ))}
        </div>
      );
    }
    case 'type': {
      return (
        <div className="grid gap-4 rounded-xl border bg-card p-5">
          {textStyles.map((style) => (
            <div key={style}>
              <div className={style}>Смета на отделку · 184 000 ₽</div>
              <Copy value={style} />
            </div>
          ))}
        </div>
      );
    }
    case 'spacing': {
      return (
        <div className="grid gap-3 rounded-xl border bg-card p-4">
          {spacingSteps.map((n) => (
            <div key={n} className="flex flex-wrap items-center gap-4">
              <span className="w-16 text-sm">{n * 4} px</span>
              <div className="h-4 rounded-sm bg-primary" style={{ width: `calc(var(--spacing) * ${n})` }} />
              <div className="flex flex-wrap gap-2">
                <Copy value={`gap-${n}`} />
                <Copy value={`p-${n}`} />
                <Copy value={`m-${n}`} />
              </div>
            </div>
          ))}
        </div>
      );
    }
    case 'sizes': {
      return (
        <div className="flex flex-wrap items-end gap-3">
          {[16, 20, 24, 32, 40, 48, 52].map((size) => (
            <div key={size} className="grid justify-items-center gap-2 text-xs">
              <div className="rounded-lg bg-control-selected" style={{ width: size, height: size }} />
              {size} px
            </div>
          ))}
        </div>
      );
    }
    case 'borders': {
      return (
        <div className="flex flex-wrap gap-4">
          {borders.map((item) => (
            <div key={item} className={cn('rounded-xl border bg-card p-4', item)}>
              <Copy value={item} />
            </div>
          ))}
        </div>
      );
    }
    case 'responsive': {
      return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {['sm · 640', 'md · 768', 'lg · 1024', 'xl · 1280', '2xl · 1536'].map((size) => (
            <div key={size} className="rounded-xl border bg-card p-4">
              {size} px
            </div>
          ))}
        </div>
      );
    }
    default: {
      return null;
    }
  }
}
