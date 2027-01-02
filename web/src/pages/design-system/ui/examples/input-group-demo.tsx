import { InputGroup, InputGroupAddon, InputGroupInput } from '@shared/ui/input-group';

export function InputGroupDemo() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Площадь" placeholder="Площадь" />
      <InputGroupAddon align="inline-end">м²</InputGroupAddon>
    </InputGroup>
  );
}
