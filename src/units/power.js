/** Power. Base unit: watt. */
export default {
  id: 'power',
  name: 'Power',
  nameKo: '일률',
  description: '일률과 출력',
  base: 'W',
  units: {
    W: {
      name: 'Watt',
      nameKo: '와트',
      symbol: 'W',
      toBase: 1,
      aliases: ['watt', 'watts'],
    },
    kW: {
      name: 'Kilowatt',
      nameKo: '킬로와트',
      symbol: 'kW',
      toBase: 1000,
      aliases: ['kilowatt', 'kilowatts'],
    },
    MW: {
      name: 'Megawatt',
      nameKo: '메가와트',
      symbol: 'MW',
      toBase: 1e6,
      aliases: ['megawatt', 'megawatts'],
    },
    hp: {
      name: 'Horsepower',
      nameKo: '마력',
      symbol: 'hp',
      toBase: 745.69987158227022,
      aliases: ['horsepower'],
    },
    PS: {
      name: 'Metric horsepower',
      nameKo: '미터 마력',
      symbol: 'PS',
      toBase: 735.49875,
      aliases: ['metrichorsepower', 'metric horsepower'],
    },
  },
};
