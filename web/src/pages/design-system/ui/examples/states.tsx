import { useState } from 'react';

import { Button } from '@shared/ui/button';
import { DataRegion } from '@shared/ui/data-region';
import { Empty, EmptyTitle } from '@shared/ui/empty';
import { Skeleton } from '@shared/ui/skeleton';
import { toast } from '@shared/ui/toast';

export function States() {
  const [state, setState] = useState('Загрузка');

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        {['Загрузка', 'Нет данных', 'Ошибка', 'Готово', 'Обновление', 'В фоне'].map((item) => (
          <Button
            key={item}
            size="xs"
            variant={state === item ? 'selected' : 'outline'}
            aria-pressed={state === item}
            onClick={() => setState(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <DataRegion
        isLoading={state === 'Загрузка'}
        isRefreshing={state === 'Обновление'}
        isFetching={state === 'В фоне'}
        skeleton={
          <>
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-12" />
          </>
        }
      >
        {state === 'Ошибка' && (
          <div role="alert">
            Не удалось загрузить объекты.{' '}
            <Button
              variant="link"
              onClick={() => {
                setState('Готово');
                toast.add({ title: 'Данные загружены' });
              }}
            >
              Повторить
            </Button>
          </div>
        )}{' '}
        {state === 'Нет данных' && (
          <Empty>
            <EmptyTitle>Объектов пока нет</EmptyTitle>
          </Empty>
        )}{' '}
        {state !== 'Ошибка' && state !== 'Нет данных' && (
          <div className="rounded-(--radius-card) border p-4">Дом на Лесной · 72%</div>
        )}
      </DataRegion>
    </div>
  );
}
