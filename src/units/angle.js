/** Angle. Base unit: radian. */
export default {
  id: 'angle',
  name: 'Angle',
  nameKo: '각도',
  description: '각도',
  base: 'rad',
  units: {
    rad: {
      name: 'Radian',
      nameKo: '라디안',
      symbol: 'rad',
      toBase: 1,
      aliases: ['radian', 'radians'],
    },
    deg: {
      name: 'Degree',
      nameKo: '도',
      symbol: '°',
      toBase: Math.PI / 180,
      aliases: ['degree', 'degrees', '°'],
    },
    grad: {
      name: 'Gradian',
      nameKo: '그레이드',
      symbol: 'gon',
      toBase: Math.PI / 200,
      aliases: ['gradian', 'gradians', 'gon'],
    },
    turn: {
      name: 'Turn',
      nameKo: '회전',
      symbol: 'tr',
      toBase: Math.PI * 2,
      aliases: ['turns', 'revolution', 'revolutions'],
    },
    arcmin: {
      name: 'Arcminute',
      nameKo: '분각',
      symbol: '′',
      toBase: Math.PI / 10800,
      aliases: ['arcminute', 'arcminutes'],
    },
    arcsec: {
      name: 'Arcsecond',
      nameKo: '초각',
      symbol: '″',
      toBase: Math.PI / 648000,
      aliases: ['arcsecond', 'arcseconds'],
    },
  },
};
