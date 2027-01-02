import { Field, FieldError, FieldLabel } from '@shared/ui/field';
import { Input } from '@shared/ui/input';

export function FieldDemo() {
  return (
    <Field data-invalid>
      <FieldLabel htmlFor="demo-phone">Телефон</FieldLabel>
      <Input id="demo-phone" aria-invalid aria-describedby="phone-error" />
      <FieldError id="phone-error">Введите номер телефона</FieldError>
    </Field>
  );
}
