import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@shared/ui/alert-dialog';
import { Button } from '@shared/ui/button';
import { toast } from '@shared/ui/toast';

export function AlertDialogDemo() {
  return (
    <>
      {(['default', 'sm'] as const).map((size) => (
        <AlertDialog key={size}>
          <AlertDialogTrigger render={<Button variant="destructive" />}>Удалить · {size}</AlertDialogTrigger>
          <AlertDialogContent size={size}>
            <AlertDialogTitle>Удалить запись?</AlertDialogTitle>
            <AlertDialogDescription>Это демонстрация удаления.</AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel>Отмена</AlertDialogCancel>
              <AlertDialogCancel variant="destructive" onClick={() => toast.add({ title: 'Запись удалена' })}>
                Удалить
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </>
  );
}
