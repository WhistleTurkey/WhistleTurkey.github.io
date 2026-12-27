import {
  convert,
  convertAll,
  format,
  listCategories,
  listUnits,
} from '../src/index.js';

const state = {
  category: 'length',
  from: 'm',
  to: 'km',
  value: 1,
  precision: 4,
  query: '',
};

const els = {
  categoryNav: document.querySelector('#categoryNav'),
  categoryEyebrow: document.querySelector('#categoryEyebrow'),
  categoryTitle: document.querySelector('#categoryTitle'),
  fromValue: document.querySelector('#fromValue'),
  fromUnit: document.querySelector('#fromUnit'),
  toUnit: document.querySelector('#toUnit'),
  resultValue: document.querySelector('#resultValue'),
  resultTable: document.querySelector('#resultTable'),
  swapButton: document.querySelector('#swapButton'),
  copyButton: document.querySelector('#copyButton'),
  precisionInput: document.querySelector('#precisionInput'),
  precisionValue: document.querySelector('#precisionValue'),
  unitSearch: document.querySelector('#unitSearch'),
  statusLine: document.querySelector('#statusLine'),
};

function unitLabel(unit) {
  return `${unit.nameKo} (${unit.symbol})`;
}

function fillSelect(select, units, selectedId) {
  select.innerHTML = units
    .map((unit) => `<option value="${unit.id}">${unitLabel(unit)}</option>`)
    .join('');
  select.value = selectedId;
}

const DEFAULT_UNITS = {
  length: ['m', 'km'],
  mass: ['kg', 'lb'],
  volume: ['l', 'gal'],
  area: ['m2', 'pyeong'],
  temperature: ['C', 'F'],
  time: ['h', 'min'],
  speed: ['kmh', 'mph'],
  data: ['MB', 'MiB'],
  pressure: ['atm', 'kPa'],
  energy: ['kcal', 'kJ'],
  power: ['kW', 'hp'],
  angle: ['deg', 'rad'],
  frequency: ['MHz', 'Hz'],
};

function defaultUnits(categoryId) {
  const units = listUnits(categoryId);
  const preferred = DEFAULT_UNITS[categoryId];
  return {
    from: preferred?.[0] ?? units[0]?.id,
    to: preferred?.[1] ?? units[1]?.id ?? units[0]?.id,
  };
}

function renderCategories() {
  const categories = listCategories();
  els.categoryNav.innerHTML = categories
    .map(
      (category) => `
        <button type="button" data-category="${category.id}" class="${
          category.id === state.category ? 'active' : ''
        }">
          ${category.nameKo}
          <small>${category.unitCount}개 단위</small>
        </button>
      `,
    )
    .join('');
}

function renderUnits() {
  const units = listUnits(state.category);
  fillSelect(els.fromUnit, units, state.from);
  fillSelect(els.toUnit, units, state.to);
}

function currentCategory() {
  return listCategories().find((category) => category.id === state.category);
}

function setStatus(message) {
  els.statusLine.textContent = message;
}

function renderResult() {
  const category = currentCategory();
  els.categoryEyebrow.textContent = category.nameKo;
  els.categoryTitle.textContent = `${category.nameKo} 환산`;
  els.precisionValue.textContent = String(state.precision);

  if (state.value === '' || !Number.isFinite(Number(state.value))) {
    els.resultValue.textContent = '—';
    els.resultTable.innerHTML = '';
    setStatus('숫자를 입력해 주세요.');
    return;
  }

  try {
    const converted = convert(state.value, state.from, state.to, {
      category: state.category,
      precision: state.precision,
    });
    const toUnit = listUnits(state.category).find((unit) => unit.id === state.to);
    els.resultValue.textContent = `${format(converted, {
      precision: state.precision,
    })} ${toUnit.symbol}`;
    setStatus('');

    const rows = convertAll(state.value, state.from, {
      category: state.category,
      precision: state.precision,
    }).filter((unit) => {
      const haystack = `${unit.nameKo} ${unit.name} ${unit.symbol} ${unit.id}`.toLowerCase();
      return haystack.includes(state.query.trim().toLowerCase());
    });

    els.resultTable.innerHTML = rows
      .map(
        (unit) => `
          <tr data-unit="${unit.id}" class="${unit.id === state.to ? 'active' : ''}">
            <td>${unit.nameKo}</td>
            <td>${unit.symbol}</td>
            <td>${format(unit.value, { precision: state.precision })}</td>
          </tr>
        `,
      )
      .join('');
  } catch (error) {
    els.resultValue.textContent = '—';
    els.resultTable.innerHTML = '';
    setStatus(error.message);
  }
}

function render() {
  renderCategories();
  renderUnits();
  renderResult();
}

els.categoryNav.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  state.category = button.dataset.category;
  const defaults = defaultUnits(state.category);
  state.from = defaults.from;
  state.to = defaults.to;
  state.query = '';
  els.unitSearch.value = '';
  render();
});

els.fromValue.addEventListener('input', () => {
  state.value = els.fromValue.value;
  renderResult();
});

els.fromUnit.addEventListener('change', () => {
  state.from = els.fromUnit.value;
  renderResult();
});

els.toUnit.addEventListener('change', () => {
  state.to = els.toUnit.value;
  renderResult();
});

els.swapButton.addEventListener('click', () => {
  const nextFrom = state.to;
  state.to = state.from;
  state.from = nextFrom;
  render();
});

els.precisionInput.addEventListener('input', () => {
  state.precision = Number(els.precisionInput.value);
  renderResult();
});

els.unitSearch.addEventListener('input', () => {
  state.query = els.unitSearch.value;
  renderResult();
});

els.resultTable.addEventListener('click', (event) => {
  const row = event.target.closest('tr[data-unit]');
  if (!row) return;
  state.to = row.dataset.unit;
  render();
});

els.copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(els.resultValue.textContent);
    setStatus('결과를 복사했습니다.');
  } catch {
    setStatus('복사에 실패했습니다. 브라우저 권한을 확인해 주세요.');
  }
});

render();
