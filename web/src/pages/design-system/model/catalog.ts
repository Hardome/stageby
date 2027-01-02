import { ProjectForm } from '../ui/examples/project-form';
import { Projects } from '../ui/examples/projects';
import { Stage } from '../ui/examples/stage';
import { States } from '../ui/examples/states';
import { controls } from './controls';
import { display } from './display';
import { feedback } from './feedback';

export const components = [...controls, ...display, ...feedback];

export const previews = [
  { id: 'projects', title: 'Объекты строительства', Demo: Projects },
  { id: 'project-form', title: 'Создание объекта', Demo: ProjectForm },
  { id: 'stage', title: 'Приёмка этапа', Demo: Stage },
  { id: 'states', title: 'Состояния интерфейса', Demo: States },
];
