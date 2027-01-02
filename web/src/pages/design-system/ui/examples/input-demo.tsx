import { Input } from '@shared/ui/input';

export function InputDemo() {
  return (
    <>
      <Input aria-label="Адрес" placeholder="Адрес" />
      <div className="w-full">
        <label htmlFor="example-address">Адрес объекта</label>
        <Input id="example-address" aria-invalid aria-describedby="example-address-error" defaultValue="Лесная" />
        <p id="example-address-error" className="text-sm text-destructive-text">
          Укажите номер дома
        </p>
      </div>
      <Input disabled aria-label="Недоступно" placeholder="Недоступно" />
    </>
  );
}
