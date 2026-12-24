'use strict';

const form = document.getElementById('carForm');
const resultBox = document.getElementById('result');
const resultTable = document.getElementById('resultTable');
const CURRENT_YEAR = new Date().getFullYear();

document.getElementById('year').max = CURRENT_YEAR;

/* ---------- Правила проверки для каждого поля ----------
   Каждая функция возвращает текст ошибки или пустую строку. */
const rules = {
  brand(v) {
    if (!v) return 'Укажите марку автомобиля';
    if (!/^[A-Za-zА-Яа-яЁё0-9\- ]{2,30}$/.test(v)) return 'Марка: 2–30 символов (буквы, цифры, дефис)';
    return '';
  },
  model(v) {
    if (!v) return 'Укажите модель';
    if (v.length > 30) return 'Модель: не более 30 символов';
    return '';
  },
  year(v) {
    if (!v) return 'Укажите год выпуска';
    const n = Number(v);
    if (!Number.isInteger(n) || n < 1950 || n > CURRENT_YEAR) return `Год — целое число от 1950 до ${CURRENT_YEAR}`;
    return '';
  },
  body(v) {
    return v ? '' : 'Выберите тип кузова';
  },
  vin(v) {
    if (!v) return 'Укажите VIN-номер';
    if (v.length !== 17) return `VIN должен содержать ровно 17 символов (сейчас ${v.length})`;
    if (!/^[A-HJ-NPR-Z0-9]{17}$/i.test(v)) return 'VIN: только латинские буквы (кроме I, O, Q) и цифры';
    return '';
  },
  mileage(v) {
    if (!v) return 'Укажите пробег';
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > 2000000) return 'Пробег — целое число от 0 до 2 000 000 км';
    return '';
  },
  engine(v) {
    if (!v) return '';
    const n = Number(v);
    if (Number.isNaN(n) || n < 0.6 || n > 8) return 'Объём двигателя — от 0.6 до 8 л';
    return '';
  },
  gearbox() {
    return form.querySelector('input[name="gearbox"]:checked') ? '' : 'Выберите тип коробки передач';
  },
  price(v) {
    if (!v) return 'Укажите цену';
    const n = Number(v);
    if (Number.isNaN(n) || n < 1000 || n > 1000000000) return 'Цена — от 1 000 до 1 000 000 000 ₽';
    return '';
  },
  saleDate(v) {
    if (!v) return '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(v) < today) return 'Дата не может быть в прошлом';
    return '';
  },
  photos() {
    const files = document.getElementById('photos').files;
    if (files.length > 10) return 'Можно загрузить не более 10 фотографий';
    for (const f of files) {
      if (!f.type.startsWith('image/')) return `Файл «${f.name}» не является изображением`;
      if (f.size > 5 * 1024 * 1024) return `Файл «${f.name}» больше 5 МБ`;
    }
    return '';
  },
  description(v) {
    return v.length > 1000 ? 'Описание — не более 1000 символов' : '';
  },
  name(v) {
    if (!v) return 'Укажите ФИО';
    if (!/^[A-Za-zА-Яа-яЁё\-]+(\s+[A-Za-zА-Яа-яЁё\-]+){1,2}$/.test(v)) return 'ФИО: 2–3 слова, только буквы';
    return '';
  },
  phone(v) {
    if (!v) return 'Укажите телефон';
    const digits = v.replace(/[\s\-()]/g, '');
    if (!/^(\+7|8)\d{10}$/.test(digits)) return 'Телефон в формате +7 900 000-00-00 или 89000000000';
    return '';
  },
  email(v) {
    if (!v) return '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Некорректный e-mail (пример: name@mail.ru)';
    return '';
  },
  city(v) {
    if (!v) return 'Укажите город';
    if (!/^[A-Za-zА-Яа-яЁё\- ]{2,40}$/.test(v)) return 'Город: только буквы, пробел и дефис';
    return '';
  },
  password(v) {
    if (!v) return 'Придумайте пароль';
    if (v.length < 6) return 'Пароль — не менее 6 символов';
    if (!/[A-Za-zА-Яа-я]/.test(v) || !/\d/.test(v)) return 'Пароль должен содержать буквы и цифры';
    return '';
  },
  agree() {
    return document.getElementById('agree').checked ? '' : 'Необходимо согласие с правилами';
  },
};

/* ---------- Вывод ошибки под полем ---------- */
function getField(name) {
  const el = form.elements[name];
  // для группы радиокнопок form.elements возвращает RadioNodeList
  const node = el instanceof RadioNodeList ? el[0] : el;
  return node.closest('.field');
}

