import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@shared/ui/select';

export function SelectDemo() {
  return (
    <>
      {(['default', 'sm'] as const).map((size) => (
        <Select key={size} defaultValue="Дом">
          <SelectTrigger size={size} aria-label="Тип">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Дом">Дом</SelectItem>
            <SelectItem value="Офис">Офис</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </>
  );
}
