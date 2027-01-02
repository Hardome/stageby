import { Button } from '@shared/ui/button';
import { Drawer, DrawerClose, DrawerDescription, DrawerTitle, DrawerTrigger } from '@shared/ui/drawer';
import { DrawerContent } from '@shared/ui/drawer-content';

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Открыть панель</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Сведения об объекте</DrawerTitle>
        <DrawerDescription>Дом на Лесной</DrawerDescription>
        <DrawerClose render={<Button />}>Закрыть</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}
