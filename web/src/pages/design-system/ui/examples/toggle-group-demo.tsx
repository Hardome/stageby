import { ToggleGroup, ToggleGroupItem } from '@shared/ui/toggle-group';

export function ToggleGroupDemo() {
  return (
    <ToggleGroup defaultValue={['list']} variant="outline">
      <ToggleGroupItem value="list">Список</ToggleGroupItem>
      <ToggleGroupItem value="cards">Карточки</ToggleGroupItem>
    </ToggleGroup>
  );
}
