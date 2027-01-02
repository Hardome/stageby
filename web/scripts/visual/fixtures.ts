import type * as Api from '../../src/generated/api/types/index.ts';

// Все объекты вымышлены. Время связано с фиксированной датой в capture.mjs.
// cspell:ignore oleg
const now = '2026-06-18T08:00:00Z';
const timestamps = { createdAt: now, updatedAt: now };

export const manager: Api.User = {
  id: 1,
  login: 'ivan',
  fullName: 'Иван Волков',
  role: 'manager',
  phone: null,
  passwordResetRequestedAt: null,
  isActive: true,
  ...timestamps,
};

export const foreman: Api.User = { ...manager, id: 2, login: 'anton', fullName: 'Антон Соколов', role: 'foreman' };

const brief = { id: 2, fullName: foreman.fullName };
const author = { id: 1, fullName: manager.fullName };
const dates = { plannedStartDate: '2026-06-01', plannedEndDate: '2026-06-30' };

const amounts = {
  plannedWorkAmountMinor: 8000000n,
  actualWorkAmountMinor: 3000000n,
  plannedMaterialAmountMinor: 12000000n,
  actualMaterialAmountMinor: 9500000n,
  totalPlannedAmountMinor: 20000000n,
  totalActualAmountMinor: 12500000n,
};

const finances: Api.ProjectFinancialSummary = { ...amounts, isPlanComplete: true, variancePercent: null };

const project: Api.Project = {
  id: 1,
  version: 1,
  ownerName: 'Мария Орлова',
  address: 'Екатеринбург, ул. Сосновая, 15',
  coordinates: { latitude: 56.84, longitude: 60.61 },
  cadastralNumber: null,
  houseDesign: 'Север',
  contractLabel: 'С-102',
  notes: 'Въезд со стороны леса',
  isArchived: false,
  documentFileIds: [],
  status: 'in_progress',
  finances,
  ...dates,
  ...timestamps,
};

const materials: Api.MaterialIndicator = {
  color: 'yellow',
  invoiceCount: 1,
  paidInvoiceCount: 1,
  deliveredInvoiceCount: 0,
  openShortageCount: 0,
  isPartiallyPaid: false,
  isPartiallyDelivered: false,
};

const stage: Api.Stage = {
  id: 1,
  projectId: 1,
  projectOwnerName: project.ownerName,
  projectAddress: project.address,
  projectCoordinates: project.coordinates,
  projectIsArchived: false,
  projectDocumentFileIds: [],
  projectPlannedStartDate: dates.plannedStartDate,
  projectPlannedEndDate: dates.plannedEndDate,
  includedStageNumber: 1,
  includedStageCount: 1,
  type: 'foundation',
  title: 'Фундамент',
  position: 1,
  isIncluded: true,
  workSubtypes: [],
  assignee: { ...brief, isActive: true, phone: null },
  status: 'in_progress',
  ...dates,
  ...amounts,
  workBalanceAmountMinor: 5000000n,
  materialSummary: materials,
  actualStartDate: dates.plannedStartDate,
  actualEndDate: null,
  predecessorStageIds: [],
  notes: 'Проверить отметки перед заливкой',
  progressPercent: 50,
  latestAcceptance: null,
  version: 1,
  ...timestamps,
};

const checklist: Api.Checklist = {
  id: 1,
  stageId: 1,
  progressPercent: 50,
  warnings: [],
  version: 1,
  ...timestamps,
  items: ['Подготовить основание', 'Собрать опалубку'].map((title, i) => ({
    id: i + 1,
    title,
    position: i + 1,
    photoHint: 'Общий вид площадки',
    isCompleted: i === 0,
    requiresRework: false,
    photoCount: i === 0 ? 1 : 0,
    photosDeletedByRetention: false,
    reworkComment: null,
    completedAt: i === 0 ? now : null,
    completedBy: i === 0 ? brief : null,
  })),
};

const metric = (plan: bigint, actual: bigint) => ({
  plannedAmountMinor: plan,
  actualAmountMinor: actual,
  balanceAmountMinor: plan - actual,
  isPlanComplete: true,
});

function pageData<T>(...items: T[]) {
  return { items, total: items.length, offset: 0, limit: 20 };
}

// Все ссылки в ответах ведут на один и тот же проект, его этап и пользователей.
export const responses = {
  '/users': pageData(manager, foreman, { ...foreman, id: 3, login: 'oleg', fullName: 'Олег Лесков', isActive: false }),
  '/users/2': foreman,
  '/projects/1': project,
  '/projects/1/stages': { items: [stage] },
  '/projects/1/edit': { project, stages: [{ stage, checklist }] },
  '/stage-types': [
    {
      code: stage.type,
      title: stage.title,
      position: 1,
      checklistTemplateId: 1,
      checklistItems: checklist.items.map(({ id, title, position, photoHint }) => ({ id, title, position, photoHint })),
    },
  ],
  '/stages': pageData(stage),
  '/stages/1': stage,
  '/stages/1/checklist': checklist,
  '/stages/1/work-payments': [
    {
      id: 1,
      stageId: 1,
      paidAt: '2026-06-18',
      amountMinor: 3000000n,
      comment: 'Аванс',
      createdBy: author,
      recipient: brief,
      version: 1,
      ...timestamps,
    },
  ],
  '/stages/1/material-invoices': [
    {
      id: 1,
      stageId: 1,
      fileId: 1,
      supplierName: 'Урал Бетон',
      amountMinor: 9500000n,
      paidAmountMinor: 9500000n,
      paidDate: '2026-06-18',
      paidAt: now,
      paidBy: author,
      deliveredAt: null,
      deliveredBy: null,
      shortages: [],
      version: 1,
      ...timestamps,
    },
  ],
  '/checklist/items/1/photos': [{ id: 1, itemId: 1, fileId: 1, position: 1, uploadedBy: brief, uploadedAt: now }],
  '/dashboard/summary': {
    through: '2026-06-18',
    activeProjectCount: 1,
    works: metric(8000000n, 3000000n),
    materials: metric(12000000n, 9500000n),
    total: metric(20000000n, 12500000n),
  },
  '/dashboard/projects': pageData({
    projectId: 1,
    ownerName: project.ownerName,
    address: project.address,
    status: project.status,
    finances,
    selectedStage: {
      stageId: 1,
      position: 1,
      stageCount: 1,
      title: stage.title,
      ...dates,
      assignee: brief,
      status: stage.status,
      progressPercent: 50,
      materials,
      finances: { ...finances, workBalanceAmountMinor: 5000000n },
    },
  }),
};
