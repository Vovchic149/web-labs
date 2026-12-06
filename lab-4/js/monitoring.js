const noiseLevels = [
  42, 55, 61, 78, 83, 67, 49, 72, 91, 58, 64, 76,
  53, 47, 88, 69, 74, 82, 95, 51, 71, -1, 85, 63,
  79, 39, 141, 86
];

const warningLevel = 70;
const criticalLevel = 85;
const minValidLevel = 30;
const maxValidLevel = 130;

/* Function Declaration: можна викликати до оголошення (hoisting) */
function isValidLevel(level, min, max) {
  return Number.isFinite(level) && level >= min && level <= max;
}

/* Function Declaration: пошук першого критичного вимірювання */
function findFirstCritical(data, critical, min, max) {
  let found = null;
  for (let i = 0; i < data.length; i++) {
    if (isValidLevel(data[i], min, max) && data[i] > critical) {
      found = { level: data[i], position: i + 1 };
      break;
    }
  }
  return found;
}

/* Function Expression: підрахунок за категоріями, передається як аргумент */
const countByCategory = function (data, warning, critical, min, max) {
  const result = { safe: 0, warning: 0, critical: 0, valid: 0, invalid: 0 };
  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      result.invalid++;
      continue;
    }
    result.valid++;
    if (level <= warning) {
      result.safe++;
    } else if (level <= critical) {
      result.warning++;
    } else {
      result.critical++;
    }
  }
  return result;
};

/* Arrow functions: один і кілька параметрів */
const statusLabel = value => `Рівень: ${value} dB`;
const isAbove = (value, threshold) => value > threshold;

function calculateAverage(data, min, max) {
  let sum = 0;
  let count = 0;
  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      continue;
    }
    sum += level;
    count++;
  }
  return count === 0 ? null : sum / count;
}

function findMinimum(data, min, max) {
  let result = null;
  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      continue;
    }
    if (result === null || level < result) {
      result = level;
    }
  }
  return result;
}

function findMaximum(data, min, max) {
  let result = null;
  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      continue;
    }
    if (result === null || level > result) {
      result = level;
    }
  }
  return result;
}

/* while: три коректні безпечні вимірювання поспіль після першого критичного */
function findRecovery(data, warning, critical, min, max) {
  const first = findFirstCritical(data, critical, min, max);
  if (first === null) {
    return null;
  }
  let index = first.position;
  let streak = 0;
  while (index < data.length) {
    if (isValidLevel(data[index], min, max) && data[index] <= warning) {
      streak++;
      if (streak === 3) {
        return index + 1;
      }
    } else {
      streak = 0;
    }
    index++;
  }
  return null;
}

/* do...while: перше коректне вимірювання (масив спочатку перевіряється на порожнечу) */
function findFirstValid(data, min, max) {
  if (data.length === 0) {
    return null;
  }
  let index = 0;
  do {
    if (isValidLevel(data[index], min, max)) {
      return { level: data[index], position: index + 1 };
    }
    index++;
  } while (index < data.length);
  return null;
}

function collectInvalid(data, min, max) {
  const list = [];
  for (let i = 0; i < data.length; i++) {
    if (!isValidLevel(data[i], min, max)) {
      list.push({ position: i + 1, level: data[i] });
    }
  }
  return list;
}

function formatNumber(value) {
  return value === null ? 'немає даних' : value.toFixed(2).replace('.', ',');
}

/* Callback: функція передається як аргумент і викликається синхронно */
function runAnalysis(data, counter) {
  return counter(data, warningLevel, criticalLevel, minValidLevel, maxValidLevel);
}

function printReport(data) {
  const counts = runAnalysis(data, countByCategory);
  const average = calculateAverage(data, minValidLevel, maxValidLevel);
  const minimum = findMinimum(data, minValidLevel, maxValidLevel);
  const maximum = findMaximum(data, minValidLevel, maxValidLevel);
  const firstCritical = findFirstCritical(data, criticalLevel, minValidLevel, maxValidLevel);
  const recovery = findRecovery(data, warningLevel, criticalLevel, minValidLevel, maxValidLevel);
  const invalid = collectInvalid(data, minValidLevel, maxValidLevel);
  const exceeded = counts.warning + counts.critical;

  console.group('Акустична варта — звіт моніторингу');
  console.log(`Пороги: попередження > ${warningLevel} dB; критичний рівень > ${criticalLevel} dB`);
  console.log(`Усього вимірювань: ${data.length}`);
  console.log(`Коректних: ${counts.valid}`);
  console.log(`Некоректних: ${counts.invalid}`);
  console.table([
    { 'Категорія': 'Без перевищення', 'Кількість': counts.safe },
    { 'Категорія': 'Попередження', 'Кількість': counts.warning },
    { 'Категорія': 'Критичні', 'Кількість': counts.critical }
  ]);
  console.log(`Середній рівень: ${formatNumber(average)} dB`);
  console.log(`Мінімальний рівень: ${minimum === null ? 'немає даних' : minimum + ' dB'}`);
  console.log(`Максимальний рівень: ${maximum === null ? 'немає даних' : maximum + ' dB'}`);
  if (firstCritical === null) {
    console.log('Перше критичне вимірювання: не знайдено');
  } else {
    console.log(`Перше критичне вимірювання: ${firstCritical.level} dB, позиція ${firstCritical.position}`);
  }
  if (recovery === null) {
    console.log('Відновлення — три безпечні вимірювання поспіль: не знайдено');
  } else {
    console.log(`Відновлення — три безпечні вимірювання поспіль: позиція ${recovery}`);
  }
  if (isAbove(exceeded, 0)) {
    console.warn(`Поріг ${warningLevel} dB перевищено у ${exceeded} вимірюваннях.`);
  }
  if (invalid.length > 0) {
    const text = invalid.map(item => `позиція ${item.position} (${item.level} dB)`).join(', ');
    console.error(`Некоректні дані: ${text}.`);
  }
  if (counts.critical === 0) {
    console.log('Висновок: критичних вимірювань не зафіксовано.');
  } else if (recovery === null) {
    console.log(`Висновок: зафіксовано критичних вимірювань: ${counts.critical}; після першого з них стійкого відновлення не виявлено.`);
  } else {
    console.log(`Висновок: зафіксовано критичних вимірювань: ${counts.critical}; відновлення настало на позиції ${recovery}.`);
  }
  console.groupEnd();
}

printReport(noiseLevels);

console.group('Перевірка на окремих наборах');
const testSets = [[], [-1, 141], [70, 85, 86], [90, 60, 70, 65, 80, 50, 60, 55]];
for (const set of testSets) {
  const counts = runAnalysis(set, countByCategory);
  const first = findFirstCritical(set, criticalLevel, minValidLevel, maxValidLevel);
  const recovery = findRecovery(set, warningLevel, criticalLevel, minValidLevel, maxValidLevel);
  const firstValid = findFirstValid(set, minValidLevel, maxValidLevel);
  console.log(`[${set.join(', ')}]`, {
    valid: counts.valid,
    critical: counts.critical,
    firstCritical: first,
    recovery: recovery,
    firstValid: firstValid
  });
}
console.groupEnd();
