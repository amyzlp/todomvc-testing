import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TodoList } from '../TodoList';
import type { Todo } from '../../types/todo';

const todos: Todo[] = [
  { id: '1', title: 'Todo 1', completed: false },
  { id: '2', title: 'Todo 2', completed: true },
];

describe('TodoList', () => {
  const defaultProps = {
    todos,
    allTodos: todos,
    onToggle: vi.fn(),
    onDelete: vi.fn(),
    onEdit: vi.fn(),
    onToggleAll: vi.fn(),
  };

  it('should render all todos', () => {
    render(<TodoList {...defaultProps} />);
    expect(screen.getByText('Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Todo 2')).toBeInTheDocument();
  });

  it('should not render when no todos', () => {
    const { container } = render(
      <TodoList {...defaultProps} todos={[]} allTodos={[]} />
    );
    expect(container.querySelector('.main')).not.toBeInTheDocument();
  });

  it('should render toggle-all checkbox', () => {
    render(<TodoList {...defaultProps} />);
    expect(screen.getByLabelText('Mark all as complete')).toBeInTheDocument();
  });

  it('should call onToggleAll when toggle-all clicked', async () => {
    const onToggleAll = vi.fn();
    const user = userEvent.setup();
    render(<TodoList {...defaultProps} onToggleAll={onToggleAll} />);

    await user.click(screen.getByLabelText('Mark all as complete'));
    expect(onToggleAll).toHaveBeenCalled();
  });

  it('should check toggle-all when all todos completed', () => {
    const allCompleted = todos.map((t) => ({ ...t, completed: true }));
    render(<TodoList {...defaultProps} todos={allCompleted} allTodos={allCompleted} />);
    expect(screen.getByLabelText('Mark all as complete')).toBeChecked();
  });
});
