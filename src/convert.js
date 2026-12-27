import { ConversionError } from './errors.js';
import { getCategory, listUnits, resolveUnit } from './catalog.js';

function assertFiniteNumber(value) {
  const number = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(number)) {
    throw new ConversionError('INVALID_VALUE', `Value must be a finite number. Received: ${value}`);
  }
  return number;
}

function pickUnique(matches, token, categoryId) {
  if (matches.length === 0) {
    const scope = categoryId ? ` in category "${categoryId}"` : '';
    throw new ConversionError('UNKNOWN_UNIT', `Unknown unit "${token}"${scope}.`);
  }

  const unique = [];
  for (const match of matches) {
    if (!unique.some((item) => item.categoryId === match.categoryId && item.unitId === match.unitId)) {
      unique.push(match);
    }
  }

  if (unique.length > 1) {
    const options = unique.map((item) => `${item.categoryId}:${item.unitId}`).join(', ');
    throw new ConversionError(
      'AMBIGUOUS_UNIT',
      `Unit "${token}" is ambiguous (${options}). Pass a category to disambiguate.`,
    );
  }

  return unique[0];
}

function roundTo(value, precision) {
  if (precision == null) return value;
  if (!Number.isInteger(precision) || precision < 0) {
    throw new ConversionError('INVALID_PRECISION', 'Precision must be a non-negative integer.');
  }
  const factor = 10 ** precision;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function convertResolved(value, fromEntry, toEntry) {
  if (fromEntry.categoryId !== toEntry.categoryId) {
    throw new ConversionError(
      'INCOMPATIBLE_UNITS',
      `Cannot convert ${fromEntry.categoryId}:${fromEntry.unitId} to ${toEntry.categoryId}:${toEntry.unitId}.`,
    );
  }

  const category = getCategory(fromEntry.categoryId);
  if (typeof category.convert === 'function') {
    return category.convert(value, fromEntry.unitId, toEntry.unitId);
  }

  const baseValue = value * fromEntry.unit.toBase;
  return baseValue / toEntry.unit.toBase;
}

/**
 * Convert a value from one unit to another.
 *
 * @param {number|string} value
 * @param {string} from
 * @param {string} to
 * @param {{ category?: string, precision?: number }} [options]
 * @returns {number}
 */
export function convert(value, from, to, options = {}) {
  const number = assertFiniteNumber(value);
  const fromEntry = pickUnique(resolveUnit(from, options.category), from, options.category);
  const toEntry = pickUnique(resolveUnit(to, options.category), to, options.category);
  return roundTo(convertResolved(number, fromEntry, toEntry), options.precision);
}

/**
 * Convert a value into every unit of its category.
 *
 * @param {number|string} value
 * @param {string} from
 * @param {{ category?: string, precision?: number }} [options]
 */
export function convertAll(value, from, options = {}) {
  const number = assertFiniteNumber(value);
  const fromEntry = pickUnique(resolveUnit(from, options.category), from, options.category);
  const units = listUnits(fromEntry.categoryId);

  return units.map((unit) => ({
    ...unit,
    value: roundTo(
      convertResolved(number, fromEntry, {
        categoryId: fromEntry.categoryId,
        unitId: unit.id,
        unit: getCategory(fromEntry.categoryId).units[unit.id],
      }),
      options.precision,
    ),
  }));
}

/**
 * @param {string} from
 * @param {string} to
 * @param {{ category?: string }} [options]
 */
export function isCompatible(from, to, options = {}) {
  try {
    const fromEntry = pickUnique(resolveUnit(from, options.category), from, options.category);
    const toEntry = pickUnique(resolveUnit(to, options.category), to, options.category);
    return fromEntry.categoryId === toEntry.categoryId;
  } catch {
    return false;
  }
}

/**
 * Format a converted number for display.
 *
 * @param {number} value
 * @param {{ precision?: number, locale?: string }} [options]
 */
export function format(value, options = {}) {
  const number = assertFiniteNumber(value);
  const locale = options.locale ?? 'ko-KR';
  const precision = options.precision;

  if (precision != null) {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: precision,
      minimumFractionDigits: 0,
    }).format(roundTo(number, precision));
  }

  const abs = Math.abs(number);
  if (abs !== 0 && (abs >= 1e9 || abs < 1e-6)) {
    return number.toExponential(6);
  }

  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 8,
  }).format(number);
}
