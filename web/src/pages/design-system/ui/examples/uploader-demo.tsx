import { useState } from 'react';

import type { UploadItemModel } from '@shared/ui/upload-item';
import { Uploader } from '@shared/ui/uploader';

export function UploaderDemo() {
  const [items, setItems] = useState<UploadItemModel[]>([
    { id: '1', file: { name: 'Смета.pdf' }, status: 'failed', error: 'Повторите загрузку' },
    { id: '2', file: { name: 'Проект.pdf' }, status: 'uploading' },
  ]);
  const [error, setError] = useState('');

  return (
    <Uploader
      label="Документы"
      items={items}
      multiple
      error={error}
      onReject={setError}
      onSelect={(files) => {
        setError('');
        setItems([...items, ...files.map((file) => ({ id: crypto.randomUUID(), file, status: 'uploaded' as const }))]);
      }}
      onRemove={(id) => setItems(items.filter((item) => item.id !== id))}
      onRetry={(failed) =>
        setItems(items.map((item) => (item === failed ? { ...item, status: 'uploaded', error: undefined } : item)))
      }
    />
  );
}
