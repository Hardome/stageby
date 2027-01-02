import { components, previews } from './catalog';
import { scaleKeywords } from './scales';
import { sections } from './sections';

export const links = [
  { id: 'overview', title: 'Обзор', group: 'Начало', keywords: 'Stageby' },
  ...sections.map(([id, title, keywords]) => ({
    id,
    title,
    keywords: [keywords, scaleKeywords[id]].join(' '),
    group: 'Основы',
  })),
  ...components.map((item) => ({
    id: item.modules[0] ?? item.name,
    title: item.title,
    keywords: `${item.name} ${item.description} ${item.name === 'DatePicker' ? 'DatePickerInput' : ''}`,
    group: item.group,
  })),
  ...previews.map(({ id, title }) => ({ id, title, group: 'Примеры экранов', keywords: 'Примеры UI' })),
];

export const groups = Object.groupBy(links, (item) => item.group);
