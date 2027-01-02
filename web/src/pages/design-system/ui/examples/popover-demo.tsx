import { Button } from '@shared/ui/button';
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@shared/ui/popover';

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Что входит?</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Бюджет</PopoverTitle>Работы и материалы
      </PopoverContent>
    </Popover>
  );
}
