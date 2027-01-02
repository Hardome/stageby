import { Toggle } from '@shared/ui/toggle';

export function ToggleDemo() {
  return (
    <>
      {(['default', 'outline', 'ghost'] as const).map((variant) => (
        <Toggle key={variant} variant={variant}>
          {variant}
        </Toggle>
      ))}
      <Toggle defaultPressed>Выбрано</Toggle>
      <Toggle defaultPressed variant="outline">
        Выбрано с рамкой
      </Toggle>
      <Toggle defaultPressed disabled>
        Выбор заблокирован
      </Toggle>
      <Toggle defaultPressed size="sm">
        sm
      </Toggle>
      <Toggle size="lg">lg</Toggle>
      <Toggle disabled>Отключён</Toggle>
    </>
  );
}
