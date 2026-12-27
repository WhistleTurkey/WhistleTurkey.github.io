const TO_KELVIN = {
  K: (value) => value,
  C: (value) => value + 273.15,
  F: (value) => ((value - 32) * 5) / 9 + 273.15,
  R: (value) => (value * 5) / 9,
};

const FROM_KELVIN = {
  K: (value) => value,
  C: (value) => value - 273.15,
  F: (value) => ((value - 273.15) * 9) / 5 + 32,
  R: (value) => (value * 9) / 5,
};

/** Temperature. Converted through kelvin because scales are affine. */
export default {
  id: 'temperature',
  name: 'Temperature',
  nameKo: '온도',
  description: '온도',
  base: 'K',
  units: {
    C: {
      name: 'Celsius',
      nameKo: '섭씨',
      symbol: '°C',
      aliases: ['celsius', 'c', '°c', 'degc', '섭씨'],
    },
    F: {
      name: 'Fahrenheit',
      nameKo: '화씨',
      symbol: '°F',
      aliases: ['fahrenheit', 'f', '°f', 'degf', '화씨'],
    },
    K: {
      name: 'Kelvin',
      nameKo: '켈빈',
      symbol: 'K',
      aliases: ['kelvin'],
    },
    R: {
      name: 'Rankine',
      nameKo: '랭킨',
      symbol: '°R',
      aliases: ['rankine', '°r', 'degr'],
    },
  },
  convert(value, fromId, toId) {
    const kelvin = TO_KELVIN[fromId](value);
    return FROM_KELVIN[toId](kelvin);
  },
};
