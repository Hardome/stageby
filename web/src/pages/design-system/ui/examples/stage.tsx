import { useState } from 'react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@shared/ui/alert-dialog';
import { Badge } from '@shared/ui/badge';
import { Button } from '@shared/ui/button';
import { Checkbox } from '@shared/ui/checkbox';

export function Stage() {
  const [done, setDone] = useState<string[]>(['Грунтовка']);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <strong>Отделка стен</strong>
        <Badge variant={accepted ? 'success' : 'caution'}>{accepted ? 'Принято' : 'В работе'}</Badge>
      </div>
      <p>Анна Миронова · до 12 апреля · 86 000 ₽</p>
      {['Грунтовка', 'Шпаклёвка', 'Покраска'].map((name) => (
        <label htmlFor={name} key={name} className="flex items-center gap-2">
          <Checkbox
            id={name}
            disabled={accepted}
            checked={done.includes(name)}
            onCheckedChange={(checked) => setDone(checked ? [...done, name] : done.filter((item) => item !== name))}
          />
          {name}
        </label>
      ))}
      {accepted ? (
        <Button variant="outline" onClick={() => setAccepted(false)}>
          Вернуть в работу
        </Button>
      ) : (
        <AlertDialog>
          <AlertDialogTrigger render={<Button disabled={done.length !== 3} />}>
            Принять этап ({done.length}/3)
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>Принять отделку?</AlertDialogTitle>
            <AlertDialogDescription>Все пункты отмечены как выполненные.</AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel>Отмена</AlertDialogCancel>
              <AlertDialogAction onClick={() => setAccepted(true)}>Принять</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
}
