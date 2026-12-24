export const storageKey = 'todo-variant-5-v1';
export const filters = {
  all: { label: 'Все', match: () => true, empty: 'Задач пока нет. Добавьте первую задачу выше.' },
  active: { label: 'Активные', match: task => !task.completed, empty: 'Нет активных задач.' },
  done: { label: 'Выполненные', match: task => task.completed, empty: 'Нет выполненных задач.' },
};

export const initialTasks = [
  { id: 't1', name: 'Подготовиться к семинару', completed: false },
  { id: 't2', name: 'Вернуть книги в библиотеку', completed: false },
  { id: 't3', name: 'Составить план на неделю', completed: true },
  { id: 't4', name: 'Прогуляться в парке', completed: false },
  { id: 't5', name: 'Разобрать конспекты', completed: true },
];

export function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string'
      && typeof task.name === 'string' && task.name.trim() && typeof task.completed === 'boolean')
      && new Set(saved.map(task => task.id)).size === saved.length) return saved;
  } catch { /* Хранилище недоступно или данные повреждены. */ }
  return initialTasks;
}

export function changeTasks(tasks, action) {
  const { type, id, name } = action;
  switch (type) {
    case 'add':
      return name.trim() ? [{ id, name: name.trim(), completed: false }, ...tasks] : tasks;
    case 'rename':
      return tasks.map(task => task.id === id && name.trim() ? { ...task, name: name.trim() } : task);
    case 'toggle':
      return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
    case 'delete':
      return tasks.filter(task => task.id !== id);
    case 'clear':
      return tasks.filter(filters.active.match);
    default:
      return tasks;
  }
}
