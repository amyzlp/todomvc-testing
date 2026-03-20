import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useTodos } from '../useTodos';

describe('useTodos', () => {
  it('should initialize with empty todos', () => {
    const { result } = renderHook(() => useTodos());
    expect(result.current.todos).toEqual([]);
    expect(result.current.activeCount).toBe(0);
    expect(result.current.completedCount).toBe(0);
    expect(result.current.filter).toBe('all');
  });

  it('should add a todo', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Learn Testing'));
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Learn Testing');
    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should not add empty todo', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo(''));
    act(() => result.current.addTodo('   '));
    expect(result.current.todos).toHaveLength(0);
  });

  it('should trim todo title', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('  Learn Vitest  '));
    expect(result.current.todos[0].title).toBe('Learn Vitest');
  });

  it('should toggle a todo', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Test todo'));
    const id = result.current.todos[0].id;

    act(() => result.current.toggleTodo(id));
    expect(result.current.todos[0].completed).toBe(true);

    act(() => result.current.toggleTodo(id));
    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should delete a todo', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Todo 1'));
    act(() => result.current.addTodo('Todo 2'));
    const id = result.current.todos[0].id;

    act(() => result.current.deleteTodo(id));
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Todo 2');
  });

  it('should edit a todo', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Original'));
    const id = result.current.todos[0].id;

    act(() => result.current.editTodo(id, 'Updated'));
    expect(result.current.todos[0].title).toBe('Updated');
  });

  it('should delete todo when edited to empty string', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Will be deleted'));
    const id = result.current.todos[0].id;

    act(() => result.current.editTodo(id, ''));
    expect(result.current.todos).toHaveLength(0);
  });

  it('should toggle all todos', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Todo 1'));
    act(() => result.current.addTodo('Todo 2'));

    act(() => result.current.toggleAll());
    expect(result.current.todos.every((t) => t.completed)).toBe(true);

    act(() => result.current.toggleAll());
    expect(result.current.todos.every((t) => !t.completed)).toBe(true);
  });

  it('should clear completed todos', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Todo 1'));
    act(() => result.current.addTodo('Todo 2'));
    act(() => result.current.toggleTodo(result.current.todos[0].id));

    act(() => result.current.clearCompleted());
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Todo 2');
  });

  it('should filter todos by active', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Active'));
    act(() => result.current.addTodo('Completed'));
    act(() => result.current.toggleTodo(result.current.todos[1].id));

    act(() => result.current.setFilter('active'));
    expect(result.current.filteredTodos).toHaveLength(1);
    expect(result.current.filteredTodos[0].title).toBe('Active');
  });

  it('should filter todos by completed', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Active'));
    act(() => result.current.addTodo('Completed'));
    act(() => result.current.toggleTodo(result.current.todos[1].id));

    act(() => result.current.setFilter('completed'));
    expect(result.current.filteredTodos).toHaveLength(1);
    expect(result.current.filteredTodos[0].title).toBe('Completed');
  });

  it('should count active and completed correctly', () => {
    const { result } = renderHook(() => useTodos());
    act(() => result.current.addTodo('Todo 1'));
    act(() => result.current.addTodo('Todo 2'));
    act(() => result.current.addTodo('Todo 3'));
    act(() => result.current.toggleTodo(result.current.todos[0].id));

    expect(result.current.activeCount).toBe(2);
    expect(result.current.completedCount).toBe(1);
  });
});
