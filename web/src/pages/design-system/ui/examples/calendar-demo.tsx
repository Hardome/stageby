import { useState } from 'react';

import { Calendar } from '@shared/ui/calendar';

export function CalendarDemo() {
  const [day, setDay] = useState<Date>();

  return <Calendar mode="single" selected={day} onSelect={setDay} />;
}
