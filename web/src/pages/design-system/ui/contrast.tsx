import { contrastRows } from '../lib/colors';

export function Contrast({ css }: Readonly<{ css: string }>) {
  return (
    <div className="min-w-0 overflow-auto rounded-(--radius-card) border bg-card p-3">
      <table className="w-full text-left text-sm tabular-nums">
        <caption className="pb-3 text-left font-bold">Контраст цветов · WCAG AA</caption>
        <thead>
          <tr>
            {['Фон / содержимое', 'Светлая', 'Тёмная', 'Минимум'].map((label) => (
              <th key={label} className="p-2">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {contrastRows(css).map(({ surface, content, light, dark, minimum, exception, passes }) => (
            <tr key={surface + content} className="border-t">
              <td className="p-2">
                {surface} / {content}
              </td>
              <td className="p-2">{light.toFixed(2)}</td>
              <td className="p-2">{dark.toFixed(2)}</td>
              <td className="p-2">
                {minimum}{' '}
                {exception
                  ? '· Исключение для основной кнопки и Badge'
                  : !passes && <strong className="text-destructive-text">· Ниже нормы</strong>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
