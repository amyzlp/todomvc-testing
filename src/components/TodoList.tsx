import type { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  allTodos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onToggleAll: () => void;
}

export function TodoList({
  todos,
  allTodos,
  onToggle,
  onDelete,
  onEdit,
  onToggleAll,
}: TodoListProps) {
  if (allTodos.length === 0) return null;

  const allCompleted = allTodos.length > 0 && allTodos.every((t) => t.completed);

  return (
    <section className="main">
      <input
        id="toggle-all"
        className="toggle-all"
        type="checkbox"
        checked={allCompleted}
        onChange={onToggleAll}
        aria-label="Mark all as complete"
      />
      <label htmlFor="toggle-all">Mark all as complete</label>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </ul>
    </section>
  );
}
