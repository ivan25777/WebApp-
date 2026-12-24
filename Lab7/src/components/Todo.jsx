import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

export default function Todo({ task, onAction }) {
  const { id, name, completed } = task;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const editButton = useRef(null);
  const input = useRef(null);
  const wasEditing = useRef(false);

  useEffect(() => {
    if (editing) {
      input.current.focus();
      input.current.select();
    } else if (wasEditing.current) {
      editButton.current.focus();
    }
    wasEditing.current = editing;
  }, [editing]);

  function save(event) {
    event.preventDefault();
    if (!draft.trim()) {
      input.current.setCustomValidity('Название не может быть пустым.');
      input.current.reportValidity();
      return;
    }
    onAction({ type: 'rename', id, name: draft.trim() });
    setEditing(false);
  }

  if (editing) return (
    <li><form className="editor" onSubmit={save} onKeyDown={event => {
      if (event.key === 'Escape') setEditing(false);
    }}>
      <label htmlFor={`edit-${id}`} className="sr">Изменить название задачи «{name}»</label>
      <input ref={input} id={`edit-${id}`} value={draft} required maxLength={200}
        onChange={event => { event.target.setCustomValidity(''); setDraft(event.target.value); }} />
      <button type="button" onClick={() => setEditing(false)}>Отмена</button>
      <button className="primary">Сохранить</button>
    </form></li>
  );

  return (
    <li className="row">
      <label>
        <input type="checkbox" checked={completed} onChange={() => onAction({ type: 'toggle', id })} />
        <span className="box"><Icon name="check" /></span>
        <span className="name">{name}</span>
      </label>
      <button className="icon" title="Изменить" aria-label={`Изменить: ${name}`} ref={editButton}
        onClick={() => { setDraft(name); setEditing(true); }}><Icon name="edit" /></button>
      <button className="icon remove" title="Удалить" aria-label={`Удалить: ${name}`}
        onClick={() => onAction({ type: 'delete', id })}><Icon name="delete" /></button>
    </li>
  );
}
