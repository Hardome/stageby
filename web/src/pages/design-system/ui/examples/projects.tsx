import { useState } from 'react';

import { Badge } from '@shared/ui/badge';
import { Checkbox } from '@shared/ui/checkbox';
import { Empty, EmptyTitle } from '@shared/ui/empty';
import { Input } from '@shared/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table';

export function Projects() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(false);
  const rows = [
    { name: 'Дом на Лесной', cost: '2 840 000 ₽', progress: 72 },
    { name: 'Квартира на Мира', cost: '950 000 ₽', progress: 100 },
    { name: 'Офис на Уральской', cost: '1 460 000 ₽', progress: 34 },
  ].filter((row) => (!active || row.progress < 100) && row.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Input
          className="w-full sm:w-64"
          aria-label="Поиск объектов"
          placeholder="Название объекта"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <label htmlFor="active-only" className="flex items-center gap-2">
          <Checkbox id="active-only" checked={active} onCheckedChange={setActive} />
          Только в работе
        </label>
      </div>
      {rows.length === 0 ? (
        <Empty>
          <EmptyTitle>Объекты не найдены</EmptyTitle>
        </Empty>
      ) : (
        <>
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  {['Объект', 'Бюджет', 'Готовность'].map((title) => (
                    <TableHead key={title}>{title}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.cost}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <progress className="accent-primary" value={row.progress} max={100} aria-label={row.name} />
                        {row.progress}%
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="grid gap-3 md:hidden">
            {rows.map((row) => (
              <div key={row.name} className="grid gap-2 rounded-(--radius-card) border p-4">
                <strong>{row.name}</strong>
                {row.cost}
                <Badge>{row.progress}%</Badge>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
