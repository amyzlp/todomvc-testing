import type { FilterType } from '../types/todo';

interface TodoFooterProps {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
}

export function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  if (activeCount === 0 && completedCount === 0) return null;

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> {activeCount === 1 ? 'item' : 'items'} left
      </span>
      <nav className="filters" aria-label="Filter todos">
        <ul>
          {filters.map(({ key, label }) => (
            <li key={key}>
              <a
                href={`#/${key === 'all' ? '' : key}`}
                className={filter === key ? 'selected' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  onFilterChange(key);
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  );
}
