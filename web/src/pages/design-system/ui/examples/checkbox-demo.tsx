import { Checkbox } from '@shared/ui/checkbox';

export function CheckboxDemo() {
  return (
    <>
      <label htmlFor="notify" className="flex items-center gap-2">
        <Checkbox id="notify" defaultChecked />
        Получать уведомления
      </label>
      <Checkbox aria-label="Частично" indeterminate />
      <Checkbox aria-label="Недоступно" disabled />
    </>
  );
}
