/** Speed. Base unit: meter per second. */
export default {
  id: 'speed',
  name: 'Speed',
  nameKo: '속도',
  description: '속도',
  base: 'mps',
  units: {
    mps: {
      name: 'Meter per second',
      nameKo: '미터 매 초',
      symbol: 'm/s',
      toBase: 1,
      aliases: ['m/s', 'meterpersecond'],
    },
    kmh: {
      name: 'Kilometer per hour',
      nameKo: '킬로미터 매 시',
      symbol: 'km/h',
      toBase: 1 / 3.6,
      aliases: ['km/h', 'kph', 'kmh'],
    },
    mph: {
      name: 'Mile per hour',
      nameKo: '마일 매 시',
      symbol: 'mph',
      toBase: 0.44704,
      aliases: ['mi/h'],
    },
    kn: {
      name: 'Knot',
      nameKo: '노트',
      symbol: 'kn',
      toBase: 1852 / 3600,
      aliases: ['knot', 'knots', 'kt'],
    },
    fps: {
      name: 'Foot per second',
      nameKo: '피트 매 초',
      symbol: 'ft/s',
      toBase: 0.3048,
      aliases: ['ft/s', 'footpersecond'],
    },
  },
};
