import { useState } from 'react';

import { DatePicker } from '@shared/ui/date-picker';

export function DatePickerDemo() {
  const [date, setDate] = useState('');

  return (
    <div>
      <label htmlFor="demo-date">Дата сдачи</label>
      <DatePicker id="demo-date" value={date} onChange={setDate} />
    </div>
  );
}
