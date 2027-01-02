// Подписи отделены от имён файлов, чтобы переименование экрана не теряло замечания.
const pages = {
  Приложение: {
    dashboard: 'Дашборд',
    login: 'Вход',
    'login-invalid': 'Вход с ошибкой',
    reset: 'Восстановление пароля',
    users: 'Пользователи',
    'users-new': 'Новый пользователь',
    'users-edit': 'Изменение пользователя',
    'users-password': 'Смена пароля',
    project: 'Карточка объекта',
    'project-new': 'Создание объекта',
    'project-edit': 'Редактирование объекта',
    'project-selection': 'Выбор этапов',
    'project-stage': 'Заполнение этапа',
    'my-stages': 'Мои этапы',
    'manager-checklist': 'Руководитель · Чек-лист',
    'manager-materials': 'Руководитель · Материалы',
    'manager-work': 'Руководитель · Оплата работ',
    'manager-photos': 'Руководитель · Фото',
    'foreman-checklist': 'Мастер · Чек-лист',
    'foreman-materials': 'Мастер · Материалы',
    'foreman-work': 'Мастер · Оплата работ',
    'foreman-photos': 'Мастер · Фото',
    'not-found': 'Страница 404',
    'overlay-dialog': 'Открытый диалог',
    'overlay-select': 'Открытый список',
  },
  'Дизайн-система': {
    catalog: 'Обзор',
    'catalog-accordion': 'Accordion',
    'catalog-alert-dialog': 'Alert dialog',
    'catalog-alert': 'Alert',
    'catalog-avatar': 'Avatar',
    'catalog-badge': 'Badge',
    'catalog-borders': 'Borders',
    'catalog-button': 'Button',
    'catalog-calendar': 'Calendar',
    'catalog-card': 'Card',
    'catalog-checkbox': 'Checkbox',
    'catalog-colors': 'Colors',
    'catalog-combobox': 'Combobox',
    'catalog-data-region': 'Data region',
    'catalog-date-picker': 'Date picker',
    'catalog-dialog': 'Dialog',
    'catalog-drawer': 'Drawer',
    'catalog-dropdown-menu': 'Dropdown menu',
    'catalog-empty': 'Empty',
    'catalog-field': 'Field',
    'catalog-icons': 'Icons',
    'catalog-input-group': 'Input group',
    'catalog-input': 'Input',
    'catalog-label': 'Label',
    'catalog-money-input': 'Money input',
    'catalog-not-found': 'Not found',
    'catalog-popover': 'Popover',
    'catalog-project-form': 'Project form',
    'catalog-projects': 'Projects',
    'catalog-radius': 'Radius',
    'catalog-responsive': 'Responsive',
    'catalog-select': 'Select',
    'catalog-separator': 'Separator',
    'catalog-shadows': 'Shadows',
    'catalog-sizes': 'Sizes',
    'catalog-skeleton': 'Skeleton',
    'catalog-spacing': 'Spacing',
    'catalog-spinner': 'Spinner',
    'catalog-stage': 'Stage',
    'catalog-states': 'States',
    'catalog-table': 'Table',
    'catalog-tabs': 'Tabs',
    'catalog-textarea': 'Textarea',
    'catalog-toast': 'Toast',
    'catalog-toggle-group': 'Toggle group',
    'catalog-toggle': 'Toggle',
    'catalog-type': 'Type',
    'catalog-uploader': 'Uploader',
  },
};

const el = (id) => document.getElementById(id);
const screenPicker = el('screen');
const stage = el('stage');
const range = el('range');
const viewport = el('viewport');

for (const [group, items] of Object.entries(pages)) {
  const section = document.createElement('optgroup');
  section.label = group;

  for (const [id, title] of Object.entries(items)) section.append(new Option(title, id));

  screenPicker.append(section);
}

let currentMode = 'pair',
  actual = false;

// Режимы используют одну систему координат даже у снимков разной высоты.
function adjust() {
  stage.style.setProperty('--cut', `${range.value}%`);
  stage.style.setProperty('--alpha', range.value / 100);
  el('value').value = `${range.value}%`;
}

function layout() {
  stage.className = (currentMode === 'pair' ? '' : 'single ') + currentMode + (actual ? ' actual' : '');

  const controls = currentMode === 'wipe' || currentMode === 'fade';
  el('slider').hidden = !controls;
  el('label').textContent = currentMode === 'wipe' ? 'Граница' : 'Видимость «после»';

  for (const button of document.querySelectorAll('[data-mode]'))
    button.setAttribute('aria-pressed', String(button.dataset.mode === currentMode));

  el('zoom').setAttribute('aria-pressed', actual);
  adjust();
}

