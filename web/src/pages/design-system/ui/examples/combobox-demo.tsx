import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@shared/ui/combobox';

export function ComboboxDemo() {
  return (
    <Combobox items={['Екатеринбург', 'Казань', 'Москва']}>
      <ComboboxInput aria-label="Выберите город" placeholder="Город" />
      <ComboboxContent>
        <ComboboxEmpty>Нет совпадений</ComboboxEmpty>
        <ComboboxList>
          {(city: string) => (
            <ComboboxItem key={city} value={city}>
              {city}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
