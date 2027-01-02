import { exampleCode } from '../lib/example-code';
import { Copy } from './copy';

export function Source({ name }: Readonly<{ name: string }>) {
  const code = exampleCode(name);

  return (
    <details className="border-t p-4 text-sm">
      <summary className="cursor-pointer font-semibold">Код JSX</summary>
      <div className="my-3">
        <Copy label="Скопировать код" value={code} />
      </div>
      <pre className="overflow-auto rounded-lg bg-background p-3 text-xs">
        <code>{code}</code>
      </pre>
    </details>
  );
}
