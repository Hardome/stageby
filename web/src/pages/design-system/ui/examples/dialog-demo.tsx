import { Button } from '@shared/ui/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from '@shared/ui/dialog';

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Открыть диалог</DialogTrigger>
      <DialogContent>
        <DialogHeader title="Данные объекта" />
        <DialogBody>Дом на Лесной</DialogBody>
        <DialogFooter>
          <DialogClose render={<Button />}>Закрыть</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
