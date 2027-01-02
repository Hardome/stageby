import { AlertDemo } from '../ui/examples/alert-demo';
import { EmptyDemo } from '../ui/examples/empty-demo';
import { NotFoundDemo } from '../ui/examples/not-found-demo';
import { SkeletonDemo } from '../ui/examples/skeleton-demo';
import { SpinnerDemo } from '../ui/examples/spinner-demo';
import { States } from '../ui/examples/states';
import { ToastDemo } from '../ui/examples/toast-demo';
import { UploaderDemo } from '../ui/examples/uploader-demo';

export const feedback = [
  {
    modules: ['alert'],
    title: 'Сообщения',
    description: 'Показывают важную информацию в контексте страницы.',
    group: 'Обратная связь',
    name: 'Alert',
    Demo: AlertDemo,
  },
  {
    modules: ['toast'],
    title: 'Уведомления',
    description: 'Краткая обратная связь после действия.',
    group: 'Обратная связь',
    name: 'Toast',
    Demo: ToastDemo,
  },
  {
    modules: ['spinner'],
    title: 'Индикатор',
    description: 'Для короткого ожидания.',
    group: 'Обратная связь',
    name: 'Spinner',
    Demo: SpinnerDemo,
  },
  {
    modules: ['skeleton'],
    title: 'Скелетон',
    description: 'Повторяет контуры загружаемого содержимого.',
    group: 'Обратная связь',
    name: 'Skeleton',
    Demo: SkeletonDemo,
  },
  {
    modules: ['data-region'],
    title: 'Загрузка данных',
    description: 'Переключайте состояния загрузки и обновления.',
    group: 'Обратная связь',
    name: 'DataRegion',
    Demo: States,
  },
  {
    modules: ['empty'],
    title: 'Пустое состояние',
    description: 'Объясняет отсутствие записей.',
    group: 'Обратная связь',
    name: 'Empty',
    Demo: EmptyDemo,
  },
  {
    modules: ['not-found'],
    title: 'Страница не найдена',
    description: 'Общая заглушка недоступного ресурса.',
    group: 'Обратная связь',
    name: 'NotFound',
    Demo: NotFoundDemo,
  },
  {
    modules: ['uploader', 'upload-item'],
    title: 'Загрузка файлов',
    description: 'Выберите файлы для локального просмотра списка.',
    group: 'Файлы',
    name: 'Uploader · UploadItem',
    Demo: UploaderDemo,
  },
];
