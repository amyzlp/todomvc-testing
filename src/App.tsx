import { useTodos } from './hooks/useTodos';
import { TodoHeader } from './components/TodoHeader';
import { TodoList } from './components/TodoList';
import { TodoFooter } from './components/TodoFooter';

export default function App() {
  const {
    todos,
    filteredTodos,
    filter,
    activeCount,
    completedCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    toggleAll,
    clearCompleted,
    setFilter,
  } = useTodos();

  return (
    <>
      <main>
        <section className="todoapp">
          <TodoHeader onAddTodo={addTodo} />
          <TodoList
            todos={filteredTodos}
            allTodos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            onToggleAll={toggleAll}
          />
          <TodoFooter
            activeCount={activeCount}
            completedCount={completedCount}
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        </section>
      </main>
      <footer className="info">
        <p>Double-click to edit a todo</p>
        <p>
          Built for <a href="https://todomvc.com">TodoMVC</a> testing demo
        </p>
      </footer>
    </>
  );
}