function setError(name, message) {
  const field = getField(name);
  let msg = field.querySelector('.error-msg');
  if (!msg) {
    msg = document.createElement('div');
    msg.className = 'error-msg';
    field.appendChild(msg);
  }
  msg.textContent = message;
  field.classList.toggle('has-error', message !== '');
}

function validateField(name) {
  const el = form.elements[name];
  const value = el instanceof RadioNodeList ? el.value : (el.value || '').trim();
  const message = rules[name](value);
  setError(name, message);
  return message === '';
}

/* ---------- Проверка «на лету» ---------- */
Object.keys(rules).forEach((name) => {
  const el = form.elements[name];
  const nodes = el instanceof RadioNodeList ? Array.from(el) : [el];
  nodes.forEach((node) => {
    node.addEventListener('blur', () => validateField(name));
    node.addEventListener('change', () => validateField(name));
    node.addEventListener('input', () => {
      if (getField(name).classList.contains('has-error')) validateField(name);
    });
  });
});

/* ---------- Отправка ---------- */
form.addEventListener('submit', (e) => {
  e.preventDefault();

  let firstInvalid = null;
  Object.keys(rules).forEach((name) => {
    if (!validateField(name) && !firstInvalid) firstInvalid = name;
  });

  if (firstInvalid) {
    const el = form.elements[firstInvalid];
    (el instanceof RadioNodeList ? el[0] : el).focus();
    resultBox.hidden = true;
    return;
  }

  showResult(collectData());
  form.reset();
  document.getElementById('condOut').value = 7;
  form.querySelectorAll('.field').forEach((f) => f.classList.remove('has-error'));
  form.querySelectorAll('.error-msg').forEach((m) => { m.textContent = ''; });
});

form.addEventListener('reset', () => {
  form.querySelectorAll('.field').forEach((f) => f.classList.remove('has-error'));
  form.querySelectorAll('.error-msg').forEach((m) => { m.textContent = ''; });
  setTimeout(() => { document.getElementById('condOut').value = form.elements.condition.value; });
});

/* ---------- Сбор и вывод данных ---------- */
function collectData() {
  const f = form.elements;
  const body = f.body.options[f.body.selectedIndex].text;
  const extras = Array.from(form.querySelectorAll('input[name="extras"]:checked')).map((c) => c.value);
  const photos = Array.from(f.photos.files).map((p) => p.name);
  const fmtPrice = Number(f.price.value).toLocaleString('ru-RU');
  const fmtDate = f.saleDate.value ? f.saleDate.value.split('-').reverse().join('.') : '—';

  return [
    ['Марка', f.brand.value.trim()],
    ['Модель', f.model.value.trim()],
    ['Год выпуска', f.year.value],
    ['Тип кузова', body],
    ['VIN', f.vin.value.trim().toUpperCase()],
    ['Пробег', `${Number(f.mileage.value).toLocaleString('ru-RU')} км`],
    ['Объём двигателя', f.engine.value ? `${f.engine.value} л` : '—'],
    ['Коробка передач', f.gearbox.value],
    ['Цвет кузова', { color: f.color.value }],
    ['Состояние', `${f.condition.value} из 10`],
    ['Дополнительно', extras.length ? extras.join(', ') : '—'],
    ['Цена', `${fmtPrice} ₽`],
    ['Готов продать с', fmtDate],
    ['Фотографии', photos.length ? photos.join(', ') : '—'],
    ['Описание', f.description.value.trim() || '—'],
    ['ФИО', f.name.value.trim()],
    ['Телефон', f.phone.value.trim()],
    ['E-mail', f.email.value.trim() || '—'],
    ['Город', f.city.value.trim()],
  ];
}

function showResult(rows) {
  resultTable.innerHTML = '';
  rows.forEach(([key, value]) => {
    const tr = document.createElement('tr');
    const th = document.createElement('th');
    const td = document.createElement('td');
    th.textContent = key;
    if (value && value.color) {
      const swatch = document.createElement('span');
      swatch.className = 'swatch';
      swatch.style.backgroundColor = value.color;
      td.append(swatch, ` ${value.color}`);
    } else {
      td.textContent = value; // textContent — защита от вставки HTML
    }
    tr.append(th, td);
    resultTable.appendChild(tr);
  });
  resultBox.hidden = false;
  resultBox.scrollIntoView({ behavior: 'smooth' });
}
