import { useState } from 'react';

import { Button } from '@shared/ui/button';
import { DatePicker } from '@shared/ui/date-picker';
import { Input } from '@shared/ui/input';
import { MoneyInput } from '@shared/ui/money-input';
import { toast } from '@shared/ui/toast';

import { createProjectSchema as contractSchema } from '@api/zod/createProjectSchema';

export function ProjectForm() {
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [state, setState] = useState('idle');

  const isInvalidDate = !contractSchema.shape.plannedStartDate.safeParse(date).success;
  const isInvalidAddress = !contractSchema.shape.address.safeParse(name.trim()).success;
  const isInvalid = state === 'invalid';

  return (
    <form
      className="grid max-w-lg gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (state === 'pending') return;

        if (isInvalidAddress || isInvalidDate || Number(amount) <= 0) {
          setState('invalid');
          return;
        }
        setState('pending');
        setTimeout(() => {
          setState('saved');
          toast.add({ title: 'Объект создан' });
        }, 700);
      }}
    >
      <label htmlFor="demo-name">
        Адрес объекта
        <Input
          id="demo-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-describedby={isInvalid ? 'demo-error' : undefined}
          aria-invalid={isInvalid && !name.trim()}
        />
      </label>
      <div>
        <label htmlFor="demo-start">Начало работ</label>
        <DatePicker
          id="demo-start"
          value={date}
          onChange={setDate}
          aria-invalid={isInvalid && isInvalidDate}
          aria-describedby={isInvalid ? 'demo-error' : undefined}
        />
      </div>
      <label htmlFor="demo-budget">
        Бюджет, ₽
        <MoneyInput
          id="demo-budget"
          value={amount}
          onValueChange={setAmount}
          aria-describedby={isInvalid ? 'demo-error' : undefined}
          aria-invalid={isInvalid && Number(amount) <= 0}
        />
      </label>
      {isInvalid && (
        <p id="demo-error" role="alert" className="text-destructive-text">
          Укажите адрес, полную дату и бюджет больше нуля.
        </p>
      )}
      <Button type="submit" disabled={state === 'pending'}>
        {state === 'pending' ? 'Сохранение…' : 'Создать объект'}
      </Button>
      {state === 'saved' && <p role="status">Объект создан в примере.</p>}
    </form>
  );
}
