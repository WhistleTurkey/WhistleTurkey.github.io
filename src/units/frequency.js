/** Frequency. Base unit: hertz. */
export default {
  id: 'frequency',
  name: 'Frequency',
  nameKo: '주파수',
  description: '주파수',
  base: 'Hz',
  units: {
    Hz: {
      name: 'Hertz',
      nameKo: '헤르츠',
      symbol: 'Hz',
      toBase: 1,
      aliases: ['hertz'],
    },
    kHz: {
      name: 'Kilohertz',
      nameKo: '킬로헤르츠',
      symbol: 'kHz',
      toBase: 1000,
      aliases: ['kilohertz'],
    },
    MHz: {
      name: 'Megahertz',
      nameKo: '메가헤르츠',
      symbol: 'MHz',
      toBase: 1e6,
      aliases: ['megahertz'],
    },
    GHz: {
      name: 'Gigahertz',
      nameKo: '기가헤르츠',
      symbol: 'GHz',
      toBase: 1e9,
      aliases: ['gigahertz'],
    },
    rpm: {
      name: 'Revolutions per minute',
      nameKo: '분당 회전수',
      symbol: 'rpm',
      toBase: 1 / 60,
      aliases: ['revolutionsperminute'],
    },
  },
};
