import { useState, useEffect, useRef } from 'react';
import Todo from './components/Todo.jsx';
import Form from './components/Form.jsx';
import Icon from './components/Icon.jsx';
import Landscape from './components/Landscape.jsx';
import FilterButton from './components/FilterButton.jsx';
import { changeTasks, filters, loadTasks, storageKey } from './tasks.js';

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState('');
  const [storageError, setStorageError] = useState(false);
  const heading = useRef(null);
  const focusList = useRef(false);
  const visible = tasks.filter(filters[filter].match);
  const done = tasks.filter(filters.done.match).length;
  const percent = tasks.length ? Math.round(100 * done / tasks.length) : 0;
  const date = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
      setStorageError(false);
    } catch { setStorageError(true); }
    if (focusList.current) {
      heading.current.focus();
      focusList.current = false;
    }
  }, [tasks]);

  function act(action) {
    const { type, id, name } = action;
    const previous = tasks.find(task => task.id === id);
    if (type === 'add' && filter === 'done') setFilter('all');
    focusList.current = type === 'delete' || type === 'clear' || (type === 'toggle' && filter !== 'all');
    const messages = {
      add: `Добавлена задача: ${name}`,
      rename: `Новое название: ${name}`,
      delete: `Удалена задача: ${previous?.name}`,
      toggle: previous?.completed ? 'Задача снова активна.' : 'Задача выполнена.',
      clear: `Удалено выполненных задач: ${done}`,
    };
    setMessage(messages[type]);
    setTasks(current => changeTasks(current, action));
  }

  return (
    <main>
      <header>
        <div className="brand"><span><Icon name="check" /></span>Дела</div>
        <div className="date"><Icon name="date" />{date}</div>
      </header>
      <section className="banner" aria-labelledby="title">
        <h1 id="title">Мои задачи</h1>
        <div className="progress">
          <div>Выполнено: {done} из {tasks.length} <strong>{percent}%</strong></div>
          <progress aria-label="Прогресс выполнения" value={percent} max="100" />
        </div>
        <Landscape />
      </section>
      <Form onAdd={name => act({ type: 'add', id: crypto.randomUUID(), name })} />
      {storageError && <p role="alert">Сохранение недоступно. После закрытия страницы изменения могут потеряться.</p>}
      <div className="filters" role="group" aria-label="Фильтры задач">
        {Object.entries(filters).map(([key, { label, match }]) => (
          <FilterButton key={key} label={label} count={tasks.filter(match).length}
            selected={filter === key} onSelect={() => { setFilter(key); setMessage(''); }} />
        ))}
      </div>
      <h2 className="sr list-heading" tabIndex={-1} ref={heading}>
        {filters[filter].label}. Задач в списке: {visible.length}
      </h2>
      <div className="sr" role="status">{message} Показано задач: {visible.length}</div>
      <section className="panel" aria-label="Список задач">
        {visible.length ? (
          <ul role="list">{visible.map(task => <Todo key={task.id} task={task} onAction={act} />)}</ul>
        ) : <p className="empty">{filters[filter].empty}</p>}
        <footer>
          <span>Осталось: <b>{tasks.length - done}</b></span>
          {done > 0 && <button className="clear" onClick={() => act({ type: 'clear' })}>
            Удалить выполненные
          </button>}
        </footer>
      </section>
      <small>Задание 7 · Вариант 5</small>
    </main>
  );
}
