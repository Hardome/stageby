import { AccordionDemo } from '../ui/examples/accordion-demo';
import { AlertDialogDemo } from '../ui/examples/alert-dialog-demo';
import { AvatarDemo } from '../ui/examples/avatar-demo';
import { BadgeDemo } from '../ui/examples/badge-demo';
import { CardDemo } from '../ui/examples/card-demo';
import { DialogDemo } from '../ui/examples/dialog-demo';
import { DrawerDemo } from '../ui/examples/drawer-demo';
import { DropdownMenuDemo } from '../ui/examples/dropdown-menu-demo';
import { PopoverDemo } from '../ui/examples/popover-demo';
import { SeparatorDemo } from '../ui/examples/separator-demo';
import { TableDemo } from '../ui/examples/table-demo';
import { TabsDemo } from '../ui/examples/tabs-demo';

export const display = [
  {
    modules: ['badge'],
    title: 'Метки',
    description: 'Для статусов, предупреждений и коротких подписей.',
    group: 'Данные',
    name: 'Badge',
    Demo: BadgeDemo,
  },
  {
    modules: ['avatar'],
    title: 'Аватар',
    description: 'Используйте инициалы при отсутствии фото.',
    group: 'Данные',
    name: 'Avatar',
    Demo: AvatarDemo,
  },
  {
    modules: ['card'],
    title: 'Карточка',
    description: 'Группирует информацию об одном объекте.',
    group: 'Данные',
    name: 'Card',
    Demo: CardDemo,
  },
  {
    modules: ['separator'],
    title: 'Разделитель',
    description: 'Отделяет соседние группы.',
    group: 'Данные',
    name: 'Separator',
    Demo: SeparatorDemo,
  },
  {
    modules: ['table'],
    title: 'Таблица',
    description: 'Сравнение значений по колонкам.',
    group: 'Данные',
    name: 'Table',
    Demo: TableDemo,
  },
  {
    modules: ['tabs'],
    title: 'Вкладки',
    description: 'Переключают содержимое одного блока.',
    group: 'Навигация',
    name: 'Tabs',
    Demo: TabsDemo,
  },
  {
    modules: ['accordion'],
    title: 'Раскрывающийся блок',
    description: 'Для дополнительных сведений.',
    group: 'Навигация',
    name: 'Accordion',
    Demo: AccordionDemo,
  },
  {
    modules: ['dropdown-menu'],
    title: 'Меню действий',
    description: 'Для второстепенных действий.',
    group: 'Навигация',
    name: 'DropdownMenu',
    Demo: DropdownMenuDemo,
  },
  {
    modules: ['popover'],
    title: 'Всплывающая подсказка',
    description: 'Контекстные пояснения по запросу.',
    group: 'Окна и панели',
    name: 'Popover',
    Demo: PopoverDemo,
  },
  {
    modules: ['dialog'],
    title: 'Диалог',
    description: 'Для действия без перехода на другой экран.',
    group: 'Окна и панели',
    name: 'Dialog',
    Demo: DialogDemo,
  },
  {
    modules: ['alert-dialog'],
    title: 'Подтверждение',
    description: 'Запрашивайте подтверждение перед удалением.',
    group: 'Окна и панели',
    name: 'AlertDialog',
    Demo: AlertDialogDemo,
  },
  {
    modules: ['drawer', 'drawer-content'],
    title: 'Выдвижная панель',
    description: 'Для дополнительных действий на узком экране.',
    group: 'Окна и панели',
    name: 'Drawer · DrawerContent',
    Demo: DrawerDemo,
  },
];
