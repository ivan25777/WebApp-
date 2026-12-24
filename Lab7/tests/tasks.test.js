import test from 'node:test';
import assert from 'node:assert/strict';
import { changeTasks, filters, loadTasks, initialTasks } from '../src/tasks.js';

const sample = [
  { id: 'a', name: 'Читать', completed: false },
  { id: 'b', name: 'Писать', completed: true },
];

test('Новая задача добавляется в начало без пробелов по краям', () => {
  const result = changeTasks(sample, { type: 'add', id: 'c', name: '  Рисовать  ' });
  assert.deepEqual(result[0], { id: 'c', name: 'Рисовать', completed: false });
  assert.equal(sample.length, 2);
});
test('Пустой текст нельзя добавить или сохранить', () => {
  for (const type of ['add', 'rename']) {
    assert.deepEqual(changeTasks(sample, { type, id: 'a', name: '    ' }), sample);
  }
});
test('Переименование сохраняет статус и другие записи', () => {
  const result = changeTasks(sample, { type: 'rename', id: 'b', name: '  Эссе ' });
  assert.deepEqual(result, [sample[0], { ...sample[1], name: 'Эссе' }]);
});
test('Повторная смена статуса возвращает исходное состояние', () => {
  const action = { type: 'toggle', id: 'a' };
  const result = changeTasks(sample, action);
  assert.equal(result[0].completed, true);
  assert.deepEqual(changeTasks(result, action), sample);
});
test('Три фильтра выбирают нужные задачи', () => {
  assert.deepEqual(sample.filter(filters.all.match), sample);
  assert.deepEqual(sample.filter(filters.active.match), [sample[0]]);
  assert.deepEqual(sample.filter(filters.done.match), [sample[1]]);
});
test('Удаление по идентификатору и очистка выполненных', () => {
  assert.deepEqual(changeTasks(sample, { type: 'delete', id: 'a' }), [sample[1]]);
  assert.deepEqual(changeTasks(sample, { type: 'clear' }), [sample[0]]);
});
test('Пустой сохранённый список остаётся пустым, ошибки чтения обрабатываются', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  });
  let value = '[]';
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => value } });
  assert.deepEqual(loadTasks(), []);
  value = 'bad json';
  assert.deepEqual(loadTasks(), initialTasks);
  value = JSON.stringify(sample);
  assert.deepEqual(loadTasks(), sample);
});
