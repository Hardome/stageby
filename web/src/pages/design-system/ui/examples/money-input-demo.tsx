import { useState } from 'react';

import { MoneyInput } from '@shared/ui/money-input';

export function MoneyInputDemo() {
  const [value, setValue] = useState('125000');

  return <MoneyInput aria-label="Стоимость" value={value} onValueChange={setValue} />;
}