range.oninput = adjust;

for (const btn of document.querySelectorAll('[data-mode]'))
  btn.onclick = () => {
    const y = viewport.scrollTop / el('before').clientWidth;

    currentMode = btn.dataset.mode;
    range.value = 50;
    layout();
    viewport.scrollTop = y * el('before').clientWidth;
  };

el('zoom').onclick = () => {
  const y = viewport.scrollTop / el('before').clientWidth;

  actual = !actual;
  layout();
  viewport.scrollTop = y * el('before').clientWidth;
};

function move(e) {
  if (currentMode !== 'wipe') return;

  const box = stage.getBoundingClientRect();

  range.value = Math.round(((e.clientX - box.left) * 100) / box.width);
  adjust();
}

stage.onpointerdown = (e) => {
  if (currentMode === 'wipe') {
    stage.setPointerCapture(e.pointerId);
    move(e);
  }
};

stage.onpointermove = (e) => {
  if (stage.hasPointerCapture(e.pointerId)) move(e);
};

const live = location.origin === 'http://127.0.0.1:41876';
const initial = JSON.parse(el('initial').textContent);
const storageKey = `stageby-review-${initial.base}-${initial.startedAt}-${initial.round}`;

// При одновременном редактировании сервер сравнивает ревизию JSON и отклоняет устаревшие правки.
let revision;
let seq = 0;
let saved = 0;
let timer;
let saving = false;

const notes = {};
const previous = {};
let activeFile = '';

const pagesList = [...screenPicker.options];

for (const option of pagesList) option.dataset.label = option.text;

function keyFor(id) {
  return `${el('theme').value}/${el('width').value}/${id}.png`;
}

function matchesFilter(filter, key, mark, entry) {
  switch (filter) {
    case 'all':
      return true;
    case 'reviewed':
      return Boolean(previous[key]);
    case 'comments':
      return Boolean(entry?.comment?.trim());
    default:
      return filter === mark;
  }
}

function markFor(entry) {
  if (entry?.decision === 'pending' && entry.comment.trim()) return 'fix';

  return entry?.decision || 'pending';
}

// Фильтруем по конкретной теме и ширине. Страница может измениться только на телефоне.
function refreshList() {
  const filter = el('filter').value;
  let count = 0;

  for (const option of pagesList) {
    const key = keyFor(option.value);
    const entry = notes[key];
    const mark = markFor(entry);

    option.text = (mark === 'fix' ? '✎ ' : mark === 'ok' ? '✓ ' : entry ? '• ' : '') + option.dataset.label;

    const visible = !!data[key] && matchesFilter(filter, key, mark, entry);
    option.hidden = !visible;
    option.disabled = !visible;

    if (visible) count++;
  }

  for (const group of screenPicker.children) group.hidden = ![...group.children].some((option) => !option.hidden);

  const reviewed = Object.values(notes).filter((x) => markFor(x) !== 'pending').length;
  const fixes = Object.values(notes).filter((x) => markFor(x) === 'fix').length;
  el('progress').textContent = `Проверено ${reviewed} / ${Object.keys(data).length} · Исправить ${fixes}`;

  return count;
}

function showReview() {
  activeFile = keyFor(screenPicker.value);
  const entry = notes[activeFile];

  el('ok').checked = entry?.decision === 'ok';
  el('fix').checked = entry?.decision === 'fix';
  el('comment').value = entry?.comment || '';

  const old = previous[activeFile];
  el('last').textContent = old ? `Прошлое замечание · ${old}` : '';
  el('last').hidden = !old;

  refreshList();
}

function updateReview() {
  const decision = el('ok').checked ? 'ok' : el('fix').checked ? 'fix' : 'pending';
  const comment = el('comment').value;

  if (decision === 'pending' && !comment.trim()) delete notes[activeFile];
  else notes[activeFile] = { decision, comment, screen: screenPicker.selectedOptions[0].dataset.label };

  seq++;
  if (live) {
    el('status').textContent = 'Сохранение…';
    clearTimeout(timer);
    timer = setTimeout(save, 250);
  } else {
    try {
      localStorage.setItem(storageKey, JSON.stringify(notes));
      el('status').textContent = 'Черновик в браузере. Запустите Сравнение.cmd и нажмите «Сохранить».';
    } catch {
      el('status').textContent = 'Запустите Сравнение.cmd для записи.';
    }
  }

  if (!refreshList() || screenPicker.selectedOptions[0].hidden) {
    el('filter').value = 'all';
    refreshList();
  }

  updateNumber();
}

