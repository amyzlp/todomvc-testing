import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TodoItem } from '../TodoItem';
import type { Todo } from '../../types/todo';

const baseTodo: Todo = { id: '1', title: 'Test todo', completed: false };

describe('TodoItem', () => {
  it('should render todo title', () => {
    render(
      <TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />
    );
    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  it('should show completed state', () => {
    const completedTodo = { ...baseTodo, completed: true };
    const { container } = render(
      <TodoItem todo={completedTodo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />
    );
    expect(container.querySelector('li')).toHaveClass('completed');
  });

  it('should call onToggle when checkbox clicked', async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    render(
      <TodoItem todo={baseTodo} onToggle={onToggle} onDelete={vi.fn()} onEdit={vi.fn()} />
    );

    await user.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('should call onDelete when destroy button clicked', async () => {
    const onDelete = vi.fn();
    const user = userEvent.setup();
    render(
      <TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={onDelete} onEdit={vi.fn()} />
    );

    await user.click(screen.getByLabelText('Delete "Test todo"'));
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('should enter edit mode on double click', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />
    );

    await user.dblClick(screen.getByText('Test todo'));
    expect(container.querySelector('li')).toHaveClass('editing');
    expect(screen.getByLabelText('Edit todo')).toHaveValue('Test todo');
  });

  it('should call onEdit on Enter in edit mode', async () => {
    const onEdit = vi.fn();
    const user = userEvent.setup();
    render(
      <TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />
    );

    await user.dblClick(screen.getByText('Test todo'));
    const editInput = screen.getByLabelText('Edit todo');
    await user.clear(editInput);
    await user.type(editInput, 'Updated todo{Enter}');

    expect(onEdit).toHaveBeenCalledWith('1', 'Updated todo');
  });

  it('should cancel edit on Escape', async () => {
    const onEdit = vi.fn();
    const user = userEvent.setup();
    const { container } = render(
      <TodoItem todo={baseTodo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />
    );

    await user.dblClick(screen.getByText('Test todo'));
    const editInput = screen.getByLabelText('Edit todo');
    await user.clear(editInput);
    await user.type(editInput, 'Changed{Escape}');

    expect(container.querySelector('li')).not.toHaveClass('editing');
    expect(onEdit).not.toHaveBeenCalled();
  });
});
