import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TodoHeader } from '../TodoHeader';

describe('TodoHeader', () => {
  it('should render input with placeholder', () => {
    render(<TodoHeader onAddTodo={vi.fn()} />);
    expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument();
  });

  it('should call onAddTodo when Enter is pressed', async () => {
    const onAddTodo = vi.fn();
    const user = userEvent.setup();
    render(<TodoHeader onAddTodo={onAddTodo} />);

    const input = screen.getByPlaceholderText('What needs to be done?');
    await user.type(input, 'New todo{Enter}');

    expect(onAddTodo).toHaveBeenCalledWith('New todo');
  });

  it('should clear input after submitting', async () => {
    const user = userEvent.setup();
    render(<TodoHeader onAddTodo={vi.fn()} />);

    const input = screen.getByPlaceholderText('What needs to be done?');
    await user.type(input, 'New todo{Enter}');

    expect(input).toHaveValue('');
  });

  it('should not call onAddTodo on other keys', async () => {
    const onAddTodo = vi.fn();
    const user = userEvent.setup();
    render(<TodoHeader onAddTodo={onAddTodo} />);

    const input = screen.getByPlaceholderText('What needs to be done?');
    await user.type(input, 'typing...');

    expect(onAddTodo).not.toHaveBeenCalled();
  });
});
