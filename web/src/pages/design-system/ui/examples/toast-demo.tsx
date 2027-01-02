import { Button } from '@shared/ui/button';
import { toast } from '@shared/ui/toast';

export function ToastDemo() {
  return <Button onClick={() => toast.add({ title: 'Изменения сохранены' })}>Показать уведомление</Button>;
}
