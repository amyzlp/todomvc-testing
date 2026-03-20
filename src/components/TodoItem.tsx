import { useState, useRef, useEffect } from 'react';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [editing]);

  const handleDoubleClick = () => {
    setEditing(true);
    setEditValue(todo.title);
  };

  const handleSubmit = () => {
    onEdit(todo.id, editValue);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      setEditValue(todo.title);
      setEditing(false);
    }
  };

  const liClassName = [todo.completed ? 'completed' : '', editing ? 'editing' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <li className={liClassName} data-testid={`todo-item-${todo.id}`}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? 'not completed' : 'completed'}`}
        />
        <label onDoubleClick={handleDoubleClick}>{todo.title}</label>
        <button
          className="destroy"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete "${todo.title}"`}
        />
      </div>
      {editing && (
        <input
          ref={editInputRef}
          className="edit"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSubmit}
          onKeyDown={handleKeyDown}
          aria-label="Edit todo"
        />
      )}
    </li>
  );
}
