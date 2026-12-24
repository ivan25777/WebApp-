'use strict';

/* ================= Задание 1 (вариант 5) =================
   Дано число грибов. Вывести число и слово «грибы»
   с правильным окончанием: 1 гриб, 2 гриба, 17 грибов. */
function mushrooms(n) {
  const abs = Math.abs(n);
  const lastTwo = abs % 100;
  const last = abs % 10;
  let word;

  if (lastTwo >= 11 && lastTwo <= 14) {
    word = 'грибов';
  } else if (last === 1) {
    word = 'гриб';
  } else if (last >= 2 && last <= 4) {
    word = 'гриба';
  } else {
    word = 'грибов';
  }
  return `${n} ${word}`;
}

/* ================= Задание 2, часть А (вариант 5) =================
   Сумма элементов массива от начала до последнего элемента,
   удовлетворяющего условию: косинус числа отрицательный.
   Методы объекта Array не используются. */
function sumToLastNegativeCos(arr) {
  let lastIndex = -1;
  for (let i = arr.length - 1; i >= 0; i--) {
    if (Math.cos(arr[i]) < 0) {
      lastIndex = i;
      break;
    }
  }
  if (lastIndex === -1) {
    return null; // подходящих элементов нет
  }
  let sum = 0;
  for (let i = 0; i <= lastIndex; i++) {
    sum += arr[i];
  }
  return { sum, lastIndex };
}

/* ================= Задание 2, часть Б (вариант 5) =================
   Используя методы Array, удалить элементы, у которых сумма цифр
   модуля целой части — нечётная. */
function digitSum(x) {
  return String(Math.abs(Math.trunc(x)))
    .split('')
    .map(Number)
    .reduce((acc, d) => acc + d, 0);
}

function removeOddDigitSum(arr) {
  return arr.filter((x) => digitSum(x) % 2 === 0);
}

/* ================= Задание 4 (вариант 5) =================
   Дано слово. Проверить, является ли оно палиндромом
   (без учёта регистра, буква «ё» приравнивается к «е»). */
function isPalindrome(word) {
  const clean = word.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, '');
  if (clean.length === 0) {
    return false;
  }
  for (let i = 0, j = clean.length - 1; i < j; i++, j--) {
    if (clean[i] !== clean[j]) {
      return false;
    }
  }
  return true;
}

/* ================= Вспомогательное ================= */
function parseNumbers(text) {
  return text
    .split(/[\s;]+/)
    .filter((s) => s !== '')
    .map((s) => Number(s.replace(',', '.')));
}

function show(id, text, isError = false) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = isError ? 'result error' : 'result';
  console.log(text);
}

/* ================= Обработчики формы ================= */
document.getElementById('f1').addEventListener('submit', (e) => {
  e.preventDefault();
  const raw = document.getElementById('n1').value.trim();
  const n = Number(raw);
  if (raw === '' || !Number.isInteger(n)) {
    show('r1', 'Введите целое число', true);
    return;
  }
  show('r1', mushrooms(n));
});

document.getElementById('f2a').addEventListener('submit', (e) => {
  e.preventDefault();
  const arr = parseNumbers(document.getElementById('a2').value);
  if (arr.length === 0 || arr.some(Number.isNaN)) {
    show('r2a', 'Введите действительные числа через пробел', true);
    return;
  }
  const res = sumToLastNegativeCos(arr);
  if (res === null) {
    show('r2a', 'В массиве нет элементов с отрицательным косинусом');
  } else {
    show('r2a', `Последний элемент с cos < 0: arr[${res.lastIndex}] = ${arr[res.lastIndex]}\n` +
      `Сумма элементов от начала до него: ${+res.sum.toFixed(10)}`);
  }
});

document.getElementById('f2b').addEventListener('submit', (e) => {
  e.preventDefault();
  const arr = parseNumbers(document.getElementById('a2b').value);
  if (arr.length === 0 || arr.some(Number.isNaN)) {
    show('r2b', 'Введите действительные числа через пробел', true);
    return;
  }
  const res = removeOddDigitSum(arr);
  show('r2b', `Исходный массив: [${arr.join(', ')}]\n` +
    `Результат:       [${res.join(', ')}]`);
});

document.getElementById('f4').addEventListener('submit', (e) => {
  e.preventDefault();
  const word = document.getElementById('w4').value.trim();
  if (word === '') {
    show('r4', 'Введите слово', true);
    return;
  }
  show('r4', isPalindrome(word)
    ? `«${word}» — палиндром`
    : `«${word}» — не палиндром`);
});

/* Демонстрация в консоли */
console.log('--- Задание 1 ---');
[0, 1, 2, 5, 11, 17, 21, 22, 104, 111, 1001].forEach((n) => console.log(mushrooms(n)));
console.log('--- Задание 2А ---');
console.log(sumToLastNegativeCos([1, 2, 0.5, 3.5, 6]));
console.log('--- Задание 2Б ---');
console.log(removeOddDigitSum([12.5, -34.1, 7, 0.9, 101, 55, -2.7]));
console.log('--- Задание 4 ---');
['Шалаш', 'Казак', 'Ротор', 'Python'].forEach((w) => console.log(w, isPalindrome(w)));