for (const id of ['ok', 'fix'])
  el(id).onchange = () => {
    if (el(id).checked) el(id === 'ok' ? 'fix' : 'ok').checked = false;
    updateReview();
  };

el('comment').oninput = updateReview;

function updateNumber() {
  const shown = pagesList.filter((o) => !o.hidden);
  el('number').value = `${shown.indexOf(screenPicker.selectedOptions[0]) + 1} / ${shown.length}`;
}

// Если пользователь продолжил печатать во время записи, отправляем новую версию после ответа.
async function save() {
  if (!live) {
    const draft = encodeURIComponent(
      JSON.stringify({ startedAt: initial.startedAt, round: initial.round, base: initial.base, notes }),
    );

    // cspell:ignore noopener
    window.open(`http://127.0.0.1:41876/#draft=${draft}`, '_blank', 'noopener');
    el('status').textContent = 'Если страница недоступна, запустите Сравнение.cmd';
    return;
  }

  if (saving || !revision) return;

  saving = true;

  // Ввод во время запроса попадёт в следующую запись с обновлённой ревизией.
  // Счётчик позволяет сохранить ввод, сделанный во время запроса, уже с новой ревизией.
  // При вводе во время отправки сохраняем следующую версию после ответа.
  // Пока идёт запрос, пользователь может написать ещё один комментарий.
  const version = seq;
  const records = Object.entries(notes).map(([file, entry]) => {
    const [theme, width, page] = file.split('/');

    return { file, theme, width: Number(width), page: page.slice(0, -4), ...entry };
  });

  try {
    const response = await fetch('/stageby-review.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ revision, records }),
      keepalive: true,
    });

    if (response.status === 409) {
      el('status').textContent = 'Файл изменён в другой вкладке. Обновите страницу.';
      return;
    }
    if (!response.ok) throw Error('Ошибка сохранения');

    revision = (await response.json()).revision;
    saved = version;
    el('status').textContent = 'Сохранено рядом с HTML';
  } catch {
    el('status').textContent = 'Ошибка записи. Запустите Сравнение.cmd и повторите.';
  } finally {
    saving = false;
    if (version !== seq) save();
  }
}

el('export').onclick = save;

window.addEventListener('beforeunload', (event) => {
  if (live && seq !== saved) {
    event.preventDefault();
    event.returnValue = true;
  }
});

function addScreenNames(files) {
  for (const file of files) {
    const name = file.split('/').pop().slice(0, -4);

    if (!pagesList.some((o) => o.value === name)) {
      const option = new Option(name, name);
      option.dataset.label = name;
      screenPicker.append(option);
      pagesList.push(option);
    }
  }
}

function configureScreens() {
  const files = Object.keys(data);
  addScreenNames(files);

  el('base').title = 'В каталоге одни и те же примеры показывают компоненты main и рабочей копии.';
  el('base').textContent = `До · main ${initial.base.slice(0, 8)} → После · рабочая копия · Раунд ${initial.round}`;

  if (!files.length) {
    el('title').textContent = 'Отличий нет';
    for (const control of document.querySelectorAll('button,select,textarea,input')) control.disabled = true;
    el('status').textContent = '';
    el('stage').hidden = true;

    return false;
  }

  for (const size of el('width').options) size.disabled = !files.some((file) => file.split('/')[1] === size.value);

  return true;
}

async function loadNotes() {
  // Для автономного просмотра в HTML есть копия оценок. При открытии через сервер читаем актуальный JSON.
  const review = live ? await (await fetch('/stageby-review.json', { cache: 'no-store' })).json() : initial;

  if (review.startedAt !== initial.startedAt || review.round !== initial.round || review.base !== initial.base)
    throw Error('Обновите отчёт');

  revision = review.revision;
  restoreHistory(review);

  for (const { file, decision, comment, screen } of review.records) {
    if (data[file]) notes[file] = { decision, comment, screen };
  }

  return review;
}

// Предыдущую правку показываем как контекст, оценку новой пары оставляем пользователю.
function restoreHistory(review) {
  for (const row of review.previous || []) {
    if (row.round !== review.round - 1) continue;

    if (row.decision === 'fix' || (row.decision === 'pending' && row.comment.trim()))
      previous[row.file] = row.comment || 'Нужно исправить';
    if (row.decision === 'ok') delete previous[row.file];
  }
}

