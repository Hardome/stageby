import { ButtonDemo } from '../ui/examples/button-demo';
import { CalendarDemo } from '../ui/examples/calendar-demo';
import { CheckboxDemo } from '../ui/examples/checkbox-demo';
import { ComboboxDemo } from '../ui/examples/combobox-demo';
import { DatePickerDemo } from '../ui/examples/date-picker-demo';
import { FieldDemo } from '../ui/examples/field-demo';
import { InputDemo } from '../ui/examples/input-demo';
import { InputGroupDemo } from '../ui/examples/input-group-demo';
import { LabelDemo } from '../ui/examples/label-demo';
import { MoneyInputDemo } from '../ui/examples/money-input-demo';
import { SelectDemo } from '../ui/examples/select-demo';
import { TextareaDemo } from '../ui/examples/textarea-demo';
import { ToggleDemo } from '../ui/examples/toggle-demo';
import { ToggleGroupDemo } from '../ui/examples/toggle-group-demo';

export const controls = [
  {
    modules: ['button'],
    title: 'Кнопки',
    description: 'Выберите одно главное действие на поверхности.',
    group: 'Действия',
    name: 'Button',
    Demo: ButtonDemo,
  },
  {
    modules: ['toggle'],
    title: 'Переключатели',
    description: 'Повторное нажатие снимает выбор.',
    group: 'Действия',
    name: 'Toggle',
    Demo: ToggleDemo,
  },
  {
    modules: ['toggle-group'],
    title: 'Группа переключателей',
    description: 'Объединяйте связанные варианты.',
    group: 'Действия',
    name: 'ToggleGroup',
    Demo: ToggleGroupDemo,
  },
  {
    modules: ['input'],
    title: 'Текстовое поле',
    description: 'Для коротких однострочных значений.',
    group: 'Формы',
    name: 'Input',
    Demo: InputDemo,
  },
  {
    modules: ['textarea'],
    title: 'Многострочный ввод',
    description: 'Для описания работ и комментариев.',
    group: 'Формы',
    name: 'Textarea',
    Demo: TextareaDemo,
  },
  {
    modules: ['field'],
    title: 'Поле формы',
    description: 'Свяжите подпись, описание и ошибку с полем.',
    group: 'Формы',
    name: 'Field',
    Demo: FieldDemo,
  },
  {
    modules: ['label'],
    title: 'Подпись',
    description: 'Нажатие на подпись переводит фокус в поле.',
    group: 'Формы',
    name: 'Label',
    Demo: LabelDemo,
  },
  {
    modules: ['checkbox'],
    title: 'Флажок',
    description: 'Для независимых пунктов выбора.',
    group: 'Формы',
    name: 'Checkbox',
    Demo: CheckboxDemo,
  },
  {
    modules: ['input-group'],
    title: 'Группа ввода',
    description: 'Единицы измерения остаются рядом со значением.',
    group: 'Формы',
    name: 'InputGroup',
    Demo: InputGroupDemo,
  },
  {
    modules: ['money-input'],
    title: 'Денежное поле',
    description: 'Разделяет разряды суммы.',
    group: 'Формы',
    name: 'MoneyInput',
    Demo: MoneyInputDemo,
  },
  {
    modules: ['select'],
    title: 'Список',
    description: 'Для короткого набора вариантов.',
    group: 'Выбор значений',
    name: 'Select',
    Demo: SelectDemo,
  },
  {
    modules: ['combobox'],
    title: 'Поиск по списку',
    description: 'Введите часть названия города.',
    group: 'Выбор значений',
    name: 'Combobox',
    Demo: ComboboxDemo,
  },
  {
    modules: ['calendar'],
    title: 'Календарь',
    description: 'Выбор дня на сетке месяца.',
    group: 'Выбор значений',
    name: 'Calendar',
    Demo: CalendarDemo,
  },
  {
    modules: ['date-picker'],
    title: 'Выбор даты',
    description: 'Календарь и ручной ввод даты в одном поле.',
    group: 'Выбор значений',
    name: 'DatePicker',
    Demo: DatePickerDemo,
  },
];
