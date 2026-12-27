import length from './units/length.js';
import mass from './units/mass.js';
import volume from './units/volume.js';
import area from './units/area.js';
import temperature from './units/temperature.js';
import time from './units/time.js';
import speed from './units/speed.js';
import data from './units/data.js';
import pressure from './units/pressure.js';
import energy from './units/energy.js';
import power from './units/power.js';
import angle from './units/angle.js';
import frequency from './units/frequency.js';

export const CATEGORY_LIST = [
  length,
  mass,
  volume,
  area,
  temperature,
  time,
  speed,
  data,
  pressure,
  energy,
  power,
  angle,
  frequency,
];

export const CATEGORIES = Object.fromEntries(
  CATEGORY_LIST.map((category) => [category.id, category]),
);

function normalizeKey(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, '');
}

function buildIndex() {
  const exact = new Map();
  const folded = new Map();

  const add = (map, key, entry) => {
    if (!key) return;
    const list = map.get(key) ?? [];
    if (!list.some((item) => item.categoryId === entry.categoryId && item.unitId === entry.unitId)) {
      list.push(entry);
    }
    map.set(key, list);
  };

  for (const category of CATEGORY_LIST) {
    for (const [unitId, unit] of Object.entries(category.units)) {
      const entry = { categoryId: category.id, unitId, unit };
      add(exact, unitId, entry);
      add(exact, unit.symbol, entry);
      add(folded, normalizeKey(unitId), entry);
      add(folded, normalizeKey(unit.symbol), entry);
      add(folded, normalizeKey(unit.name), entry);
      add(folded, normalizeKey(unit.nameKo), entry);
      for (const alias of unit.aliases ?? []) {
        add(exact, alias, entry);
        add(folded, normalizeKey(alias), entry);
      }
    }
  }

  return { exact, folded };
}

const INDEX = buildIndex();

export function getCategory(categoryId) {
  return CATEGORIES[categoryId] ?? null;
}

export function listCategories() {
  return CATEGORY_LIST.map((category) => ({
    id: category.id,
    name: category.name,
    nameKo: category.nameKo,
    description: category.description,
    base: category.base,
    unitCount: Object.keys(category.units).length,
  }));
}

export function listUnits(categoryId) {
  const category = getCategory(categoryId);
  if (!category) return [];
  return Object.entries(category.units).map(([id, unit]) => ({
    id,
    category: category.id,
    name: unit.name,
    nameKo: unit.nameKo,
    symbol: unit.symbol,
    aliases: unit.aliases ?? [],
  }));
}

/**
 * Resolve a unit token to one or more catalog entries.
 * @param {string} token
 * @param {string} [categoryId]
 */
export function resolveUnit(token, categoryId) {
  if (token == null || String(token).trim() === '') {
    return [];
  }

  const raw = String(token).trim();
  const matches = INDEX.exact.get(raw) ?? INDEX.folded.get(normalizeKey(raw)) ?? [];
  if (!categoryId) return matches;
  return matches.filter((entry) => entry.categoryId === categoryId);
}