async function start() {
  if (!configureScreens()) return;

  const review = await loadNotes();

  if (review.approvedAt) {
    for (const input of el('review').querySelectorAll('input,textarea,button')) input.disabled = true;

    init();
    el('status').textContent = 'Согласовано';
    return;
  }

  if (!live) {
    try {
      for (const [file, row] of Object.entries(JSON.parse(localStorage.getItem(storageKey) || '{}')))
        if (data[file]) notes[file] = row;
    } catch {
      el('status').textContent = 'Локальный черновик недоступен.';
    }
    el('status').textContent = 'Для записи рядом с HTML откройте Сравнение.cmd';
  } else el('status').textContent = 'Оценки сохраняются рядом с HTML';

  if (live) await importDraft(review);

  init();
}

async function importDraft(review) {
  if (location.hash.startsWith('#draft=')) {
    const draft = JSON.parse(decodeURIComponent(location.hash.slice(7)));

    if (
      draft.startedAt === review.startedAt &&
      draft.round === review.round &&
      draft.base === review.base &&
      confirm('Перенести замечания из локального HTML?')
    ) {
      for (const [file, row] of Object.entries(draft.notes)) if (data[file]) notes[file] = row;

      seq++;
      await save();
    }

    history.replaceState(null, '', location.pathname);
  }
}

const data = JSON.parse(el('images').textContent);
el('images').remove();

for (const btn of document.querySelectorAll('[data-theme]'))
  btn.onclick = () => {
    el('theme').value = btn.dataset.theme;
    render();
  };

function render() {
  updateTheme();

  if (!refreshList()) {
    el('filter').value = 'all';
    refreshList();
  }
  if (screenPicker.selectedOptions[0]?.hidden) screenPicker.value = pagesList.find((o) => !o.hidden).value;

  showReview();
  drawPair();
}

function updateTheme() {
  for (const button of document.querySelectorAll('[data-theme]')) {
    button.disabled = !Object.keys(data).some((file) =>
      file.startsWith(`${button.dataset.theme}/${el('width').value}/`),
    );

    if (button.disabled && button.dataset.theme === el('theme').value)
      el('theme').value = button.dataset.theme === 'dark' ? 'light' : 'dark';
  }

  for (const btn of document.querySelectorAll('[data-theme]'))
    btn.setAttribute('aria-pressed', btn.dataset.theme === el('theme').value);
}

function drawPair() {
  const id = screenPicker.value,
    theme = el('theme').value,
    width = el('width').value;
  const item = data[`${theme}/${width}/${id}.png`];

  stage.style.setProperty('--width', `${item.w}px`);

  for (const [i, key] of ['before', 'after'].entries()) {
    const img = el(key);
    img.width = item.s[i][0];
    img.height = item.s[i][1];
    img.src = `data:image/png;base64,${item.png[i]}`;
    el(i ? 'sizeB' : 'sizeA').textContent = item.s[i].join(' × ');
  }

  viewport.scrollTo(0, 0);
  updateNumber();

  el('title').textContent =
    `${screenPicker.selectedOptions[0].dataset.label} · ${width} px · ${theme === 'dark' ? 'Тёмная' : 'Светлая'}`;
  if (id.startsWith('catalog') || id.startsWith('overlay-'))
    el('title').textContent += ' · Примеры каталога на компонентах обеих версий';

  el('stats').textContent = `Изменилось ${item.p.toLocaleString('ru', { maximumFractionDigits: 2 })} % пикселей`;
  history.replaceState(null, '', `#${[id, theme, width].join('/')}`);
}

function step(n) {
  const start = screenPicker.selectedIndex;

  for (let i = 1; i <= screenPicker.length; i++) {
    const index = (start + n * i + screenPicker.length) % screenPicker.length;

    if (!screenPicker.options[index].hidden) {
      screenPicker.selectedIndex = index;
      render();
      return;
    }
  }

  el('filter').value = 'all';
  render();
}

el('prev').onclick = () => step(-1);
el('next').onclick = () => step(1);

for (const control of document.querySelectorAll('select')) control.onchange = render;

document.onkeydown = (e) => {
  if (e.target.matches('select,input,textarea') || e.ctrlKey || e.altKey || e.metaKey) return;

  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
};

function init() {
  const [id, t, w] = location.hash.slice(1).split('/');
  screenPicker.value = id || 'dashboard';
  if (screenPicker.selectedIndex < 0) screenPicker.selectedIndex = 0;

  if (['light', 'dark'].includes(t)) el('theme').value = t;
  else el('theme').value = 'light';

  if (['390', '768', '1024', '1440'].includes(w)) el('width').value = w;
  if (el('width').selectedOptions[0].disabled)
    el('width').value = [...el('width').options].find((o) => !o.disabled).value;

  layout();
  render();
}

start().catch((error) => {
  el('status').textContent = error.message;
  console.error(error);
});
