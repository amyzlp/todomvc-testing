import { useState } from 'react';

interface TodoHeaderProps {
  onAddTodo: (title: string) => void;
}

export function TodoHeader({ onAddTodo }: TodoHeaderProps) {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAddTodo(inputValue);
      setInputValue('');
    }
  };

  return (
    <header className="header">
      <h1>todos</h1>
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
        aria-label="New todo input"
      />
    </header>
  );
}
