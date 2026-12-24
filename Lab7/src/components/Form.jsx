import { useState } from 'react';
import Icon from './Icon.jsx';

export default function Form({ onAdd }) {
  const [name, setName] = useState('');
  function submit(event) {
    event.preventDefault();
    const input = event.currentTarget.elements.task;
    if (!name.trim()) {
      input.setCustomValidity('Введите название задачи.');
      input.reportValidity();
      return;
    }
    onAdd(name.trim());
    setName('');
    input.focus();
  }
  return (
    <form className="add-form" onSubmit={submit}>
      <label className="sr" htmlFor="new-task">Новая задача</label>
      <input id="new-task" name="task" maxLength={200} required autoComplete="off"
        placeholder="Что нужно сделать?" value={name} onChange={event => {
          event.target.setCustomValidity('');
          setName(event.target.value);
        }} />
      <button className="primary"><Icon name="add" />Добавить</button>
    </form>
  );
}
