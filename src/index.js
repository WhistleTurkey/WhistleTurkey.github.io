import { ConversionError } from './errors.js';
import { getCategory, listCategories, listUnits, resolveUnit } from './catalog.js';
import { convert, convertAll, format, isCompatible } from './convert.js';

export {
  ConversionError,
  convert,
  convertAll,
  format,
  getCategory,
  isCompatible,
  listCategories,
  listUnits,
  resolveUnit,
};

const ConversionLib = {
  ConversionError,
  convert,
  convertAll,
  format,
  getCategory,
  isCompatible,
  listCategories,
  listUnits,
  resolveUnit,
};

export default ConversionLib;
