import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TodoFooter } from '../TodoFooter';

describe('TodoFooter', () => {
  const defaultProps = {
    activeCount: 2,
    completedCount: 1,
    filter: 'all' as const,
    onFilterChange: vi.fn(),
    onClearCompleted: vi.fn(),
  };

  it('should display active count', () => {
    render(<TodoFooter {...defaultProps} />);
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('items left')).toBeInTheDocument();
  });

  it('should show "item" for single active', () => {
    render(<TodoFooter {...defaultProps} activeCount={1} />);
    expect(screen.getByText('item left')).toBeInTheDocument();
  });

  it('should render filter buttons', () => {
    render(<TodoFooter {...defaultProps} />);
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('should highlight selected filter', () => {
    render(<TodoFooter {...defaultProps} filter="active" />);
    expect(screen.getByText('Active')).toHaveClass('selected');
    expect(screen.getByText('All')).not.toHaveClass('selected');
  });

  it('should call onFilterChange when filter clicked', async () => {
    const onFilterChange = vi.fn();
    const user = userEvent.setup();
    render(<TodoFooter {...defaultProps} onFilterChange={onFilterChange} />);

    await user.click(screen.getByText('Active'));
    expect(onFilterChange).toHaveBeenCalledWith('active');
  });

  it('should show clear completed button when there are completed', () => {
    render(<TodoFooter {...defaultProps} completedCount={3} />);
    expect(screen.getByText('Clear completed')).toBeInTheDocument();
  });

  it('should hide clear completed button when none completed', () => {
    render(<TodoFooter {...defaultProps} completedCount={0} />);
    expect(screen.queryByText('Clear completed')).not.toBeInTheDocument();
  });

  it('should call onClearCompleted when button clicked', async () => {
    const onClearCompleted = vi.fn();
    const user = userEvent.setup();
    render(<TodoFooter {...defaultProps} onClearCompleted={onClearCompleted} />);

    await user.click(screen.getByText('Clear completed'));
    expect(onClearCompleted).toHaveBeenCalled();
  });

  it('should not render when no todos', () => {
    const { container } = render(
      <TodoFooter {...defaultProps} activeCount={0} completedCount={0} />
    );
    expect(container.querySelector('.footer')).not.toBeInTheDocument();
  });
});
